import { KeyValueStorageInterface } from '@aws-amplify/core';
import { mmkvStorage } from '../mmkvStorage';

type AuthCollection = Record<string, string>;

const storageKey = 'auth';

// The collection is read from storage on every call rather than cached: the
// iOS translation extension refreshes the tokens in the same storage, and a
// cached copy would overwrite them on the next write.
//
// Each read-modify-write is synchronous (MMKV's own API, no `await` in
// between), so concurrent calls can't interleave. Amplify relies on that: it
// removes the tokens with `Promise.all` when signing out.
const load = (): AuthCollection =>
  JSON.parse(mmkvStorage.getString(storageKey) ?? '{}');

const persist = (collection: AuthCollection) =>
  mmkvStorage.set(storageKey, JSON.stringify(collection));

export class AuthStorage implements KeyValueStorageInterface {
  async setItem(key: string, value: string) {
    const collection = load();
    collection[key] = value;
    persist(collection);
  }

  async getItem(key: string) {
    return load()[key] ?? null;
  }

  async removeItem(key: string) {
    const collection = load();
    delete collection[key];
    persist(collection);
  }

  async clear() {
    mmkvStorage.remove(storageKey);
  }
}
