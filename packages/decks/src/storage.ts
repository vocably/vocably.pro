// Any asynchronous key-value storage: MMKV, localStorage, chrome.storage, etc.
export type DecksStorage = {
  getItem(key: string): Promise<string | null | undefined>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
};

export const createMemoryStorage = (
  initial: Record<string, string> = {}
): DecksStorage & { items: Record<string, string> } => {
  const items: Record<string, string> = { ...initial };

  return {
    items,
    getItem: async (key) => items[key],
    setItem: async (key, value) => {
      items[key] = value;
    },
    removeItem: async (key) => {
      delete items[key];
    },
  };
};

type SyncWebStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

// Wraps a synchronous Web Storage (`localStorage`, `sessionStorage`).
export const createWebStorage = (storage: SyncWebStorage): DecksStorage => ({
  getItem: async (key) => storage.getItem(key),
  setItem: async (key, value) => storage.setItem(key, value),
  removeItem: async (key) => storage.removeItem(key),
});
