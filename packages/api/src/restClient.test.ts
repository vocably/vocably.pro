import { Result, ResultError } from '@vocably/model';
import { configureApi } from './config';
import { request } from './restClient';

let fetchMock: jest.Mock;
let tokenRequests: ({ forceRefresh?: boolean } | undefined)[];
let errors: ResultError[];

const respond = (...statuses: number[]) => {
  statuses.forEach((status) =>
    fetchMock.mockResolvedValueOnce(
      new Response(JSON.stringify({ status }), {
        status,
        headers: { 'Content-Type': 'application/json' },
      })
    )
  );
};

const sentToken = (call: number): string =>
  fetchMock.mock.calls[call][1].headers.Authorization;

const configure = (refresh: () => Promise<string>) =>
  configureApi({
    publicBaseUrl: '',
    baseUrl: 'https://api.test',
    region: '',
    cardsBucket: '',
    getJwtToken: (options) => {
      tokenRequests.push(options);
      return options?.forceRefresh ? refresh() : Promise.resolve('old');
    },
    onError: (error) => {
      errors.push(error);
    },
  });

// Runs the request without waiting for the real delay before the retry
const runRequest = async () => {
  const result = request('/test', { method: 'GET' });
  await jest.advanceTimersByTimeAsync(2000);
  return result;
};

const errorCode = (result: Result<unknown>) =>
  result.success === false ? result.errorCode : undefined;

beforeEach(() => {
  jest.useFakeTimers();
  jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(console, 'debug').mockImplementation(() => {});
  fetchMock = jest.fn();
  global.fetch = fetchMock;
  tokenRequests = [];
  errors = [];
  configure(() => Promise.resolve('new'));
});

afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
});

describe('request', () => {
  it('retries a 401 with a refreshed token', async () => {
    respond(401, 200);

    expect(await runRequest()).toEqual({
      success: true,
      value: { status: 200 },
    });
    expect(tokenRequests).toEqual([undefined, { forceRefresh: true }]);
    expect(sentToken(0)).toBe('Bearer old');
    expect(sentToken(1)).toBe('Bearer new');
    expect(errors).toEqual([]);
  });

  it('returns the 401 when the token cannot be refreshed', async () => {
    configure(() => Promise.reject(new Error('Network error')));
    respond(401);

    expect(errorCode(await runRequest())).toBe('API_REQUEST_UNAUTHORIZED');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(errors.length).toBe(1);
  });

  it('reports a 401 once when the refreshed token is rejected too', async () => {
    respond(401, 401);

    expect(errorCode(await runRequest())).toBe('API_REQUEST_UNAUTHORIZED');
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(errors.length).toBe(1);
  });

  it('does not refresh the token on other errors', async () => {
    respond(500);

    expect(errorCode(await runRequest())).toBe('API_REQUEST_NOT_OK');
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(tokenRequests).toEqual([undefined]);
  });
});
