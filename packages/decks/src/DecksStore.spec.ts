import { configureApi } from '@vocably/api';
import { LanguageDeck, LanguageExtras, SrsCard, TagItem } from '@vocably/model';
import { serializeDeck } from '@vocably/model-operations';
import { createSrsItem } from '@vocably/srs';
import { createServer } from 'http';
import { AddressInfo } from 'net';
import { createDecksStore, DecksStore } from './DecksStore';
import { DecksIdentity } from './identity';
import { createMemoryStorage } from './storage';
import { createDefaultLanguageContainerDeck, DecksCollection } from './types';

// An in-process stand-in for the `/languages` and the
// `/files/language-extras-*.json` endpoints of the API. It speaks HTTP, so the
// real `@vocably/api` client talks to it through `fetch`.
type Backend = {
  url: string;
  decks: Record<string, ReturnType<typeof serializeDeck>>;
  extras: Record<string, LanguageExtras>;
  requests: string[];
  isDown: boolean;
  // Methods that fail while the rest of the API keeps working.
  failingMethods: string[];
  // Paths that fail while the rest of the API keeps working.
  failingPaths: string[];
  // Holds the responses to these methods until `release` is called.
  heldMethods: string[];
  release: () => void;
  close: () => Promise<void>;
};

const startBackend = async (): Promise<Backend> => {
  let held: (() => void)[] = [];
  const backend: Backend = {
    url: '',
    decks: {},
    extras: {},
    requests: [],
    isDown: false,
    failingMethods: [],
    failingPaths: [],
    heldMethods: [],
    release: () => {
      const toRelease = held;
      held = [];
      toRelease.forEach((respond) => respond());
    },
    close: async () => undefined,
  };

  const server = createServer((req, res) => {
    let body = '';
    req.on('data', (chunk: Buffer) => (body += chunk.toString()));
    req.on('end', () => {
      const method = req.method ?? 'GET';
      const path = req.url ?? '/';
      backend.requests.push(`${method} ${path}`);

      const respond = () => {
        if (
          backend.isDown ||
          backend.failingMethods.includes(method) ||
          backend.failingPaths.includes(path)
        ) {
          res.statusCode = 500;
          res.end('Server is down');
          return;
        }

        if (method === 'GET' && path === '/languages') {
          const contents = Object.keys(backend.decks)
            .map(
              (language) => `<Contents><Key>user-1/${language}</Key></Contents>`
            )
            .join('');
          res.setHeader('Content-Type', 'application/xml');
          res.end(`<ListBucketResult>${contents}</ListBucketResult>`);
          return;
        }

        const extrasFile = path.match(/^\/files\/language-extras-(.+)\.json$/);
        if (extrasFile) {
          const language = extrasFile[1];
          if (method === 'GET') {
            const extras = backend.extras[language];
            if (extras) {
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(extras));
              return;
            }
            // A missing user file is an empty 204.
            res.statusCode = 204;
            res.end();
            return;
          }
          if (method === 'PUT') {
            backend.extras[language] = JSON.parse(body);
            res.end();
            return;
          }
          if (method === 'DELETE') {
            delete backend.extras[language];
            res.end();
            return;
          }
        }

        const language = path.replace(/^\/languages\//, '');

        if (method === 'GET') {
          const deck = backend.decks[language];
          if (deck) {
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(deck));
            return;
          }
          res.end();
          return;
        }

        if (method === 'PUT') {
          backend.decks[language] = JSON.parse(body);
          res.end();
          return;
        }

        if (method === 'DELETE') {
          delete backend.decks[language];
          res.end();
          return;
        }

        res.statusCode = 404;
        res.end();
      };

      if (backend.heldMethods.includes(method)) {
        held.push(respond);
      } else {
        respond();
      }
    });
  });

  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address() as AddressInfo;
  backend.url = `http://127.0.0.1:${port}`;
  backend.close = () =>
    new Promise<void>((resolve) => {
      server.closeAllConnections();
      server.close(() => resolve());
    });

  return backend;
};

const user: DecksIdentity = { type: 'user', id: 'user-1' };
const anonymous: DecksIdentity = { type: 'anonymous' };

