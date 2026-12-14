// The keys are shared with the iOS translation extension
// (mobile-app/ios/VocablyTranslate/Core/KeyValueStorage.swift).
export const decksStorageKey = (storageId: string) =>
  `${storageId}.languageDecks`;

export const transformationsStorageKey = (storageId: string) =>
  `${storageId}.languageTransformations`;

export const selectedLanguageStorageKey = 'languagesContainerSelectedLanguage';
