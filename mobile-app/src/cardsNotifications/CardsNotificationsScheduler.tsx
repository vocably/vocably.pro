import { FC, useContext, useEffect, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { AppState } from 'react-native';
import { LanguagesContext } from '../languages/LanguagesContainer';
import { UserMetadataContext } from '../UserMetadataContainer';
import { subscribeToCardsNotificationsSettings } from './cardsNotificationsStorage';
import { NotificationCard } from './planCardsNotifications';
import { scheduleCardsNotifications } from './scheduleCardsNotifications';

const DEBOUNCE_MS = 1000;

// Keeps the pending cards notifications up to date with the user's cards and
// settings. Renders nothing.
export const CardsNotificationsScheduler: FC = () => {
  const { decks } = useContext(LanguagesContext);
  const { userStaticMetadata } = useContext(UserMetadataContext);
  const isAvailable = userStaticMetadata.cardsNotifications === true;
  const { i18n } = useTranslation();

  const cards = useMemo(
    () =>
      Object.fromEntries(
        // Without cards, the pending notifications are only cancelled.
        Object.entries(isAvailable ? decks : {}).map(([language, { deck }]) => [
          language,
          deck.cards.map(
            ({ id, created, data }): NotificationCard => ({
              id,
              created,
              data: { source: data.source, translation: data.translation },
            })
          ),
        ])
      ),
    [decks, isAvailable]
  );
  const cardsRef = useRef(cards);
  cardsRef.current = cards;

  // Studying changes the decks too, but not what the notifications show.
  const cardsKey = useMemo(() => JSON.stringify(cards), [cards]);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { request, flush, cancel } = useMemo(() => {
    const cancel = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
    const run = () => {
      cancel();
      scheduleCardsNotifications(cardsRef.current).catch((error) =>
        console.error('Unable to schedule cards notifications', error)
      );
    };
    return {
      cancel,
      request: () => {
        cancel();
        timerRef.current = setTimeout(run, DEBOUNCE_MS);
      },
      flush: () => {
        if (timerRef.current !== null) {
          run();
        }
      },
    };
  }, []);

  useEffect(() => {
    request();
  }, [cardsKey, i18n.language, request]);

  useEffect(() => {
    const unsubscribe = subscribeToCardsNotificationsSettings(request);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        request();
      } else {
        // The timer may not fire once the app is in the background.
        flush();
      }
    });

    return () => {
      unsubscribe();
      subscription.remove();
      cancel();
    };
  }, [request, flush, cancel]);

  return null;
};
