import { Result } from '@vocably/model';
import { merge } from 'lodash-es';

export type RawResponse = {
  status: number;
  headers: Headers;
  // `undefined` for a 304 Not Modified, which has no body.
  value: any;
};

// Like `request`, but also returns the status and the headers. A 304 Not
// Modified (an answer to `If-None-Match`) is a success without a value.
export const requestWithResponse = async (
  url: string,
  init: RequestInit
): Promise<Result<RawResponse>> => {
  try {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    const response = await fetch(
      url,
      merge(init, {
        headers,
      })
    );

    if (response.status === 304) {
      return {
        success: true,
        value: {
          status: response.status,
          headers: response.headers,
          value: undefined,
        },
      };
    }

    if (!response.ok) {
      console.error('API error', await response.text());
      return {
        success: false,
        errorCode:
          response.status === 401
            ? 'API_REQUEST_UNAUTHORIZED'
            : 'API_REQUEST_NOT_OK',
        reason: 'The API has returned failed status.',
        extra: response,
      };
    }

    if (
      response.headers.has('Content-Type') &&
      response.headers.get('Content-Type').startsWith('application/json') &&
      response.headers.get('Content-Length') !== '0'
    ) {
      return {
        success: true,
        value: {
          status: response.status,
          headers: response.headers,
          value: await response.json(),
        },
      };
    }

    return {
      success: true,
      value: {
        status: response.status,
        headers: response.headers,
        value: await response.text(),
      },
    };
  } catch (e: any) {
    if (e.name === 'AbortError') {
      return {
        success: false,
        errorCode: 'API_REQUEST_ABORTED',
        reason: 'The request was aboarted by another user operation.',
        extra: e,
      };
    }

    if (
      e.message === 'Failed to fetch' ||
      e.message === 'Network request failed'
    ) {
      return {
        success: false,
        errorCode: 'NETWORK_REQUEST_ERROR',
        reason: 'Network request failed',
        extra: e,
      };
    }

    return {
      success: false,
      errorCode: 'API_REQUEST_UNHANDLED_ERROR',
      reason: 'Un unexpected error has occurred during the request.',
      extra: e,
    };
  }
};

export const request = async (
  url: string,
  init: RequestInit
): Promise<Result<any>> => {
  const result = await requestWithResponse(url, init);

  if (result.success === false) {
    return result;
  }

  return {
    success: true,
    value: result.value.value,
  };
};
