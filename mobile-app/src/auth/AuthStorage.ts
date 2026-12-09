import { KeyValueStorageInterface } from '@aws-amplify/core';
import * as asyncAppStorage from '../asyncAppStorage';

type AuthCollection = Record<string, string>;

const storageKey = 'auth';

// The collection is read from storage on every call rather than cached: the
// iOS translation extension refreshes the tokens in the same storage, and a
// cached copy would overwrite them on the next write.
const load = async (): Promise<AuthCollection> =>
  JSON.parse((await asyncAppStorage.getItem(storageKey)) ?? '{}');

const persist = (collection: AuthCollection) =>
  asyncAppStorage.setItem(storageKey, JSON.stringify(collection));

export class AuthStorage implements KeyValueStorageInterface {
  async setItem(key: string, value: string) {
    const collection = await load();
    collection[key] = value;
    await persist(collection);
  }

  async getItem(key: string) {
    const collection = await load();
    return collection[key] ?? null;
  }

  async removeItem(key: string) {
    const collection = await load();
    delete collection[key];
    await persist(collection);
  }

  async clear() {
    await asyncAppStorage.removeItem(storageKey);
  }
}
