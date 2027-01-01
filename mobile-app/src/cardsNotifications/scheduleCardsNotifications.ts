import {
  AndroidImportance,
  cancelScheduledNotificationAsync,
  getAllScheduledNotificationsAsync,
  SchedulableTriggerInputTypes,
  scheduleNotificationAsync,
  setNotificationChannelAsync,
} from 'expo-notifications';
import i18n from 'i18next';
import { Platform } from 'react-native';
import { getStorageId } from '../getStorageId';
import { getNotificationsPermission } from '../pushNotifications';
import {
  cardsNotificationsProgressKey,
  loadAllCardsNotificationsSettings,
  pruneCardsNotificationsHistory,
  saveCardsNotificationsProgress,
  settleCardsNotificationsProgress,
  settleEveryCardsNotificationsProgress,
} from './cardsNotificationsStorage';
import {
  createCardsNotificationIdentifier,
  isCardsNotification,
} from './identifiers';
import {
  NotificationCard,
  planCardsNotifications,
} from './planCardsNotifications';

const channelId = 'cards';

// Runs go one after another, so that one doesn't cancel what another has just
// scheduled.
let queue: Promise<unknown> = Promise.resolve();
const enqueue = (run: () => Promise<void>): Promise<void> => {
  const result = queue.then(run);
  queue = result.catch(() => {});
  return result;
};

const cancelPending = async () => {
  const requests = await getAllScheduledNotificationsAsync();
  await Promise.all(
    requests
      .filter(({ identifier }) => isCardsNotification(identifier))
      .map(({ identifier }) => cancelScheduledNotificationAsync(identifier))
  );
};

// There is no `badge` in the content on purpose: cards must not produce badges.
const schedule = (index: number, time: number, title: string, body: string) =>
  scheduleNotificationAsync({
    identifier: createCardsNotificationIdentifier(index),
    content: { title, body, sound: true },
    trigger: {
      type: SchedulableTriggerInputTypes.DATE,
      date: time,
      channelId,
    },
  });

export const cancelCardsNotifications = (): Promise<void> =>
  enqueue(async () => {
    await cancelPending();
    await settleEveryCardsNotificationsProgress(Date.now());
  });

// Replaces the pending notifications with a new plan. `cards` is keyed by
// language.
export const scheduleCardsNotifications = (
  cards: Record<string, NotificationCard[]>
): Promise<void> =>
  enqueue(async () => {
    await cancelPending();

    const storageId = await getStorageId();
    if (!storageId.success) {
      return;
    }

    const now = Date.now();
    const progressKey = cardsNotificationsProgressKey(storageId.value);
    const history = pruneCardsNotificationsHistory(
      await settleCardsNotificationsProgress(progressKey, now),
      cards
    );

    if ((await getNotificationsPermission()) !== 'granted') {
      return;
    }

    const plan = planCardsNotifications({
      now,
      settings: await loadAllCardsNotificationsSettings(storageId.value),
      cards,
      history,
    });

    if (plan.cards.length === 0) {
      return;
    }

    if (Platform.OS === 'android') {
      // A channel of its own, because Android shows a dot on the app icon
      // unless the channel opts out of it.
      await setNotificationChannelAsync(channelId, {
        name: i18n.t('cardsNotifications.channelName'),
        importance: AndroidImportance.DEFAULT,
        showBadge: false,
      });
    }

    await saveCardsNotificationsProgress(progressKey, {
      history,
      planned: plan.cards,
    });

    await Promise.all([
      ...plan.cards.map(({ time, title, body }, index) =>
        schedule(index, time, title, body)
      ),
      ...(plan.lastNoticeTime === null
        ? []
        : [
            schedule(
              plan.cards.length,
              plan.lastNoticeTime,
              i18n.t('cardsNotifications.lastNoticeTitle'),
              i18n.t('cardsNotifications.lastNoticeBody')
            ),
          ]),
    ]);
  });
