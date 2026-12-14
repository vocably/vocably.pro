import {
  createDecksStore,
  createIndexedDbStorage,
  DecksStore,
} from '@vocably/decks';
import posthog from 'posthog-js';
import { getDecksIdentity } from '../user';

let loaded: Promise<DecksStore> | null = null;

/**
 * The visitor's language decks, kept on the device in IndexedDB and synced to
 * the server by `@vocably/decks`. Only the languages the visitor has looked
 * words up in are kept: each search refreshes its own language with
 * `refreshLanguage`.
 *
 * The keys and the database are the ones `@vocably/decks` uses everywhere, and
 * the app is served from the same origin, so it can share these decks.
 *
 * Resolves once the decks stored on the device have been read.
 */
export const getDecksStore = (): Promise<DecksStore> => {
  if (loaded === null) {
    const store = createDecksStore({
      storage: createIndexedDbStorage(),
      getIdentity: getDecksIdentity,
      onStorageError: (error) => {
        console.error('Unable to save the decks', error);
        posthog.capture('search-decks-storage-error', {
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
