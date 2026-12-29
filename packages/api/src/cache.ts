import { Result } from '@vocably/model';
import { RawResponse } from '@vocably/model-operations';
import { createMemoryCacheStorage } from './cacheStorage';
import { apiOptions } from './config';
import { requestWithResponse } from './restClient';

// ETag-based caching for API endpoints backed by S3 objects.
//
// `cachedPut` remembers the body it sent under the ETag the server returned,
// and `cachedGet` sends that ETag as `X-If-None-Match`: a 304 Not Modified is
// answered from the cache, a 200 replaces the cached entry. The ETag is the
// hash of the object's content, so a 304 means the cached body is exactly
// what the server holds.
//
// The ETag goes in two headers, and both are needed:
// - `X-If-None-Match` is the one the server acts on: API Gateway passes it to S3
//   as `If-None-Match`. The standard one is ignored there because the iOS app
//   builds 436-441 send it and can't handle a 304: iOS gives them an old body.
// - `If-None-Match` tells the HTTP client that the request is conditional, so it
//   keeps its own HTTP cache out of it. Without it Android (OkHttp) turns the 304
//   into a 200 with an old body: Expo's `fetch` ignores `cache: 'no-store'`.
const etagHeaders = (etag: string) => ({
  'X-If-None-Match': etag,
  'If-None-Match': etag,
});

type CacheEntry = {
  etag: string;
  value: unknown;
};

const memoryStorage = createMemoryCacheStorage();

const getStorage = () => apiOptions.cacheStorage ?? memoryStorage;

const cacheKey = (url: string) => `vocably-api-cache:${url}`;

// A broken cache (quota exceeded, IndexedDB blocked, corrupted entry) must
// never fail the request: it only costs a full download.
const readEntry = async (url: string): Promise<CacheEntry | null> => {
  try {
    const raw = await getStorage().getItem(cacheKey(url));
    if (!raw) {
      return null;
    }
    const entry = JSON.parse(raw);
    if (typeof entry?.etag !== 'string' || !('value' in entry)) {
      return null;
    }
    return entry;
  } catch (e) {
    console.warn('Reading the API cache failed', e);
    return null;
  }
};

const writeEntry = async (url: string, entry: CacheEntry): Promise<void> => {
  try {
    await getStorage().setItem(cacheKey(url), JSON.stringify(entry));
  } catch (e) {
    console.warn('Writing the API cache failed', e);
  }
};

export const removeCached = async (url: string): Promise<void> => {
  try {
    await getStorage().removeItem(cacheKey(url));
  } catch (e) {
    console.warn('Removing from the API cache failed', e);
  }
};

const getEtag = (response: RawResponse): string | null =>
  response.headers.get('ETag');

// A GET that answers from the cache when the server reports the cached ETag
// as current.
export const cachedGet = async (url: string): Promise<Result<any>> => {
  const entry = await readEntry(url);

  const result = await requestWithResponse(url, {
    method: 'GET',
    // Keeps the browser's own HTTP cache out of it: it could answer the 304
    // with an old body.
    cache: 'no-store',
    headers: entry ? etagHeaders(entry.etag) : {},
  });

  if (result.success === false) {
    return result;
  }

  const response = result.value;

  if (response.status === 304) {
    if (entry) {
      return { success: true, value: entry.value };
    }

    // Not asked for, so can't be served: drop the condition and retry.
    return requestValue(url);
  }

  const etag = getEtag(response);
  if (etag && response.value) {
    await writeEntry(url, { etag, value: response.value });
  } else {
    await removeCached(url);
  }

  return { success: true, value: response.value };
};

const requestValue = async (url: string): Promise<Result<any>> => {
  const result = await requestWithResponse(url, {
    method: 'GET',
    cache: 'no-store',
  });

  if (result.success === false) {
    return result;
  }

  return { success: true, value: result.value.value };
};

// A JSON PUT that caches the sent body under the ETag the server returns, so
// the next `cachedGet` of the same URL doesn't download it again.
export const cachedPut = async (
  url: string,
  body: unknown
): Promise<Result<null>> => {
  const serialized = JSON.stringify(body);

  const result = await requestWithResponse(url, {
    method: 'PUT',
    body: serialized,
  });

  if (result.success === false) {
    // The cached ETag still guards against serving a stale body.
    return result;
  }

  const etag = getEtag(result.value);
  if (etag) {
    // Stores the body the way a GET would return it.
    await writeEntry(url, { etag, value: JSON.parse(serialized) });
  } else {
    await removeCached(url);
  }

  return { success: true, value: null };
};
