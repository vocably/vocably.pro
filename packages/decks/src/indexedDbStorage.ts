import { DecksStorage } from './storage';

export type IndexedDbStorageOptions = {
  dbName?: string;
  storeName?: string;
  // Defaults to the global `indexedDB`.
  indexedDB?: IDBFactory;
};

const requestToPromise = <T>(request: IDBRequest<T>): Promise<T> =>
  new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

// A key-value `DecksStorage` on top of IndexedDB, for browsers. Unlike
// `localStorage` it isn't capped at a few megabytes, so it fits large decks.
//
// The website and the web app share an origin, so with the same database
// name they share the decks.
export const createIndexedDbStorage = ({
  dbName = 'vocably-decks',
  storeName = 'keyval',
  indexedDB: factory,
}: IndexedDbStorageOptions = {}): DecksStorage => {
  let dbPromise: Promise<IDBDatabase> | null = null;

  const openDb = (): Promise<IDBDatabase> => {
    if (dbPromise === null) {
      dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
        const request = (factory ?? indexedDB).open(dbName, 1);
        request.onupgradeneeded = () => {
          request.result.createObjectStore(storeName);
        };
        request.onsuccess = () => {
          const db = request.result;
          // Lets another tab upgrade the database; the next call reopens it.
          db.onversionchange = () => {
            db.close();
            dbPromise = null;
          };
          db.onclose = () => {
            dbPromise = null;
          };
          resolve(db);
        };
        request.onerror = () => reject(request.error);
        request.onblocked = () =>
          reject(new Error(`Opening IndexedDB "${dbName}" is blocked.`));
      }).catch((error) => {
        // A failed open must not keep every later call from trying again.
        dbPromise = null;
        throw error;
      });
    }

    return dbPromise;
  };

  const write = async (
    operation: (store: IDBObjectStore) => IDBRequest
  ): Promise<void> => {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(storeName, 'readwrite');
      operation(transaction.objectStore(storeName));
      // Resolves once the write is durable rather than merely requested.
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  };

  return {
    getItem: async (key) => {
      const db = await openDb();
      const value = await requestToPromise(
        db.transaction(storeName, 'readonly').objectStore(storeName).get(key)
      );
      return typeof value === 'string' ? value : null;
    },
    setItem: (key, value) => write((store) => store.put(value, key)),
    removeItem: (key) => write((store) => store.delete(key)),
  };
};
