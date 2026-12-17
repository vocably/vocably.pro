import {
  createDecksStore,
  DecksCollection,
  decksStorageKey,
  DecksIdentity,
  LanguageContainerDeck,
  selectedLanguageStorageKey,
  TransformationsCollection,
  transformationsStorageKey,
} from '@vocably/decks';
import {
  CardItem,
  CardItemData,
  DeckSettings,
  Result,
  SrsCard,
  Tag,
  TagItem,
} from '@vocably/model';
import i18n from 'i18next';
import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, AppState } from 'react-native';
import * as asyncAppStorage from '../asyncAppStorage';
import { loadAuthStatusFromStorage } from '../auth/authStatusStorage';
import type { Sentry } from '../BetterSentry';
import { Error } from '../Error';
import { getStorageId } from '../getStorageId';
import { Loader } from '../loaders/Loader';

export { createDefaultLanguageContainerDeck } from '@vocably/decks';
export type { DecksCollection, LanguageContainerDeck };

// Loaded on demand: `@sentry/react-native` starts a timer when it is imported,
// which keeps Jest from exiting.
const captureException: typeof Sentry.captureException = (...args) =>
  (
    require('../BetterSentry') as typeof import('../BetterSentry')
  ).Sentry.captureException(...args);

export const saveSelectedLanguageToStorage = (language: string) =>
  asyncAppStorage.setItem(selectedLanguageStorageKey, language);

export const saveDecksToStorage = async (decks: DecksCollection) => {
  const storageIdResult = await getStorageId();
  if (!storageIdResult.success) {
    return;
  }

  await asyncAppStorage.setItem(
    decksStorageKey(storageIdResult.value),
    JSON.stringify(decks)
  );
};

export const loadTransformationsFromStorage =
  async (): Promise<TransformationsCollection> => {
    const storageIdResult = await getStorageId();
    if (!storageIdResult.success) {
      return {};
    }

    const collection = await asyncAppStorage.getItem(
      transformationsStorageKey(storageIdResult.value)
    );

    return collection ? JSON.parse(collection) : {};
  };

const getDecksIdentity = async (): Promise<DecksIdentity> => {
  const authStatus = await loadAuthStatusFromStorage();

  if (authStatus.status === 'logged-in') {
    return { type: 'user', id: authStatus.sub };
  }

  if (authStatus.status === 'anonymous-logged-in') {
    return { type: 'anonymous' };
  }

  return { type: 'none' };
};

const onStorageError = (error: unknown) => {
  Alert.alert(i18n.t('common.error'), i18n.t('common.operationFailed'));
  console.error('Unable to save the decks', error);
  captureException(error);
};

type Languages = {
  status: 'loading' | 'loaded' | 'error';
  languages: string[];
  decks: DecksCollection;
  storeDeck: (deck: LanguageContainerDeck) => Promise<Result<unknown>>;
  deleteLanguage: (language: string) => Promise<Result<unknown>>;
  selectedLanguage: string;
  selectLanguage: (language: string) => Promise<Result<unknown>>;
  syncDecks: () => Promise<unknown>;
  refreshLanguages: () => Promise<void>;
  addNewLanguage: (language: string) => Promise<Result<unknown>>;
  addCard: (language: string, data: CardItemData) => Promise<Result<CardItem>>;
  updateCard: (
    language: string,
    id: string,
    data: Partial<SrsCard>
  ) => Promise<Result<CardItem>>;
  removeCard: (language: string, id: string) => Promise<Result<unknown>>;
  addTag: (language: string, data: Tag) => Promise<Result<TagItem>>;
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
};

const notDefined = async (): Promise<Result<never>> => ({
  success: false,
  reason: 'LanguagesContext is not provided',
});

export const LanguagesContext = createContext<Languages>({
  status: 'loading',
  languages: [],
  decks: {},
  storeDeck: notDefined,
  deleteLanguage: notDefined,
  selectedLanguage: '',
  selectLanguage: notDefined,
  syncDecks: () => Promise.resolve(),
  refreshLanguages: () => Promise.resolve(),
  addNewLanguage: notDefined,
  addCard: notDefined,
  updateCard: notDefined,
  removeCard: notDefined,
  addTag: notDefined,
  updateTag: notDefined,
  removeTag: notDefined,
  updateSettings: notDefined,
});

type Props = {
  children: ReactNode;
  refreshLanguagesOnActive?: boolean;
};

export const LanguagesContainer: FC<Props> = ({
  children,
  refreshLanguagesOnActive = false,
}) => {
  const { t } = useTranslation();
  const [store] = useState(() =>
    createDecksStore({
      storage: asyncAppStorage,
      getIdentity: getDecksIdentity,
      onStorageError,
    })
  );
  const { status, decks, selectedLanguage } = useSyncExternalStore(
    store.subscribe,
    store.getSnapshot
  );

  useEffect(() => {
    store
      .load()
      .then(() => store.refresh())
      .catch((error) => {
        console.error('Loading languages failed', error);
        captureException(error);
      });
  }, [store]);

  // The iOS translation extension changes the decks and queues
  // transformations in the shared storage while the app is in the background.
  const onActive = async () => {
    await store.reload();
    await store.sync();
  };
  const onActiveRef = useRef(onActive);
  onActiveRef.current = onActive;

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active' && refreshLanguagesOnActive) {
        onActiveRef.current().catch(() => {
          console.error('Refreshing on active failed');
        });
      }
    });

    return () => {
      subscription.remove();
    };
  }, [refreshLanguagesOnActive]);

  const value: Languages = {
    status,
    languages: Object.keys(decks),
    decks,
    storeDeck: store.storeDeck,
    deleteLanguage: store.deleteLanguage,
    selectedLanguage,
    selectLanguage: store.selectLanguage,
    syncDecks: store.sync,
    refreshLanguages: store.refresh,
    addNewLanguage: store.addLanguage,
    addCard: store.addCard,
    updateCard: store.updateCard,
    removeCard: store.removeCard,
    addTag: store.addTag,
    updateTag: store.updateTag,
    removeTag: store.removeTag,
    updateSettings: store.updateSettings,
  };

  return (
    <LanguagesContext.Provider value={value}>
      {status === 'loading' && <Loader>{t('languages.loading')}</Loader>}
      {status === 'error' && (
        <Error onRetry={store.refresh}>
          Oops! We're unable to load your languages and cards right now.
        </Error>
      )}
      {status === 'loaded' && children}
    </LanguagesContext.Provider>
  );
};
