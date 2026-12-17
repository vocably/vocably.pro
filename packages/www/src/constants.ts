export const searchConfig = {
  sourceLanguageLocalStorageKey: 'searchSourceLanguage',
  targetLanguageLocalStorageKey: 'searchTargetLanguage',
  knowsHowToAddLocalStorageKey: 'searchKnowsHowToAdd',
};

/**
 * Dispatched on `window` by the search page, which is its own bundle, to have
 * the website content script open its popup for a related word. The content
 * script calls `preventDefault()` on it, so the page can tell whether it was
 * there to handle it. The detail is a `RelatedWordClickPayload`.
 */
export const lookUpRelatedWordEvent = 'vocably-look-up-related-word';
