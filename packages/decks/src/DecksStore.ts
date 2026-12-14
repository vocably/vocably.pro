import {
  deleteLanguageDeck,
  listLanguages,
  loadLanguageDeck,
  saveLanguageDeck,
} from '@vocably/api';
import { makeCreate } from '@vocably/crud';
import {
  CardItem,
  DeckSettings,
  LanguageDeck,
  Result,
  SrsCard,
  Tag,
  TagItem,
} from '@vocably/model';
import { DecksIdentity, getStorageId } from './identity';
import {
  decksStorageKey,
  selectedLanguageStorageKey,
  transformationsStorageKey,
} from './keys';
import { createLock } from './lock';
import { DecksStorage } from './storage';
import {
  applyTransformations,
  LanguageDeckTransformation,
} from './transformations';
import {
  createDefaultLanguageContainerDeck,
  createDefaultLanguageDeck,
  DecksCollection,
  DecksSnapshot,
  LanguageContainerDeck,
  TransformationsCollection,
} from './types';

export type DecksStoreOptions = {
  storage: DecksStorage;
  // Read before every operation, so a sign-in or sign-out is picked up
  // without recreating the store.
  getIdentity: () => Promise<DecksIdentity>;
  // Called when the storage fails to save a change. The change is rolled
  // back in memory.
  onStorageError?: (error: unknown) => void;
};

export type DecksStore = {
  // `subscribe` and `getSnapshot` fit React's `useSyncExternalStore`. The
  // snapshot is a new object after every change and the same one otherwise.
  subscribe: (listener: () => void) => () => void;
  getSnapshot: () => DecksSnapshot;

  // Reads the decks, the transformation queue and the selected language from
  // the storage. The status becomes `loaded` right away when there are decks
  // on the device; otherwise it waits for `refresh`.
  load: () => Promise<void>;
  // Re-reads the decks and the queue from the storage, e.g. after another
  // process (the iOS translation extension) has changed them.
  reload: () => Promise<void>;
  // Pushes the queued transformations, then replaces the local decks with the
  // server ones, keeping the decks with changes the server doesn't have yet.
  // Anonymous users never reach the server.
  refresh: () => Promise<void>;
  // Applies the queued transformations to the server decks. Signed-in users
  // only. Calls made while a sync is running are folded into one more pass.
  sync: () => Promise<void>;
  // `refresh` for one language: pushes the queued transformations, then
  // replaces the local deck of the language with the server one, unless it
  // has changes the server doesn't have yet. A language the user has no cards
  // or tags in is not added. Resolves with the local deck. Anonymous users
  // never reach the server.
  refreshLanguage: (language: string) => Promise<Result<LanguageDeck>>;

  addLanguage: (language: string) => Promise<Result<unknown>>;
  deleteLanguage: (language: string) => Promise<Result<unknown>>;
  selectLanguage: (language: string) => Promise<Result<unknown>>;
  // Replaces a deck container as is, without a transformation. Meant for the
  // local view state (`selectedTags`, `noTags`).
  storeDeck: (container: LanguageContainerDeck) => Promise<Result<unknown>>;

  addCard: (language: string, card: SrsCard) => Promise<Result<CardItem>>;
  // Adds many cards with a single storage write, e.g. for an import.
  addCards: (language: string, cards: SrsCard[]) => Promise<Result<CardItem[]>>;
  // Puts a removed card back with its original id.
  restoreCard: (language: string, card: CardItem) => Promise<Result<CardItem>>;
  updateCard: (
    language: string,
    id: string,
    data: Partial<SrsCard>
  ) => Promise<Result<CardItem>>;
  removeCard: (language: string, id: string) => Promise<Result<unknown>>;
  addTag: (language: string, tag: Tag) => Promise<Result<TagItem>>;
  updateTag: (
    language: string,
    id: string,
    data: Partial<Tag>
  ) => Promise<Result<TagItem>>;
  removeTag: (language: string, id: string) => Promise<Result<unknown>>;
  updateSettings: (
    language: string,
    settings: DeckSettings
  ) => Promise<Result<unknown>>;

  // The transformations of a language that haven't reached the server yet.
  getTransformations: (language: string) => LanguageDeckTransformation[];
};

const ok = <T>(value: T): Result<T> => ({ success: true, value });