const makeCard = (language: string, source: string): SrsCard => ({
  ...createSrsItem(),
  language,
  source,
  definition: '',
  translation: '',
  partOfSpeech: 'noun',
  tags: [],
});

const makeDeck = (
  language: string,
  sources: string[] = [],
  tags: TagItem[] = []
): LanguageDeck => ({
  language,
  tags,
  cards: sources.map((source) => ({
    id: `c-${source}`,
    created: 1,
    data: makeCard(language, source),
  })),
  settings: {},
});

const travel: TagItem = {
  id: 't-travel',
  created: 1,
  data: { title: 'travel' },
};

const waitFor = async (assertion: () => void, timeout = 2000) => {
  const started = Date.now();
  for (;;) {
    try {
      assertion();
      return;
    } catch (error) {
      if (Date.now() - started > timeout) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 10));
    }
  }
};

let backend: Backend;
let storage: ReturnType<typeof createMemoryStorage>;
let identity: DecksIdentity;
let store: DecksStore;

const sources = (language: string) =>
  (store.getSnapshot().decks[language]?.deck.cards ?? []).map(
    (card) => card.data.source
  );

const serverSources = (language: string) =>
  (backend.decks[language]?.cards ?? []).map((card) => card.data.source);

const stored = (key: string) => JSON.parse(storage.items[key]);

const storeDecks = (key: string, decks: Record<string, LanguageDeck>) => {
  const collection: DecksCollection = {};
  for (const [language, deck] of Object.entries(decks)) {
    collection[language] = {
      ...createDefaultLanguageContainerDeck(language),
      status: 'loaded',
      deck,
    };
  }
  storage.items[key] = JSON.stringify(collection);
};

const start = async () => {
  await store.load();
  await store.refresh();
};

beforeEach(async () => {
  backend = await startBackend();
  configureApi({
    publicBaseUrl: backend.url,
    baseUrl: backend.url,
    region: 'test',
    cardsBucket: 'test',
    getJwtToken: async () => 'token',
  });

  storage = createMemoryStorage();
  identity = user;
  store = createDecksStore({ storage, getIdentity: async () => identity });
});

afterEach(async () => {
  backend.release();
  await store.sync();
  await backend.close();
});

