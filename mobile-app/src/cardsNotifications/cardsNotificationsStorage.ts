import * as asyncAppStorage from '../asyncAppStorage';
import { getStorageId } from '../getStorageId';
import {
  CardsNotificationsHistory,
  CardsNotificationsSettings,
  CardsNotificationsSettingsCollection,
  defaultCardsNotificationsSettings,
  PlannedCard,
} from './planCardsNotifications';

const settingsKey = (storageId: string) =>
  `${storageId}.cardsNotificationsSettings`;

const progressKeySuffix = '.cardsNotificationsProgress';

export const cardsNotificationsProgressKey = (storageId: string) =>
  `${storageId}${progressKeySuffix}`;

type Listener = () => void;
const listeners = new Set<Listener>();

// Calls the listener when the user changes the settings.
export const subscribeToCardsNotificationsSettings = (
  listener: Listener
): (() => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const loadJson = async <T>(key: string, defaultValue: T): Promise<T> => {
  const value = await asyncAppStorage.getItem(key);
  return value ? JSON.parse(value) : defaultValue;
};

export const loadAllCardsNotificationsSettings = (
  storageId: string
): Promise<CardsNotificationsSettingsCollection> =>
  loadJson(settingsKey(storageId), {});

export const loadCardsNotificationsSettings = async (
  language: string
): Promise<CardsNotificationsSettings> => {
  const storageId = await getStorageId();
  if (!storageId.success) {
    return defaultCardsNotificationsSettings;
  }

  const settings = await loadAllCardsNotificationsSettings(storageId.value);
  return { ...defaultCardsNotificationsSettings, ...settings[language] };
};

export const saveCardsNotificationsSettings = async (
  language: string,
  settings: CardsNotificationsSettings
): Promise<void> => {
  const storageId = await getStorageId();
  if (!storageId.success) {
    throw new Error(storageId.reason);
  }

  const allSettings = await loadAllCardsNotificationsSettings(storageId.value);
  await asyncAppStorage.setItem(
    settingsKey(storageId.value),
    JSON.stringify({ ...allSettings, [language]: settings })
  );
  listeners.forEach((listener) => listener());
};

type Progress = {
  history: CardsNotificationsHistory;
  planned: PlannedCard[];
};

// Moves the planned cards whose time has come to the history and forgets the
// rest of the plan. To be called when the pending notifications are cancelled.
export const settleCardsNotificationsProgress = async (
  storageKey: string,
  now: number
): Promise<CardsNotificationsHistory> => {
  const { history, planned } = await loadJson<Progress>(storageKey, {
    history: {},
    planned: [],
  });

  for (const { time, language, cardId, round } of planned) {
    if (time <= now) {
      history[language] = {
        ...history[language],
        [cardId]: { time, round },
      };
    }
  }

  await asyncAppStorage.setItem(
    storageKey,
    JSON.stringify({ history, planned: [] })
  );
  return history;
};

// The user who signed out is not known any more, so this goes through everyone
// who used the device.
export const settleEveryCardsNotificationsProgress = async (now: number) => {
  const keys = Object.keys(await asyncAppStorage.getAll()).filter((key) =>
    key.endsWith(progressKeySuffix)
  );
  for (const key of keys) {
    await settleCardsNotificationsProgress(key, now);
  }
};

export const saveCardsNotificationsProgress = (
  storageKey: string,
  { history, planned }: Progress
): Promise<void> =>
  asyncAppStorage.setItem(
    storageKey,
    JSON.stringify({
      history,
      // The notification texts are not needed to keep track of the cards.
      planned: planned.map(({ time, language, cardId, round }) => ({
        time,
        language,
        cardId,
        round,
      })),
    })
  );

// Forgets the cards that are not in the decks any more.
export const pruneCardsNotificationsHistory = (
  history: CardsNotificationsHistory,
  cards: Record<string, { id: string }[]>
): CardsNotificationsHistory =>
  Object.fromEntries(
    Object.entries(history)
      .filter(([language]) => cards[language])
      .map(([language, shown]) => {
        const ids = new Set(cards[language].map(({ id }) => id));
        return [
          language,
          Object.fromEntries(
            Object.entries(shown).filter(([cardId]) => ids.has(cardId))
          ),
        ];
      })
  );
