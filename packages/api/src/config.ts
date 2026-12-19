import { ResultError } from '@vocably/model';
import type { ApiCacheStorage } from './cacheStorage';

type ApiOptions = {
  publicBaseUrl: string;
  baseUrl: string;
  region: string;
  cardsBucket: string;
  // `forceRefresh` is set after the API has rejected the current token, so the
  // same token must not be returned again.
  getJwtToken: (options?: { forceRefresh?: boolean }) => Promise<string>;
  onError?: (error: ResultError) => void;
  // Where responses with an ETag are cached between requests. Defaults to an
  // in-memory storage that lives as long as the JavaScript context.
  cacheStorage?: ApiCacheStorage;
};

export let apiOptions: ApiOptions = {
  publicBaseUrl: '',
  baseUrl: '',
  region: '',
  cardsBucket: '',
  getJwtToken: () => Promise.resolve(''),
};

export const configureApi = (options: ApiOptions) => {
  apiOptions = options;
};