describe('createDecksStore', () => {
  it('loads the server decks and selects the first language', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    backend.decks.fr = serializeDeck(makeDeck('fr', ['bonjour']));

    await store.load();
    expect(store.getSnapshot().status).toBe('loading');

    await store.refresh();

    expect(store.getSnapshot()).toMatchObject({
      status: 'loaded',
      selectedLanguage: 'en',
    });
    expect(sources('fr')).toEqual(['bonjour']);
    expect(Object.keys(stored('user-1.languageDecks'))).toEqual(['en', 'fr']);
    expect(storage.items.languagesContainerSelectedLanguage).toBe('en');
  });

  it('is loaded from the storage before the server answers', async () => {
    storeDecks('user-1.languageDecks', { en: makeDeck('en', ['cached']) });
    storage.items.languagesContainerSelectedLanguage = 'en';

    await store.load();

    expect(store.getSnapshot().status).toBe('loaded');
    expect(sources('en')).toEqual(['cached']);
    expect(backend.requests).toEqual([]);
  });

  it('notifies subscribers with a new snapshot on every change', async () => {
    let calls = 0;
    const unsubscribe = store.subscribe(() => calls++);
    const before = store.getSnapshot();

    await store.load();
    await store.addLanguage('de');

    expect(calls).toBeGreaterThan(0);
    expect(store.getSnapshot()).not.toBe(before);
    expect(store.getSnapshot()).toBe(store.getSnapshot());

    unsubscribe();
    const count = calls;
    await store.selectLanguage('de');
    expect(calls).toBe(count);
  });

  it('fails to load when nothing is stored and the server is down', async () => {
    backend.isDown = true;

    await start();
    expect(store.getSnapshot().status).toBe('error');

    backend.isDown = false;
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await store.refresh();

    expect(store.getSnapshot().status).toBe('loaded');
    expect(sources('en')).toEqual(['hello']);
  });

  it('applies changes locally first and syncs them to the server', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello', 'bye']));
    await start();

    const added = await store.addCard('en', makeCard('en', 'goodbye'));
    expect(added.success).toBe(true);
    expect(sources('en')).toEqual(['hello', 'bye', 'goodbye']);

    const updated = await store.updateCard('en', 'c-hello', {
      translation: 'hallo',
    });
    expect(updated).toMatchObject({
      success: true,
      value: { id: 'c-hello', data: { translation: 'hallo' } },
    });

    await store.removeCard('en', 'c-bye');
    expect(sources('en')).toEqual(['hello', 'goodbye']);

    await store.sync();

    expect(serverSources('en')).toEqual(['hello', 'goodbye']);
    expect(
      backend.decks.en.cards.find((card) => card.id === 'c-hello')?.data
        .translation
    ).toBe('hallo');
    expect(store.getTransformations('en')).toEqual([]);
    expect(stored('user-1.languageTransformations')).toEqual({ en: [] });
  });

  it('adds many cards with a single storage write', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    let writes = 0;
    const setItem = storage.setItem;
    storage.setItem = async (key, value) => {
      if (key === 'user-1.languageDecks') {
        writes++;
      }
      return setItem(key, value);
    };

    const result = await store.addCards('en', [
      makeCard('en', 'one'),
      makeCard('en', 'two'),
    ]);

    expect(writes).toBe(1);
    expect(
      result.success && result.value.map((card) => card.data.source)
    ).toEqual(['one', 'two']);
    expect(sources('en')).toEqual(['hello', 'one', 'two']);
    expect(store.getTransformations('en')).toHaveLength(2);

    await store.sync();

    expect(serverSources('en')).toEqual(['hello', 'one', 'two']);
  });

  it('restores a removed card with its original id', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello', 'bye']));
    await start();

    const card = store.getSnapshot().decks.en.deck.cards[1];
    await store.removeCard('en', card.id);
    expect(sources('en')).toEqual(['hello']);

    const result = await store.restoreCard('en', card);

    expect(result).toEqual({ success: true, value: card });
    expect(sources('en')).toEqual(['hello', 'bye']);

    await store.sync();

    expect(backend.decks.en.cards.map((item) => item.id)).toEqual([
      'c-hello',
      'c-bye',
    ]);
  });

  it('does not change anything when updating a missing card', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    const result = await store.updateCard('en', 'c-missing', {
      translation: 'nothing',
    });

    expect(result).toEqual({
      success: false,
      reason: 'Unable to find card with id c-missing',
    });
    expect(store.getTransformations('en')).toEqual([]);
  });

  it('adds, renames and removes tags and saves the deck settings', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    const added = await store.addTag('en', { title: 'travel' });
    const tagId = added.success ? added.value.id : '';
    await store.updateCard('en', 'c-hello', {
      tags: [{ id: tagId, created: 1, data: { title: 'travel' } }],
    });

    const renamed = await store.updateTag('en', tagId, { title: 'trips' });
    expect(renamed).toMatchObject({ value: { data: { title: 'trips' } } });
    expect(
      store.getSnapshot().decks.en.deck.cards[0].data.tags[0].data.title
    ).toBe('trips');

    await store.updateSettings('en', { hideDefinitions: true });
    await store.sync();

    expect(backend.decks.en.tags?.map((tag) => tag.data.title)).toEqual([
      'trips',
    ]);
    expect(backend.decks.en.settings).toEqual({ hideDefinitions: true });

    await store.removeTag('en', tagId);
    await store.sync();

    expect(store.getSnapshot().decks.en.deck.tags).toEqual([]);
    expect(backend.decks.en.tags).toEqual([]);
    expect(backend.decks.en.cards[0].data.tagIds).toEqual([]);
  });

  it('keeps changes made while the server is down and pushes them later', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    backend.isDown = true;
    await store.addCard('en', makeCard('en', 'offline'));
    await store.sync();

    expect(store.getTransformations('en')).toHaveLength(1);
    expect(stored('user-1.languageTransformations').en).toHaveLength(1);

    await store.refresh();
    expect(sources('en')).toEqual(['hello', 'offline']);

    // The server lists and loads decks but can't save them: its copy is
    // behind, so the local deck wins.
    backend.isDown = false;
    backend.failingMethods = ['PUT'];
    await store.refresh();
    expect(sources('en')).toEqual(['hello', 'offline']);
    expect(serverSources('en')).toEqual(['hello']);

    backend.failingMethods = [];
    await store.refresh();
    expect(serverSources('en')).toEqual(['hello', 'offline']);
    expect(sources('en')).toEqual(['hello', 'offline']);
    expect(store.getTransformations('en')).toEqual([]);
  });

  it('keeps the changes queued while a deck is being saved', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    // Another device adds a card the app doesn't know about.
    backend.decks.en = serializeDeck(makeDeck('en', ['hello', 'browser']));

    backend.heldMethods = ['PUT'];
    await store.addCard('en', makeCard('en', 'first'));
    await waitFor(() =>
      expect(backend.requests).toContain('PUT /languages/en')
    );

    // The first save is still on its way.
    await store.addCard('en', makeCard('en', 'second'));
    expect(store.getTransformations('en')).toHaveLength(2);

    backend.heldMethods = [];
    backend.release();
    await store.sync();

    expect(serverSources('en')).toEqual([
      'hello',
      'browser',
      'first',
      'second',
    ]);
    expect(sources('en')).toEqual(['hello', 'browser', 'first', 'second']);
    expect(store.getTransformations('en')).toEqual([]);
  });

  it('takes the changes made elsewhere into the local deck after a sync', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello'], [travel]));
    await start();
    await store.storeDeck({
      ...store.getSnapshot().decks.en,
      selectedTags: [travel],
    });

    // Another device adds a card the app doesn't know about.
    backend.decks.en = serializeDeck(
      makeDeck('en', ['hello', 'browser'], [travel])
    );

    await store.addCard('en', makeCard('en', 'app'));
    expect(sources('en')).toEqual(['hello', 'app']);

    await store.sync();

    expect(serverSources('en')).toEqual(['hello', 'browser', 'app']);
    expect(sources('en')).toEqual(['hello', 'browser', 'app']);
    expect(store.getSnapshot().decks.en.selectedTags).toEqual([travel]);
    expect(
      stored('user-1.languageDecks').en.deck.cards.map(
        (card: { data: { source: string } }) => card.data.source
      )
    ).toEqual(['hello', 'browser', 'app']);
  });

  it('keeps a change made while the server decks are being loaded', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    backend.heldMethods = ['GET'];
    const refreshing = store.refresh();
    await waitFor(() =>
      expect(
        backend.requests.filter((r) => r === 'GET /languages')
      ).toHaveLength(2)
    );

    backend.heldMethods = [];
    await store.addCard('en', makeCard('en', 'meanwhile'));
    await store.sync();

    // The deck the server is about to return doesn't have the new card.
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    backend.release();
    await refreshing;

    expect(sources('en')).toEqual(['hello', 'meanwhile']);
  });

  it('keeps the selected tags of a deck when the decks are refreshed', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello'], [travel]));
    await start();

    await store.storeDeck({
      ...store.getSnapshot().decks.en,
      selectedTags: [travel],
      noTags: true,
    });
    await store.refresh();

    expect(store.getSnapshot().decks.en).toMatchObject({
      selectedTags: [travel],
      noTags: true,
    });
  });

  it('adds a language on the server and selects it', async () => {
    backend.decks.en = serializeDeck(makeDeck('en'));
    await start();

    const result = await store.addLanguage('de');

    expect(result.success).toBe(true);
    expect(Object.keys(store.getSnapshot().decks)).toEqual(['en', 'de']);
    expect(store.getSnapshot().selectedLanguage).toBe('de');
    expect(Object.keys(backend.decks)).toEqual(['en', 'de']);
  });

  it('selects a language that is already added instead of adding it', async () => {
    backend.decks.en = serializeDeck(makeDeck('en'));
    backend.decks.fr = serializeDeck(makeDeck('fr'));
    await start();

    const result = await store.addLanguage('fr');

    expect(result.success).toBe(false);
    expect(store.getSnapshot().selectedLanguage).toBe('fr');
    expect(backend.requests).not.toContain('PUT /languages/fr');
  });

  it('deletes a language with its queue and selects the remaining one', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    backend.decks.fr = serializeDeck(makeDeck('fr', ['bonjour']));
    await start();

    backend.failingMethods = ['PUT'];
    await store.addCard('en', makeCard('en', 'queued'));
    await store.sync();
    backend.failingMethods = [];

    const result = await store.deleteLanguage('en');

    expect(result.success).toBe(true);
    expect(Object.keys(backend.decks)).toEqual(['fr']);
    expect(Object.keys(store.getSnapshot().decks)).toEqual(['fr']);
    expect(store.getSnapshot().selectedLanguage).toBe('fr');
    expect(stored('user-1.languageTransformations')).toEqual({});
  });

  it('keeps the language when the server refuses to delete it', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    backend.isDown = true;
    const result = await store.deleteLanguage('en');

    expect(result.success).toBe(false);
    expect(sources('en')).toEqual(['hello']);
  });

  it('picks up the decks and the queue another process wrote to the storage', async () => {
    backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
    await start();

    // The iOS translation extension adds a card while the app is in the
    // background (ios/VocablyTranslate/Core/DeckStore.swift).
    const card = { id: 'ext-1', created: 2, data: makeCard('en', 'goodbye') };
    const decks: DecksCollection = stored('user-1.languageDecks');
    decks.en.deck.cards.push(card);
    storage.items['user-1.languageDecks'] = JSON.stringify(decks);
    storage.items['user-1.languageTransformations'] = JSON.stringify({
      en: [{ type: 'addCard', card }],
    });

    await store.reload();
    expect(sources('en')).toEqual(['hello', 'goodbye']);

    await store.sync();
    expect(serverSources('en')).toEqual(['hello', 'goodbye']);
    expect(stored('user-1.languageTransformations')).toEqual({ en: [] });
  });

  it('switches to the decks of whoever is signed in', async () => {
    storeDecks('anonymous.languageDecks', { en: makeDeck('en', ['anon']) });
    storeDecks('user-1.languageDecks', { fr: makeDeck('fr', ['mine']) });
    identity = anonymous;
    await store.load();
    expect(sources('en')).toEqual(['anon']);

    identity = user;
    await store.addCard('fr', makeCard('fr', 'new'));

    expect(Object.keys(store.getSnapshot().decks)).toEqual(['fr']);
    expect(sources('fr')).toEqual(['mine', 'new']);
    expect(Object.keys(stored('anonymous.languageDecks'))).toEqual(['en']);
  });

  describe('refreshLanguage', () => {
    it('replaces the local deck of the language with the server one', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      await store.load();

      const result = await store.refreshLanguage('en');

      expect(result).toMatchObject({ success: true });
      expect(sources('en')).toEqual(['hello']);
      expect(Object.keys(stored('user-1.languageDecks'))).toEqual(['en']);
      expect(backend.requests).toEqual([
        'GET /languages/en',
        'GET /files/language-extras-en.json',
      ]);
    });

    it('leaves the other languages alone', async () => {
      storeDecks('user-1.languageDecks', {
        en: makeDeck('en', ['old']),
        fr: makeDeck('fr', ['local']),
      });
      backend.decks.en = serializeDeck(makeDeck('en', ['new']));
      backend.decks.fr = serializeDeck(makeDeck('fr', ['server']));
      await store.load();

      await store.refreshLanguage('en');

      expect(sources('en')).toEqual(['new']);
      expect(sources('fr')).toEqual(['local']);
      expect(backend.requests).toEqual([
        'GET /languages/en',
        'GET /files/language-extras-en.json',
      ]);
    });

    it('pushes the queued changes before loading', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      await store.load();
      await store.refreshLanguage('en');

      backend.isDown = true;
      await store.addCard('en', makeCard('en', 'offline'));
      await store.sync();
      backend.isDown = false;

      await store.refreshLanguage('en');

      expect(serverSources('en')).toEqual(['hello', 'offline']);
      expect(sources('en')).toEqual(['hello', 'offline']);
      expect(store.getTransformations('en')).toEqual([]);
    });

    it('keeps the local deck when its changes could not be pushed', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      await store.load();
      await store.refreshLanguage('en');

      backend.failingMethods = ['PUT'];
      await store.addCard('en', makeCard('en', 'unsaved'));

      const result = await store.refreshLanguage('en');

      expect(result).toMatchObject({ success: true });
      expect(sources('en')).toEqual(['hello', 'unsaved']);
      expect(store.getTransformations('en')).toHaveLength(1);
    });

    it('keeps a change made while the deck is being loaded', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      await store.load();
      await store.refreshLanguage('en');

      backend.heldMethods = ['GET'];
      const refreshing = store.refreshLanguage('en');
      await waitFor(() =>
        expect(
          backend.requests.filter((r) => r === 'GET /languages/en')
        ).toHaveLength(2)
      );

      backend.heldMethods = [];
      await store.addCard('en', makeCard('en', 'meanwhile'));
      await store.sync();

      // The deck the server is about to return doesn't have the new card.
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      backend.release();
      await refreshing;

      expect(sources('en')).toEqual(['hello', 'meanwhile']);
    });

    it('keeps the selected tags of the deck', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello'], [travel]));
      await store.load();
      await store.refreshLanguage('en');
      await store.storeDeck({
        ...store.getSnapshot().decks.en,
        selectedTags: [travel],
        noTags: true,
      });

      await store.refreshLanguage('en');

      expect(store.getSnapshot().decks.en).toMatchObject({
        selectedTags: [travel],
        noTags: true,
      });
    });

    it('does not add a language the user has nothing in', async () => {
      await store.load();

      const result = await store.refreshLanguage('de');

      expect(result).toMatchObject({
        success: true,
        value: { language: 'de', cards: [], tags: [] },
      });
      expect(store.getSnapshot().decks.de).toBeUndefined();
      expect(storage.items['user-1.languageDecks']).toBeUndefined();
    });

    it('fails and keeps the local deck when the server is down', async () => {
      storeDecks('user-1.languageDecks', { en: makeDeck('en', ['cached']) });
      backend.isDown = true;
      await store.load();

      const result = await store.refreshLanguage('en');

      expect(result.success).toBe(false);
      expect(sources('en')).toEqual(['cached']);
    });

    it('never reaches the server for anonymous users', async () => {
      identity = anonymous;
      storeDecks('anonymous.languageDecks', { en: makeDeck('en', ['local']) });
      await store.load();

      const result = await store.refreshLanguage('en');

      expect(result).toMatchObject({
        success: true,
        value: { language: 'en' },
      });
      expect(sources('en')).toEqual(['local']);
      expect(backend.requests).toEqual([]);
    });
  });

  describe('card extras', () => {
    const extrasUrl = '/files/language-extras-en.json';

    const extraOf = (id: string) =>
      store.getSnapshot().decks.en.deck.cards.find((card) => card.id === id)
        ?.data.extra;

    const serverCardData = () =>
      (backend.decks.en?.cards ?? []).map((card) => card.data);

    const startWith = async (extras: LanguageExtras = { cards: {} }) => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello', 'world']));
      backend.extras.en = extras;
      await start();
      backend.requests = [];
    };

    it('are merged into the cards on refresh', async () => {
      await startWith({
        cards: {
          'c-hello': { extra: { synonyms: ['hi'] } },
          'c-gone': { extra: { sideA: 'A' } },
        },
      });

      expect(extraOf('c-hello')).toEqual({ synonyms: ['hi'] });
      expect(extraOf('c-world')).toBeUndefined();
    });

    it('are merged on update and saved to the extras file only', async () => {
      await startWith({
        cards: { 'c-hello': { extra: { synonyms: ['hi'] } } },
      });

      const result = await store.updateCard('en', 'c-hello', {
        extra: { sideA: 'A' },
      });
      await store.sync();

      expect(result).toMatchObject({
        success: true,
        value: { data: { extra: { synonyms: ['hi'], sideA: 'A' } } },
      });
      expect(backend.extras.en).toEqual({
        cards: { 'c-hello': { extra: { synonyms: ['hi'], sideA: 'A' } } },
      });
      expect(backend.requests).not.toContain('PUT /languages/en');
      expect(backend.requests).toContain(`PUT ${extrasUrl}`);
      expect(store.getTransformations('en')).toEqual([]);
      expect(extraOf('c-hello')).toEqual({ synonyms: ['hi'], sideA: 'A' });
    });

    it('queue the complete extra', async () => {
      await startWith({
        cards: { 'c-hello': { extra: { synonyms: ['hi'] } } },
      });
      backend.isDown = true;

      await store.updateCard('en', 'c-hello', { extra: { sideB: 'B' } });

      expect(store.getTransformations('en')).toEqual([
        {
          type: 'updateCard',
          id: 'c-hello',
          data: { extra: { synonyms: ['hi'], sideB: 'B' } },
        },
      ]);
      backend.isDown = false;
    });

    it('clear a field set to undefined and the whole extra', async () => {
      await startWith({
        cards: { 'c-hello': { extra: { synonyms: ['hi'], sideA: 'A' } } },
      });

      await store.updateCard('en', 'c-hello', { extra: { sideA: undefined } });
      await store.sync();
      expect(extraOf('c-hello')).toEqual({ synonyms: ['hi'] });
      expect(backend.extras.en).toEqual({
        cards: { 'c-hello': { extra: { synonyms: ['hi'] } } },
      });

      await store.updateCard('en', 'c-hello', { extra: undefined });
      await store.sync();
      expect(extraOf('c-hello')).toBeUndefined();
      expect(backend.extras.en).toEqual({ cards: {} });
    });

    it('leave the extras file alone on other updates', async () => {
      await startWith();

      await store.updateCard('en', 'c-hello', { translation: 'hallo' });
      await store.sync();

      expect(backend.requests).toContain('PUT /languages/en');
      expect(backend.requests).not.toContain(`GET ${extrasUrl}`);
      expect(backend.requests).not.toContain(`PUT ${extrasUrl}`);
    });

    it('never reach the deck file', async () => {
      await startWith();

      await store.addCard('en', {
        ...makeCard('en', 'new'),
        extra: { sideA: 'A' },
      });
      await store.updateCard('en', 'c-hello', {
        translation: 'hallo',
        extra: { sideB: 'B' },
      });
      await store.sync();

      expect(serverCardData().every((data) => !('extra' in data))).toBe(true);
      expect(serverSources('en')).toEqual(['hello', 'world', 'new']);
      const newId = store
        .getSnapshot()
        .decks.en.deck.cards.find((card) => card.data.source === 'new')!.id;
      expect(backend.extras.en).toEqual({
        cards: {
          [newId]: { extra: { sideA: 'A' } },
          'c-hello': { extra: { sideB: 'B' } },
        },
      });
      expect(extraOf(newId)).toEqual({ sideA: 'A' });
    });

    it('are removed with the card', async () => {
      await startWith({ cards: { 'c-hello': { extra: { sideA: 'A' } } } });

      await store.removeCard('en', 'c-hello');
      await store.sync();

      expect(serverSources('en')).toEqual(['world']);
      expect(backend.extras.en).toEqual({ cards: {} });
    });

    it('keep the ones saved elsewhere', async () => {
      await startWith();
      backend.extras.en = {
        cards: { 'c-world': { extra: { sideA: 'from another device' } } },
      };

      await store.updateCard('en', 'c-hello', { extra: { sideA: 'A' } });
      await store.sync();

      expect(backend.extras.en).toEqual({
        cards: {
          'c-world': { extra: { sideA: 'from another device' } },
          'c-hello': { extra: { sideA: 'A' } },
        },
      });
      expect(extraOf('c-world')).toEqual({ sideA: 'from another device' });
    });

    it('stay queued when the extras file can not be saved', async () => {
      await startWith();
      backend.failingPaths = [extrasUrl];

      await store.addCard('en', {
        ...makeCard('en', 'new'),
        extra: { sideA: 'A' },
      });
      await store.sync();

      expect(store.getTransformations('en')).toHaveLength(1);

      backend.failingPaths = [];
      await store.sync();

      expect(store.getTransformations('en')).toEqual([]);
      expect(serverSources('en')).toEqual(['hello', 'world', 'new']);
      expect(Object.keys(backend.extras.en.cards)).toHaveLength(1);
    });

    it('are kept when the extras file can not be loaded', async () => {
      await startWith({ cards: { 'c-hello': { extra: { sideA: 'A' } } } });
      backend.failingPaths = [extrasUrl];
      backend.decks.en = serializeDeck(
        makeDeck('en', ['hello', 'world', 'more'])
      );

      await store.refresh();

      expect(sources('en')).toEqual(['hello', 'world', 'more']);
      expect(extraOf('c-hello')).toEqual({ sideA: 'A' });

      await store.refreshLanguage('en');
      expect(extraOf('c-hello')).toEqual({ sideA: 'A' });
    });

    it('of cards removed elsewhere are pruned on removal', async () => {
      await startWith({
        cards: {
          'c-hello': { extra: { sideA: 'A' } },
          'c-world': { extra: { sideA: 'W' } },
          'c-orphan': { extra: { sideA: 'O' } },
        },
      });

      await store.removeCard('en', 'c-world');
      await store.sync();

      expect(backend.extras.en).toEqual({
        cards: { 'c-hello': { extra: { sideA: 'A' } } },
      });
    });

    it('of cards removed elsewhere are kept on other changes', async () => {
      await startWith({ cards: { 'c-orphan': { extra: { sideA: 'O' } } } });

      await store.updateCard('en', 'c-hello', { extra: { sideA: 'A' } });
      await store.sync();

      expect(backend.extras.en.cards['c-orphan']).toBeDefined();
    });

    it('are not saved when a card without an extra is removed', async () => {
      await startWith({ cards: { 'c-hello': { extra: { sideA: 'A' } } } });

      await store.removeCard('en', 'c-world');
      await store.sync();

      expect(serverSources('en')).toEqual(['hello']);
      expect(backend.requests).not.toContain(`PUT ${extrasUrl}`);
      expect(store.getTransformations('en')).toEqual([]);
    });

    it('are deleted with the language', async () => {
      await startWith({ cards: { 'c-hello': { extra: { sideA: 'A' } } } });

      await store.deleteLanguage('en');

      expect(backend.decks.en).toBeUndefined();
      expect(backend.extras.en).toBeUndefined();
    });

    it('come with an added language', async () => {
      backend.decks.en = serializeDeck(makeDeck('en', ['hello']));
      backend.extras.en = { cards: { 'c-hello': { extra: { sideA: 'A' } } } };
      await store.load();

      await store.addLanguage('en');

      expect(extraOf('c-hello')).toEqual({ sideA: 'A' });
    });
  });

  describe('anonymous users', () => {
    beforeEach(() => {
      identity = anonymous;
    });

    it('keep everything on the device and never reach the server', async () => {
      storeDecks('anonymous.languageDecks', { en: makeDeck('en', ['hello']) });

      await start();
      expect(store.getSnapshot()).toMatchObject({
        status: 'loaded',
        selectedLanguage: 'en',
      });

      await store.addLanguage('de');
      expect(store.getSnapshot().selectedLanguage).toBe('de');

      await store.addCard('de', makeCard('de', 'hallo'));
      await store.addTag('de', { title: 'travel' });
      expect(sources('de')).toEqual(['hallo']);

      await store.deleteLanguage('en');
      await store.sync();
      await store.refresh();

      expect(Object.keys(store.getSnapshot().decks)).toEqual(['de']);
      expect(Object.keys(stored('anonymous.languageDecks'))).toEqual(['de']);
      expect(stored('anonymous.languageDecks').de.deck.cards).toHaveLength(1);
      expect(store.getTransformations('de')).toEqual([]);
      expect(
        storage.items['anonymous.languageTransformations']
      ).toBeUndefined();
      expect(backend.requests).toEqual([]);
    });

    it('are loaded with no decks at all', async () => {
      await start();

      expect(store.getSnapshot()).toEqual({
        status: 'loaded',
        decks: {},
        selectedLanguage: '',
      });
      expect(backend.requests).toEqual([]);
    });
  });

  it('rolls a change back when the storage fails to save it', async () => {
    const errors: unknown[] = [];
    const failing = createMemoryStorage();
    store = createDecksStore({
      storage: {
        ...failing,
        setItem: async () => {
          throw new Error('Disk full');
        },
      },
      getIdentity: async () => identity,
      onStorageError: (error) => errors.push(error),
    });
    identity = anonymous;
    await start();

    const result = await store.addCard('en', makeCard('en', 'lost'));

    expect(result.success).toBe(false);
    expect(store.getSnapshot().decks).toEqual({});
    expect(errors).toHaveLength(1);
  });
});
