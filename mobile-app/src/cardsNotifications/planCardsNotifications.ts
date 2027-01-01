import { CardItem } from '@vocably/model';

export type CardsNotificationsFrequency = 1 | 2 | 3 | 4;

export const cardsNotificationsFrequencies: CardsNotificationsFrequency[] = [
  1, 2, 3, 4,
];

export type CardsNotificationsSettings = {
  enabled: boolean;
  startHour: number;
  endHour: number;
  everyHours: CardsNotificationsFrequency;
};

export const defaultCardsNotificationsSettings: CardsNotificationsSettings = {
  enabled: false,
  startHour: 9,
  endHour: 18,
  everyHours: 2,
};

// Keyed by language.
export type CardsNotificationsSettingsCollection = Record<
  string,
  CardsNotificationsSettings
>;

export type NotificationCard = Pick<CardItem, 'id' | 'created'> & {
  data: Pick<CardItem['data'], 'source' | 'translation'>;
};

// Every card is shown once per round before any card is shown again.
type Shown = { time: number; round: number };

// Cards that have already been shown, keyed by language and card id.
export type CardsNotificationsHistory = Record<string, Record<string, Shown>>;

export type PlannedCard = {
  time: number;
  language: string;
  cardId: string;
  round: number;
};

export type PlannedCardNotification = PlannedCard & {
  title: string;
  body: string;
};

export type CardsNotificationsPlan = {
  cards: PlannedCardNotification[];
  // When to ask the user to open the app, as nothing is planned any further.
  lastNoticeTime: number | null;
};

// iOS keeps only the 64 soonest pending notifications of an app.
export const maximumPlannedCards = 60;

type Slot = { time: number; language: string };

type PlanOptions = {
  now: number;
  settings: CardsNotificationsSettingsCollection;
  // Keyed by language.
  cards: Record<string, NotificationCard[]>;
  history: CardsNotificationsHistory;
  // Returns a number from 0 (inclusive) to 1 (exclusive).
  random?: () => number;
};

const startOfDay = (time: number, addDays = 0): number => {
  const date = new Date(time);
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + addDays
  ).getTime();
};

const getDaySlots = (
  day: Date,
  { startHour, endHour, everyHours }: CardsNotificationsSettings
): number[] => {
  const times = new Set<number>();
  for (let hour = startHour; hour <= endHour; hour += everyHours) {
    // An hour skipped by the daylight saving change becomes the next one,
    // hence the set.
    times.add(
      new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour).getTime()
    );
  }
  return Array.from(times);
};

const getSlots = (
  now: number,
  settings: CardsNotificationsSettingsCollection,
  languages: string[],
  count: number
): Slot[] => {
  const slots: Slot[] = [];
  if (languages.length === 0) {
    return slots;
  }

  // Every language has at least one slot a day, so `count` days are enough
  // (plus today, which may be over).
  for (let i = 0; i <= count && slots.length < count; i++) {
    const day = new Date(startOfDay(now, i));
    const daySlots = languages
      .flatMap((language) =>
        getDaySlots(day, settings[language]).map((time) => ({ time, language }))
      )
      .filter(({ time }) => time > now)
      .sort((a, b) => a.time - b.time);
    slots.push(...daySlots);
  }

  return slots.slice(0, count);
};

const planLanguage = (
  language: string,
  times: number[],
  cards: NotificationCard[],
  shown: Record<string, Shown>,
  now: number,
  random: () => number
): PlannedCardNotification[] => {
  const pick = <T>(items: T[]): T => items[Math.floor(random() * items.length)];

  // New cards are shown on the day they were added or the day after.
  const reserved = new Map<number, NotificationCard>();
  const newCards = cards
    .filter(({ id, created }) => created >= startOfDay(now, -1) && !shown[id])
    .map((card) => ({
      card,
      deadline: startOfDay(card.created, 2),
      order: random(),
    }))
    .sort((a, b) => a.deadline - b.deadline || a.order - b.order);

  for (const { card, deadline } of newCards) {
    const freeTimes = times.filter(
      (time) => time < deadline && !reserved.has(time)
    );
    if (freeTimes.length > 0) {
      reserved.set(pick(freeTimes), card);
    }
  }

  const waiting = new Set(Array.from(reserved.values(), ({ id }) => id));
  const rounds = new Map(
    cards.map(({ id }) => [id, shown[id]?.round ?? 0] as const)
  );
  let round = Math.max(1, ...Array.from(rounds.values()));
  let previousId = cards
    .filter(({ id }) => shown[id])
    .sort((a, b) => shown[b.id].time - shown[a.id].time)[0]?.id;

  const pickCard = (): NotificationCard => {
    const notWaiting = cards.filter(({ id }) => !waiting.has(id));
    const available = notWaiting.length > 0 ? notWaiting : cards;
    let candidates = available.filter(({ id }) => rounds.get(id)! < round);

    if (candidates.length === 0) {
      round++;
      const others = available.filter(({ id }) => id !== previousId);
      candidates = others.length > 0 ? others : available;
    }

    return pick(candidates);
  };

  return times.map((time) => {
    const card = reserved.get(time) ?? pickCard();
    waiting.delete(card.id);
    rounds.set(card.id, round);
    previousId = card.id;

    return {
      time,
      language,
      cardId: card.id,
      round,
      title: card.data.source,
      body: card.data.translation,
    };
  });
};

export const planCardsNotifications = ({
  now,
  settings,
  cards,
  history,
  random = Math.random,
}: PlanOptions): CardsNotificationsPlan => {
  const languages = Object.keys(settings).filter(
    (language) => settings[language].enabled && cards[language]?.length > 0
  );

  const slots = getSlots(now, settings, languages, maximumPlannedCards + 1);
  const cardSlots = slots.slice(0, maximumPlannedCards);

  return {
    cards: languages
      .flatMap((language) =>
        planLanguage(
          language,
          cardSlots
            .filter((slot) => slot.language === language)
            .map(({ time }) => time),
          cards[language],
          history[language] ?? {},
          now,
          random
        )
      )
      .sort((a, b) => a.time - b.time),
    lastNoticeTime: slots[maximumPlannedCards]?.time ?? null,
  };
};
