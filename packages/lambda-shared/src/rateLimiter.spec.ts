const send = jest.fn();
jest.mock('@aws-sdk/client-dynamodb', () => ({
  DynamoDBClient: jest.fn(() => ({
    send: (...args: unknown[]) => send(...args),
  })),
  UpdateItemCommand: jest.fn((input) => ({ input })),
}));

import { createRateLimiter } from './rateLimiter';

const WINDOW_START = 1_800_000_000;

const buildLimiter = (tableName: string | undefined = 'rate-limits') =>
  createRateLimiter({ name: 'test', limit: 3, windowSeconds: 600, tableName });

describe('createRateLimiter', () => {
  let stored: Record<string, number>;

  beforeEach(() => {
    jest.useFakeTimers({ now: (WINDOW_START + 60) * 1000 });
    stored = {};
    send.mockReset();
    send.mockImplementation(async ({ input }) => {
      const id = input.Key.ID.S;
      stored[id] = (stored[id] ?? 0) + 1;
      return { Attributes: { Count: { N: stored[id].toString() } } };
    });
    jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('allows requests up to the limit and rejects the next one', async () => {
    const limiter = buildLimiter();

    for (let i = 0; i < 3; i++) {
      expect(await limiter.hit()).toEqual({
        allowed: true,
        retryAfterSeconds: 0,
      });
    }

    expect(await limiter.hit()).toEqual({
      allowed: false,
      retryAfterSeconds: 540,
    });
  });

  it('stores the counter with an expiry', async () => {
    await buildLimiter().hit('someone');

    const { input } = send.mock.calls[0][0];
    expect(input.TableName).toEqual('rate-limits');
    expect(input.Key).toEqual({ ID: { S: `test:someone:${WINDOW_START}` } });
    expect(input.ExpressionAttributeValues[':ttl']).toEqual({
      N: (WINDOW_START + 600 + 3600).toString(),
    });
  });

  it('shares the limit between containers', async () => {
    const first = buildLimiter();
    const second = buildLimiter();

    await first.hit();
    await first.hit();
    await first.hit();

    expect((await second.hit()).allowed).toBe(false);
  });

  it('does not call the storage once the limit is reached', async () => {
    stored[`test:global:${WINDOW_START}`] = 3;
    const limiter = buildLimiter();

    await limiter.hit();
    await limiter.hit();
    await limiter.hit();

    expect(send).toHaveBeenCalledTimes(1);
  });

  it('allows requests again in the next window', async () => {
    stored[`test:global:${WINDOW_START}`] = 3;
    const limiter = buildLimiter();
    expect((await limiter.hit()).allowed).toBe(false);

    jest.setSystemTime((WINDOW_START + 600) * 1000);

    expect((await limiter.hit()).allowed).toBe(true);
  });

  it('counts every key separately', async () => {
    stored[`test:a:${WINDOW_START}`] = 3;
    const limiter = buildLimiter();

    expect((await limiter.hit('a')).allowed).toBe(false);
    expect((await limiter.hit('b')).allowed).toBe(true);
  });

  it('limits parallel requests', async () => {
    const limiter = buildLimiter();

    const results = await Promise.all([1, 2, 3, 4, 5].map(() => limiter.hit()));

    expect(results.filter((result) => result.allowed).length).toEqual(3);
  });

  it('falls back to the local counter when the storage fails', async () => {
    send.mockRejectedValue(new Error('timeout'));
    const limiter = buildLimiter();

    for (let i = 0; i < 3; i++) {
      expect((await limiter.hit()).allowed).toBe(true);
    }

    expect((await limiter.hit()).allowed).toBe(false);
  });

  it('counts locally without a table', async () => {
    const limiter = createRateLimiter({
      name: 'test',
      limit: 1,
      windowSeconds: 600,
    });

    expect((await limiter.hit()).allowed).toBe(true);
    expect((await limiter.hit()).allowed).toBe(false);
    expect(send).not.toHaveBeenCalled();
  });
});
