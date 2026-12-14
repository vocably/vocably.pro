import { GoogleLanguage, Result } from '@vocably/model';
import { uniq } from 'lodash-es';
import { getDecksStore } from './decksStore';

// The languages translated from while the worker runs, the way the server
// list used to pick them up. A language without cards has no local deck.
let translatedLanguages: GoogleLanguage[] = [];

export const getUserLanguages = async (): Promise<Result<GoogleLanguage[]>> => {
  const store = await getDecksStore();

  if (Object.keys(store.getSnapshot().decks).length === 0) {
    await store.refresh().catch((error) => {
      console.error('Refreshing the decks failed', error);
    });
  }

  return {
    success: true,
    value: uniq([
      ...(Object.keys(store.getSnapshot().decks) as GoogleLanguage[]),
      ...translatedLanguages,
    ]),
  };
};

export const addLanguage = (toBeAdded: GoogleLanguage) => {
  translatedLanguages = [
    ...translatedLanguages.filter((language) => language !== toBeAdded),
    toBeAdded,
  ];
};
