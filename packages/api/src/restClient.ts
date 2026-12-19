import { Result } from '@vocably/model';
import {
  RawResponse,
  requestWithResponse as httpRequestWithResponse,
} from '@vocably/model-operations';
import { merge } from 'lodash-es';
import { apiOptions } from './config';

// An authenticated API request that also returns the status and the headers.
// A 304 Not Modified is a success without a value.
export const requestWithResponse = async (
  url: string,
  init: RequestInit
): Promise<Result<RawResponse>> => {
  const token = await apiOptions.getJwtToken();
  let headers = {
    Authorization: `Bearer ${token}`,
  };
  let result = await httpRequestWithResponse(
    apiOptions.baseUrl + url,
    merge({}, init, {
      headers,
    })
  );

  if (!result.success && result.errorCode === 'API_REQUEST_UNAUTHORIZED') {
    console.warn(`API_REQUEST_UNAUTHORIZED, retrying in 2 seconds...`, {
      tokenLength: token.length,
      result,
    });
    await new Promise((resolve) => setTimeout(resolve, 2000));
    // If the refresh fails (e.g. no network), the 401 stays the result.
    const newToken = await apiOptions
      .getJwtToken({ forceRefresh: true })
      .catch((error) => {
        console.warn('Unable to refresh the token', error);
        return null;
      });

    if (newToken !== null) {
      headers = {
        Authorization: `Bearer ${newToken}`,
      };
      result = await httpRequestWithResponse(
        apiOptions.baseUrl + url,
        merge({}, init, {
          headers,
        })
      );
      console.debug('retry result', result);
    }
  }

  if (!result.success && apiOptions.onError) {
    apiOptions.onError(result);
  }

  return result;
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
