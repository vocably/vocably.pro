import { IDBFactory } from 'fake-indexeddb';
import { createIndexedDbStorage } from './indexedDbStorage';

let factory: IDBFactory;

beforeEach(() => {
  factory = new IDBFactory();
});

describe('createIndexedDbStorage', () => {
  it('reads back what it writes', async () => {
    const storage = createIndexedDbStorage({ indexedDB: factory });

    await storage.setItem('user-1.languageDecks', '{"en":{}}');

    expect(await storage.getItem('user-1.languageDecks')).toBe('{"en":{}}');
  });

  it('returns null for a missing key', async () => {
    const storage = createIndexedDbStorage({ indexedDB: factory });

    expect(await storage.getItem('missing')).toBeNull();
  });

  it('removes a key', async () => {
    const storage = createIndexedDbStorage({ indexedDB: factory });

    await storage.setItem('key', 'value');
    await storage.removeItem('key');

    expect(await storage.getItem('key')).toBeNull();
  });

  it('shares the data between instances on the same database', async () => {
    const first = createIndexedDbStorage({ indexedDB: factory });
    const second = createIndexedDbStorage({ indexedDB: factory });

    await first.setItem('key', 'value');

    expect(await second.getItem('key')).toBe('value');
  });

  it('keeps databases with different names apart', async () => {
    const first = createIndexedDbStorage({ indexedDB: factory });
    const second = createIndexedDbStorage({
      indexedDB: factory,
      dbName: 'other',
    });

    await first.setItem('key', 'value');

    expect(await second.getItem('key')).toBeNull();
  });
});
