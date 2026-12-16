import { LanguageExtras, Result } from '@vocably/model';
import { mapLanguageExtras } from '@vocably/model-operations';
import { isString } from 'lodash-es';
import { cachedGet, cachedPut, removeCached } from './cache';
import { parseJson } from './parseJson';
import { request } from './restClient';

// The extras of a language live in a user file of their own, apart from the
// deck: they change rarely and would only make the deck bigger.
const extrasUrl = (language: string) =>
  `/files/language-extras-${language}.json`;

export const loadLanguageExtras = async (
  language: string
): Promise<Result<LanguageExtras>> => {
  try {
    const result = await cachedGet(extrasUrl(language));

    if (result.success === false) {
      return result;
    }

    // A missing file comes back as an empty 204. The body is a string when
    // S3 doesn't hold the file as JSON.
    let value = result.value;
    if (isString(value)) {
      if (value.length === 0) {
        value = {};
      } else {
        const parseResult = parseJson(value);
        if (parseResult.success === false) {
          return parseResult;
        }
        value = parseResult.value;
      }
    }

    return {
      success: true,
      value: mapLanguageExtras(value),
    };
  } catch (e) {
    return {
      success: false,
      errorCode: 'LANGUAGE_EXTRAS_LOAD_ERROR',
      reason: 'An error during the loading of language extras has occurred.',
      extra: e,
    };
  }
};

export const saveLanguageExtras = async (
  language: string,
  extras: LanguageExtras
): Promise<Result<null>> => {
  try {
    return await cachedPut(extrasUrl(language), extras);
  } catch (e) {
    return {
      success: false,
      errorCode: 'LANGUAGE_EXTRAS_SAVE_ERROR',
      reason: 'An error during the saving of language extras has occurred.',
      extra: e,
    };
  }
};

export const deleteLanguageExtras = async (
  language: string
): Promise<Result<null>> => {
  try {
    const result = await request(extrasUrl(language), {
      method: 'DELETE',
    });
    await removeCached(extrasUrl(language));
    if (result.success === false) {
      return result;
    }
    return { success: true, value: null };
  } catch (e) {
    return {
      success: false,
      errorCode: 'LANGUAGE_EXTRAS_DELETE_ERROR',
      reason: 'An error during the deletion of language extras has occurred.',
      extra: e,
    };
  }
};
