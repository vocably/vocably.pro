// Any asynchronous key-value storage: IndexedDB, MMKV, localStorage, etc.
// Matches `DecksStorage` of `@vocably/decks`, so its `createIndexedDbStorage`
// can be passed as is.
export type ApiCacheStorage = {
  getItem(key: string): Promise<string | null | undefined>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export const createMemoryCacheStorage = (): ApiCacheStorage => {
  const items = new Map<string, string>();

  return {
    getItem: async (key) => items.get(key),
    setItem: async (key, value) => {
      items.set(key, value);
    },
    removeItem: async (key) => {
      items.delete(key);
    },
  };
};