const fail = (reason: string, extra?: unknown): Result<never> => ({
  success: false,
  reason,
  ...(extra === undefined ? {} : { extra }),
});

const isEmpty = (object: object) => Object.keys(object).length === 0;

const isSameTransformation = (
  a: LanguageDeckTransformation | undefined,
  b: LanguageDeckTransformation
) => a === b || JSON.stringify(a) === JSON.stringify(b);

export const createDecksStore = ({
  storage,
  getIdentity,
  onStorageError,
}: DecksStoreOptions): DecksStore => {
  let snapshot: DecksSnapshot = {
    status: 'loading',
    decks: {},
    selectedLanguage: '',
  };
  let queue: TransformationsCollection = {};
  // The storage id the in-memory state belongs to; `undefined` before the
  // first read.
  let loadedFor: string | null | undefined = undefined;
  // Counts the local changes of every language, so a refresh can tell that a
  // deck changed while the server decks were being loaded.
  const localChanges: Record<string, number> = {};
  const listeners = new Set<() => void>();
  // Every read-modify-write of the state runs through it. Network requests
  // run outside, so local changes never wait for the server.
  const exclusive = createLock();

  const setSnapshot = (patch: Partial<DecksSnapshot>) => {
    snapshot = { ...snapshot, ...patch };
    listeners.forEach((listener) => listener());
  };

  const readJson = async <T>(key: string, fallback: T): Promise<T> => {
    const value = await storage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  };

  // The functions below that touch the state must run inside `exclusive`.

  const readFromStorage = async (identity: DecksIdentity) => {
    const storageId = getStorageId(identity);
    const [decks, storedQueue, selectedLanguage] = await Promise.all([
      storageId
        ? readJson<DecksCollection>(decksStorageKey(storageId), {})
        : {},
      identity.type === 'user'
        ? readJson<TransformationsCollection>(
            transformationsStorageKey(identity.id),
            {}
          )
        : {},
      storage.getItem(selectedLanguageStorageKey).then((value) => value ?? ''),
    ]);

    queue = storedQueue;
    loadedFor = storageId;
    setSnapshot({ decks, selectedLanguage });
  };

  // Makes sure the in-memory state belongs to whoever is signed in now.
  const currentIdentity = async (): Promise<DecksIdentity> => {
    const identity = await getIdentity();
    if (getStorageId(identity) !== loadedFor) {
      await readFromStorage(identity);
    }
    return identity;
  };

  const commitDecks = async (
    identity: DecksIdentity,
    decks: DecksCollection
  ): Promise<Result<null>> => {
    const previous = snapshot.decks;
    setSnapshot({ decks });

    const storageId = getStorageId(identity);
    if (!storageId) {
      return ok(null);
    }

    try {
      await storage.setItem(decksStorageKey(storageId), JSON.stringify(decks));
      return ok(null);
    } catch (error) {
      setSnapshot({ decks: previous });
      onStorageError?.(error);
      return fail('Unable to save the decks to the storage.', error);
    }
  };

  const persistQueue = async (identity: DecksIdentity) => {
    if (identity.type !== 'user') {
      return;
    }

    try {
      await storage.setItem(
        transformationsStorageKey(identity.id),
        JSON.stringify(queue)
      );
    } catch (error) {
      // The queue stays in memory and is saved with the next change.
      onStorageError?.(error);
    }
  };

  const commitSelectedLanguage = async (
    language: string
  ): Promise<Result<null>> => {
    const previous = snapshot.selectedLanguage;
    setSnapshot({ selectedLanguage: language });

    try {
      await storage.setItem(selectedLanguageStorageKey, language);
      return ok(null);
    } catch (error) {
      setSnapshot({ selectedLanguage: previous });
      onStorageError?.(error);
      return fail('Unable to save the selected language.', error);
    }
  };

  // Selects the first language when the selected one is gone.
  const fixSelection = async () => {
    if (snapshot.status !== 'loaded') {
      return;
    }

    const languages = Object.keys(snapshot.decks);
    const { selectedLanguage } = snapshot;

    if (selectedLanguage !== '' && languages.includes(selectedLanguage)) {
      return;
    }

    const next = languages[0] ?? '';
    if (next !== selectedLanguage) {
      await commitSelectedLanguage(next);
    }
  };

  const load = () =>
    exclusive(async () => {
      try {
        await readFromStorage(await getIdentity());
      } catch {
        setSnapshot({ status: 'error' });
        return;
      }

      if (!isEmpty(snapshot.decks)) {
        setSnapshot({ status: 'loaded' });
        await fixSelection();
      }
    });

  const reload = () =>
    exclusive(async () => {
      await readFromStorage(await getIdentity());
      await fixSelection();
    });

  const syncOnce = async () => {
    const identity = await getIdentity();
    if (identity.type !== 'user' || loadedFor !== identity.id) {
      return;
    }

    for (const language of Object.keys(snapshot.decks)) {
      const pending = [...(queue[language] ?? [])];
      if (pending.length === 0) {
        continue;
      }

      const loadResult = await loadLanguageDeck(language);
      if (!loadResult.success) {
        continue;
      }

      const savedDeck = applyTransformations(loadResult.value, pending);
      const saveResult = await saveLanguageDeck(savedDeck);
      if (!saveResult.success) {
        continue;
      }

      await exclusive(async () => {
        if (loadedFor !== identity.id) {
          return;
        }

        // Transformations queued while the deck was being saved stay. When
        // the queue no longer starts with the synced ones (another process
        // replaced it), it is left alone: the transformations are safe to
        // apply again.
        const current = queue[language] ?? [];
        const startsWithPending = pending.every((transformation, index) =>
          isSameTransformation(current[index], transformation)
        );
        if (!startsWithPending) {
          return;
        }

        const rest = current.slice(pending.length);
        queue = { ...queue, [language]: rest };
        await persistQueue(identity);

        // The saved deck also holds the changes made elsewhere (another
        // device, the web app). It becomes the local deck, with the
        // transformations queued during the save applied on top.
        const container = snapshot.decks[language];
        if (container) {
          await commitDecks(identity, {
            ...snapshot.decks,
            [language]: {
              ...container,
              status: 'loaded',
              deck: applyTransformations(savedDeck, rest),
            },
          });
        }
      });
    }
  };

  let syncing: Promise<void> | null = null;
  let syncRequested = false;

  const sync = (): Promise<void> => {
    if (syncing) {
      syncRequested = true;
      return syncing;
    }

    syncing = (async () => {
      try {
        do {
          syncRequested = false;
          await syncOnce();
        } while (syncRequested);
      } finally {
        syncing = null;
      }
    })();

    return syncing;
  };

  const doRefresh = async () => {
    try {
      await reload();
    } catch {
      if (isEmpty(snapshot.decks)) {
        setSnapshot({ status: 'error' });
      }
      return;
    }

    const identity = await getIdentity();

    if (identity.type !== 'user') {
      await exclusive(async () => {
        setSnapshot({ status: 'loaded' });
        await fixSelection();
      });
      return;
    }

    await sync();

    const changesBefore = { ...localChanges };

    const listResult = await listLanguages();
    if (!listResult.success) {
      if (isEmpty(snapshot.decks)) {
        setSnapshot({ status: 'error' });
      }
      return;
    }

    const serverDecks = await Promise.all(
      listResult.value.map(async (language) => ({
        language,
        result: await loadLanguageDeck(language),
      }))
    );

    await exclusive(async () => {
      if (loadedFor !== identity.id) {
        return;
      }

      const local = snapshot.decks;
      const decks: DecksCollection = {};

      for (const { language, result } of serverDecks) {
        const container = local[language];
        decks[language] = {
          status: 'loaded',
          deck: result.success
            ? result.value
            : (container?.deck ?? createDefaultLanguageDeck(language)),
          selectedTags: container?.selectedTags ?? [],
          noTags: container?.noTags ?? false,
        };
      }

      // The server doesn't have these changes yet: the local deck wins.
      for (const [language, container] of Object.entries(local)) {
        const hasQueue = (queue[language] ?? []).length > 0;
        const changedMeanwhile =
          localChanges[language] !== changesBefore[language];
        if (hasQueue || changedMeanwhile) {
          decks[language] = container;
        }
      }

      await commitDecks(identity, decks);
      setSnapshot({ status: 'loaded' });
      await fixSelection();
    });
  };

  let refreshing: Promise<void> | null = null;

  const refresh = (): Promise<void> => {
    if (!refreshing) {
      refreshing = doRefresh().finally(() => {
        refreshing = null;
      });
    }
    return refreshing;
  };

  const localDeck = (language: string): LanguageDeck =>
    snapshot.decks[language]?.deck ?? createDefaultLanguageDeck(language);

  const refreshLanguage = async (
    language: string
  ): Promise<Result<LanguageDeck>> => {
    const identity = await exclusive(currentIdentity);

    if (identity.type !== 'user') {
      return ok(localDeck(language));
    }

    await sync();

    const changesBefore = localChanges[language];

    const loadResult = await loadLanguageDeck(language);
    if (!loadResult.success) {
      return loadResult;
    }
    const serverDeck = loadResult.value;

    return exclusive(async () => {
      if (loadedFor !== identity.id) {
        return ok(localDeck(language));
      }

      const container = snapshot.decks[language];
      const hasQueue = (queue[language] ?? []).length > 0;
      const changedMeanwhile = localChanges[language] !== changesBefore;

      // The server doesn't have these changes yet: the local deck wins.
      if (container && (hasQueue || changedMeanwhile)) {
        return ok(container.deck);
      }

      const isUnknown =
        !container &&
        serverDeck.cards.length === 0 &&
        serverDeck.tags.length === 0;
      if (isUnknown) {
        return ok(serverDeck);
      }

      const commitResult = await commitDecks(identity, {
        ...snapshot.decks,
        [language]: {
          status: 'loaded',
          deck: serverDeck,
          selectedTags: container?.selectedTags ?? [],
          noTags: container?.noTags ?? false,
        },
      });
      if (!commitResult.success) {
        return commitResult;
      }

      return ok(serverDeck);
    });
  };

  // Applies transformations to the local deck and, for signed-in users,
  // queues them for the server.
  const transform = async (
    language: string,
    createTransformations: (
      deck: LanguageDeck
    ) => Result<LanguageDeckTransformation[]>
  ): Promise<Result<LanguageDeck>> => {
    const result = await exclusive(async () => {
      const identity = await currentIdentity();
      const container =
        snapshot.decks[language] ??
        createDefaultLanguageContainerDeck(language);

      const transformationsResult = createTransformations(container.deck);
      if (!transformationsResult.success) {
        return transformationsResult;
      }
      const transformations = transformationsResult.value;

      // `applyTransformation` changes the arrays it gets.
      const deck = applyTransformations(
        {
          ...container.deck,
          cards: [...container.deck.cards],
          tags: [...container.deck.tags],
        },
        transformations
      );

      const commitResult = await commitDecks(identity, {
        ...snapshot.decks,
        [language]: { ...container, deck },
      });
      if (!commitResult.success) {
        return commitResult;
      }

      localChanges[language] = (localChanges[language] ?? 0) + 1;

      if (identity.type === 'user') {
        queue = {
          ...queue,
          [language]: [...(queue[language] ?? []), ...transformations],
        };
        await persistQueue(identity);
      }

      return ok({ identity, deck });
    });

    if (!result.success) {
      return result;
    }

    if (result.value.identity.type === 'user') {
      sync().catch(() => undefined);
    }

    return ok(result.value.deck);
  };

  const selectLanguage = (language: string) =>
    exclusive(() => commitSelectedLanguage(language));

  const addLanguage = async (language: string): Promise<Result<unknown>> => {
    const identity = await exclusive(currentIdentity);

    if (snapshot.decks[language]) {
      await selectLanguage(language);
      return fail('Unable to add new language because it is already added.');
    }

    let deck = createDefaultLanguageDeck(language);

    if (identity.type === 'user') {
      const loadResult = await loadLanguageDeck(language);
      if (!loadResult.success) {
        return loadResult;
      }

      const saveResult = await saveLanguageDeck(loadResult.value);
      if (!saveResult.success) {
        return saveResult;
      }

      deck = loadResult.value;
    }

    const commitResult = await exclusive(() =>
      commitDecks(identity, {
        ...snapshot.decks,
        [language]: { status: 'loaded', deck, selectedTags: [], noTags: false },
      })
    );
    if (!commitResult.success) {
      return commitResult;
    }

    return selectLanguage(language);
  };

  const deleteLanguage = async (language: string): Promise<Result<unknown>> => {
    const identity = await exclusive(currentIdentity);

    if (identity.type === 'user') {
      const deleteResult = await deleteLanguageDeck(language);
      if (!deleteResult.success) {
        return deleteResult;
      }
    }

    return exclusive(async () => {
      const { [language]: _deck, ...decks } = snapshot.decks;
      const commitResult = await commitDecks(identity, decks);
      if (!commitResult.success) {
        return commitResult;
      }

      if (queue[language]) {
        const { [language]: _queue, ...rest } = queue;
        queue = rest;
        await persistQueue(identity);
      }

      await fixSelection();
      return ok(null);
    });
  };

  const storeDeck = (container: LanguageContainerDeck) =>
    exclusive(async () =>
      commitDecks(await currentIdentity(), {
        ...snapshot.decks,
        [container.deck.language]: container,
      })
    );

  const addCard = async (
    language: string,
    card: SrsCard
  ): Promise<Result<CardItem>> => {
    let cardItem: CardItem | undefined;
    const result = await transform(language, (deck) => {
      cardItem = makeCreate([...deck.cards])(card);
      return ok([{ type: 'addCard', card: cardItem }]);
    });

    return result.success ? ok(cardItem!) : result;
  };

  const addCards = async (
    language: string,
    cards: SrsCard[]
  ): Promise<Result<CardItem[]>> => {
    let cardItems: CardItem[] = [];
    const result = await transform(language, (deck) => {
      const create = makeCreate([...deck.cards]);
      cardItems = cards.map((card) => create(card));
      return ok(
        cardItems.map(
          (card): LanguageDeckTransformation => ({
            type: 'addCard',
            card,
          })
        )
      );
    });

    return result.success ? ok(cardItems) : result;
  };

  const restoreCard = async (
    language: string,
    card: CardItem
  ): Promise<Result<CardItem>> => {
    const result = await transform(language, () =>
      ok([{ type: 'addCard', card }])
    );

    return result.success
      ? ok(result.value.cards.find((item) => item.id === card.id)!)
      : result;
  };

  const updateCard = async (
    language: string,
    id: string,
    data: Partial<SrsCard>
  ): Promise<Result<CardItem>> => {
    const result = await transform(language, (deck) =>
      deck.cards.some((card) => card.id === id)
        ? ok([{ type: 'updateCard', id, data }])
        : fail(`Unable to find card with id ${id}`)
    );

    return result.success
      ? ok(result.value.cards.find((card) => card.id === id)!)
      : result;
  };

  const removeCard = (language: string, id: string) =>
    transform(language, () => ok([{ type: 'removeCard', id }]));

  const addTag = async (
    language: string,
    tag: Tag
  ): Promise<Result<TagItem>> => {
    let tagItem: TagItem | undefined;
    const result = await transform(language, (deck) => {
      tagItem = makeCreate([...deck.tags])(tag);
      return ok([{ type: 'addTag', tag: tagItem }]);
    });

    return result.success ? ok(tagItem!) : result;
  };

  const updateTag = async (
    language: string,
    id: string,
    data: Partial<Tag>
  ): Promise<Result<TagItem>> => {
    const result = await transform(language, (deck) =>
      deck.tags.some((tag) => tag.id === id)
        ? ok([{ type: 'updateTag', id, data }])
        : fail(`Unable to find tag with id ${id}`)
    );

    return result.success
      ? ok(result.value.tags.find((tag) => tag.id === id)!)
      : result;
  };

  const removeTag = (language: string, id: string) =>
    transform(language, () => ok([{ type: 'removeTag', id }]));

  const updateSettings = (language: string, settings: DeckSettings) =>
    transform(language, () => ok([{ type: 'updateSettings', data: settings }]));

  return {
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    getSnapshot: () => snapshot,
    load,
    reload,
    refresh,
    sync,
    refreshLanguage,
    addLanguage,
    deleteLanguage,
    selectLanguage,
    storeDeck,
    addCard,
    addCards,
    restoreCard,
    updateCard,
    removeCard,
    addTag,
    updateTag,
    removeTag,
    updateSettings,
    getTransformations: (language) => [...(queue[language] ?? [])],
  };
};
