import { cachedGet, cachedPut, removeCached } from './cache';
import { ApiCacheStorage, createMemoryCacheStorage } from './cacheStorage';
import { configureApi } from './config';

type MockResponse = {
  status: number;
  etag?: string;
  body?: unknown;
};

const toResponse = ({ status, etag, body }: MockResponse): Response => {
  const headers = new Headers();
  if (etag) {
    headers.set('ETag', etag);
  }
  if (body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }
  return new Response(
    status === 304 || status === 204 || body === undefined
      ? null
      : JSON.stringify(body),
    { status, headers }
  );
};

let fetchMock: jest.Mock;
let storage: ApiCacheStorage;

const configure = (cacheStorage?: ApiCacheStorage) =>
  configureApi({
    publicBaseUrl: '',
    baseUrl: 'https://api.test',
    region: '',
    cardsBucket: '',
    getJwtToken: () => Promise.resolve('token'),
    cacheStorage,
  });

const respond = (...responses: MockResponse[]) => {
  responses.forEach((response) =>
    fetchMock.mockResolvedValueOnce(toResponse(response))
  );
};

const sentHeaders = (call: number): Record<string, string> =>
  fetchMock.mock.calls[call][1].headers;

beforeEach(() => {
  fetchMock = jest.fn();
  global.fetch = fetchMock;
  storage = createMemoryCacheStorage();
  configure(storage);
});

describe('cachedGet', () => {
  it('downloads and caches a response with an ETag', async () => {
    respond({ status: 200, etag: '"a"', body: { cards: [1] } });

    const result = await cachedGet('/languages/en');

    expect(result).toEqual({ success: true, value: { cards: [1] } });
    expect(sentHeaders(0)['X-If-None-Match']).toBeUndefined();
    expect(
      JSON.parse((await storage.getItem('vocably-api-cache:/languages/en'))!)
    ).toEqual({
      etag: '"a"',
      value: { cards: [1] },
    });
  });

  it('serves the cached body on 304', async () => {
    respond(
      { status: 200, etag: '"a"', body: { cards: [1] } },
      { status: 304, etag: '"a"' }
    );

    await cachedGet('/languages/en');
    const result = await cachedGet('/languages/en');

    expect(sentHeaders(1)['X-If-None-Match']).toBe('"a"');
    // Without these two the HTTP client (OkHttp on Android, browsers) can turn
    // the 304 into a 200 with an old body from its own cache.
    expect(sentHeaders(1)['If-None-Match']).toBe('"a"');
    expect(fetchMock.mock.calls[1][1].cache).toBe('no-store');
    expect(result).toEqual({ success: true, value: { cards: [1] } });
  });

  it('replaces the cached body when the ETag changes', async () => {
    respond(
      { status: 200, etag: '"a"', body: { cards: [1] } },
      { status: 200, etag: '"b"', body: { cards: [2] } },
      { status: 304, etag: '"b"' }
    );

    await cachedGet('/languages/en');
    expect(await cachedGet('/languages/en')).toEqual({
      success: true,
      value: { cards: [2] },
    });
    expect(await cachedGet('/languages/en')).toEqual({
      success: true,
      value: { cards: [2] },
    });
    expect(sentHeaders(2)['X-If-None-Match']).toBe('"b"');
  });

  it('forgets the entry when the resource is gone', async () => {
    respond(
      { status: 200, etag: '"a"', body: { cards: [1] } },
      { status: 204 },
      { status: 204 }
    );

    await cachedGet('/languages/en');
    await cachedGet('/languages/en');
    await cachedGet('/languages/en');

    expect(sentHeaders(2)['X-If-None-Match']).toBeUndefined();
  });

  it('refetches unconditionally on an unexpected 304', async () => {
    respond({ status: 304 }, { status: 200, etag: '"a"', body: { x: 1 } });

    expect(await cachedGet('/languages/en')).toEqual({
      success: true,
      value: { x: 1 },
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('keeps working when the storage fails', async () => {
    configure({
      getItem: () => Promise.reject(new Error('blocked')),
      setItem: () => Promise.reject(new Error('quota')),
      removeItem: () => Promise.reject(new Error('blocked')),
    });
    jest.spyOn(console, 'warn').mockImplementation(() => {});
    respond({ status: 200, etag: '"a"', body: { x: 1 } });

    expect(await cachedGet('/languages/en')).toEqual({
      success: true,
      value: { x: 1 },
    });
  });

  it('falls back to memory without a configured storage', async () => {
    configure(undefined);
    respond(
      { status: 200, etag: '"a"', body: { x: 1 } },
      { status: 304, etag: '"a"' }
    );

    await cachedGet('/memory');
    expect(await cachedGet('/memory')).toEqual({
      success: true,
      value: { x: 1 },
    });
  });
});

describe('cachedPut', () => {
  it('caches the sent body under the returned ETag', async () => {
    respond({ status: 200, etag: '"p"' }, { status: 304, etag: '"p"' });

    expect(await cachedPut('/languages/en', { cards: [3] })).toEqual({
      success: true,
      value: null,
    });
    const result = await cachedGet('/languages/en');

    expect(fetchMock.mock.calls[0][1].body).toBe('{"cards":[3]}');
    expect(sentHeaders(1)['X-If-None-Match']).toBe('"p"');
    expect(result).toEqual({ success: true, value: { cards: [3] } });
  });

  it('forgets the entry when the PUT returns no ETag', async () => {
    respond(
      { status: 200, etag: '"a"', body: { cards: [1] } },
      { status: 200 },
      { status: 200, etag: '"b"', body: { cards: [2] } }
    );

    await cachedGet('/languages/en');
    await cachedPut('/languages/en', { cards: [2] });
    await cachedGet('/languages/en');

    expect(sentHeaders(2)['X-If-None-Match']).toBeUndefined();
  });
});

describe('removeCached', () => {
  it('drops the entry', async () => {
    respond(
      { status: 200, etag: '"a"', body: { x: 1 } },
      { status: 200, etag: '"a"', body: { x: 1 } }
    );

    await cachedGet('/languages/en');
    await removeCached('/languages/en');
    await cachedGet('/languages/en');

    expect(sentHeaders(1)['X-If-None-Match']).toBeUndefined();
  });
});
