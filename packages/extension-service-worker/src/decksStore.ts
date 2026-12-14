import {
  createDecksStore,
  createDefaultLanguageDeck,
  createIndexedDbStorage,
  DecksIdentity,
  DecksStorage,
  DecksStore,
} from '@vocably/decks';
import { LanguageDeck, Result } from '@vocably/model';
import { getCurrentUser } from 'aws-amplify/auth';
import posthog from 'posthog-js/dist/module.no-external';
import { browserEnv } from './browserEnv';

const getDecksIdentity = async (): Promise<DecksIdentity> => {
  try {
    const { userId } = await getCurrentUser();
    return { type: 'user', id: userId };
  } catch {
    return { type: 'none' };
  }
};

// For a service worker without IndexedDB. `storage.local` is capped at 10 MB.
const createExtensionLocalStorage = (): DecksStorage => ({
  getItem: async (key) => {
    const items = await browserEnv.storage.local.get([key]);
    const value = items[key];
    return typeof value === 'string' ? value : null;
  },
  setItem: async (key, value) => {
    await browserEnv.storage.local.set({ [key]: value });
  },
  removeItem: async (key) => {
    await browserEnv.storage.local.remove(key);
  },
});

const createStorage = (): DecksStorage =>
  typeof indexedDB !== 'undefined'
    ? createIndexedDbStorage()
    : createExtensionLocalStorage();

let loaded: Promise<DecksStore> | null = null;

/**
 * The user's language decks, kept in the extension's IndexedDB and synced to
 * the server by `@vocably/decks`, the way the mobile app, the website and the
 * web app do it. Every card and tag change is applied to the local deck right
 * away and queued for the server.
 *
 * The service worker is stopped when idle and loses its memory, so the store
 * is read from the storage again on every start, and the queue a stopped
 * worker left behind is pushed by `sync()`.
 *
 * Resolves once the decks stored on the device have been read.
 */
export const getDecksStore = (): Promise<DecksStore> => {
  if (loaded === null) {
    const store = createDecksStore({
      storage: createStorage(),
      getIdentity: getDecksIdentity,
      onStorageError: (error) => {
        console.error('Unable to save the decks', error);
        posthog.capture('extension-decks-storage-error', {
          error: String(error),
        });
      },
    });

    // A failed read leaves the store empty, which the deck refresh fills in.
    loaded = store.load().then(
      () => store,
      () => store
    );
  }

  return loaded;
};

/**
 * The local deck of the language, or an empty one.
 */
export const getLocalDeck = async (language: string): Promise<LanguageDeck> =>
  (await getDecksStore()).getSnapshot().decks[language]?.deck ??
  createDefaultLanguageDeck(language);

const refreshingLanguages = new Map<string, Promise<Result<LanguageDeck>>>();

/**
 * Pushes the queued changes and brings the deck of the language from the
 * server, falling back to the local deck when the server can't be reached.
 *
 * Calls made while one for the same language is running share it: the
 * analysis and the content script's deck request both refresh the deck.
 */
export const refreshLanguage = (
  language: string
): Promise<Result<LanguageDeck>> => {
  let refreshing = refreshingLanguages.get(language);

  if (!refreshing) {
    refreshing = getDecksStore()
      .then((store) => store.refreshLanguage(language))
      .catch(
        (error): Result<LanguageDeck> => ({
          success: false,
          reason: 'Unable to refresh the deck.',
          extra: error,
        })
      )
      .then(async (result) => {
        if (result.success) {
          return result;
        }

        console.info('Using the local deck', result);
        return {
          success: true as const,
          value: await getLocalDeck(language),
        };
      })
      .finally(() => refreshingLanguages.delete(language));
    refreshingLanguages.set(language, refreshing);
  }

  return refreshing;
};

/**
 * The store with the deck of the language on the device. A change made to a
 * deck that was never loaded would start from an empty one and miss the cards
 * the user already has.
 */
export const getStoreWithDeck = async (
  language: string
): Promise<DecksStore> => {
  const store = await getDecksStore();

  if (!store.getSnapshot().decks[language]) {
    await refreshLanguage(language);
  }

  return store;
};

const refreshedAtKey = 'decksRefreshedAt';
const refreshInterval = 60 * 60 * 1000;

/**
 * Pushes the queued changes and, at most once an hour, brings every deck from
 * the server. The time is kept in the storage: the worker's memory doesn't
 * outlive a stop.
 */
export const syncDecks = async (): Promise<void> => {
  const store = await getDecksStore();

  const items = await browserEnv.storage.local.get([refreshedAtKey]);
  const refreshedAt: number = items[refreshedAtKey] ?? 0;
  const now = Date.now();

  if (
    now - refreshedAt < refreshInterval &&
    Object.keys(store.getSnapshot().decks).length > 0
  ) {
    await store.sync();
    return;
  }

  await store.refresh();
  if (store.getSnapshot().status === 'loaded') {
    await browserEnv.storage.local.set({ [refreshedAtKey]: now });
  }
};
