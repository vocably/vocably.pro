import { GoogleLanguage } from '@vocably/model';
import { browserEnv } from './browserEnv';
import { getLocalDeck } from './decksStore';
import { isSignedIn } from './session';

const storage = browserEnv.storage.sync;
const storageKey = 'askForRatingCounter';

export const getAskForRatingCounter = async (
  language: GoogleLanguage
): Promise<number> => {
  const storageResult = await storage.get([storageKey]);

  if (storageResult[storageKey] !== undefined) {
    return storageResult[storageKey];
  }

  if (!(await isSignedIn())) {
    await storage.set({ [storageKey]: 1 });
    return 1;
  }

  const { cards } = await getLocalDeck(language);
  const newValue = cards.length >= 10 ? 10 : cards.length;
  await storage.set({ [storageKey]: newValue });

  return newValue;
};

export const storeAskForRatingCounter = async (newCounterValue: number) => {
  await storage.set({ [storageKey]: newCounterValue });
};

export const resetAskForRatingCounter = async () => {
  await storage.set({ [storageKey]: 1 });
};
