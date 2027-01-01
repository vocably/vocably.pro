import {
  CardsNotificationsSettings,
  defaultCardsNotificationsSettings,
  maximumPlannedCards,
  NotificationCard,
  planCardsNotifications,
} from './planCardsNotifications';

const now = new Date(2027, 2, 10, 12, 30).getTime();
const longAgo = new Date(2026, 0, 1).getTime();
const day = (date: number, hour = 0) => new Date(2027, 2, date, hour).getTime();

const settings = (
  changes: Partial<CardsNotificationsSettings> = {}
): CardsNotificationsSettings => ({
  ...defaultCardsNotificationsSettings,
  enabled: true,
  ...changes,
});

const card = (id: string, created = longAgo): NotificationCard => ({
  id,
  created,
  data: { source: `source ${id}`, translation: `translation ${id}` },
});

const deck = (count: number, prefix = 'old') =>
  Array.from({ length: count }, (_, i) => card(`${prefix}-${i}`));

const plan = (
  cards: NotificationCard[],
  changes: Partial<CardsNotificationsSettings> = {},
  history = {}
) =>
  planCardsNotifications({
    now,
    settings: { nl: settings(changes) },
    cards: { nl: cards },
    history: { nl: history },
  });

const hoursOn = (date: number, times: number[]) =>
  times
    .map((time) => new Date(time))
    .filter((time) => time.getDate() === date && time.getMonth() === 2)
    .map((time) => time.getHours());

describe('planCardsNotifications', () => {
  it('follows the range and the frequency, and skips the past', () => {
    const times = plan(deck(5)).cards.map(({ time }) => time);
    expect(hoursOn(10, times)).toEqual([13, 15, 17]);
    expect(hoursOn(11, times)).toEqual([9, 11, 13, 15, 17]);
  });

  it('includes the end of the range', () => {
    const times = plan(deck(5), { everyHours: 3 }).cards.map((c) => c.time);
    expect(hoursOn(11, times)).toEqual([9, 12, 15, 18]);
  });

  it('shows the source and the translation', () => {
    expect(plan([card('a')]).cards[0]).toMatchObject({
      language: 'nl',
      cardId: 'a',
      title: 'source a',
      body: 'translation a',
    });
  });

  it('plans one notification a day when the range is a single hour', () => {
    const { cards, lastNoticeTime } = plan(deck(5), {
      startHour: 9,
      endHour: 9,
    });
    expect(cards).toHaveLength(maximumPlannedCards);
    expect(new Set(cards.map((c) => new Date(c.time).getHours()))).toEqual(
      new Set([9])
    );
    expect(lastNoticeTime).not.toBeNull();
  });

  it('keeps the local hours through daylight saving changes', () => {
    const { cards } = plan(deck(5), { startHour: 9, endHour: 9 });
    // 60 days from March 10 cover the change in Europe (March 28).
    expect(new Date(cards[59].time).toDateString()).toBe(
      new Date(2027, 2, 11 + 59).toDateString()
    );
  });

  it('shares the limit between languages and ends with a notice', () => {
    const { cards, lastNoticeTime } = planCardsNotifications({
      now,
      settings: {
        nl: settings({ everyHours: 1 }),
        de: settings(),
        fr: settings({ enabled: false }),
        es: settings(),
      },
      cards: { nl: deck(5, 'nl'), de: deck(5, 'de'), fr: deck(5), es: [] },
      history: {},
    });
    expect(cards).toHaveLength(maximumPlannedCards);
    expect(new Set(cards.map((c) => c.language))).toEqual(
      new Set(['nl', 'de'])
    );
    expect(cards.every((c) => c.cardId.startsWith(c.language))).toBe(true);
    expect(lastNoticeTime).toBeGreaterThanOrEqual(cards[59].time);
    // Nothing was skipped: both languages are cut at the same moment.
    const lastOf = (language: string) =>
      Math.max(
        ...cards.filter((c) => c.language === language).map((c) => c.time)
      );
    expect(Math.abs(lastOf('nl') - lastOf('de'))).toBeLessThan(24 * 3600_000);
  });

  it('plans nothing without cards or enabled languages', () => {
    const nothing = { cards: [], lastNoticeTime: null };
    expect(plan([])).toEqual(nothing);
    expect(plan(deck(3), { enabled: false })).toEqual(nothing);
  });

  it('shows every card before repeating any, also after replanning', () => {
    const ids = plan(deck(20)).cards.map((c) => c.cardId);
    expect(new Set(ids.slice(0, 20)).size).toBe(20);
    expect(new Set(ids.slice(20, 40)).size).toBe(20);
    ids.slice(1).forEach((id, i) => expect(id).not.toBe(ids[i]));

    const shown = { time: day(9, 9), round: 1 };
    const next = plan(deck(20), {}, { 'old-0': shown, 'old-1': shown });
    const nextIds = next.cards.slice(0, 18).map((c) => c.cardId);
    expect(new Set(nextIds).size).toBe(18);
    expect(nextIds).not.toContain('old-0');
    expect(nextIds).not.toContain('old-1');
  });

  it('orders the cards randomly', () => {
    const order = () =>
      plan(deck(50))
        .cards.map((c) => c.cardId)
        .join();
    expect(order()).not.toBe(order());
  });

  it('shows new cards on the day of adding or the next day', () => {
    for (let i = 0; i < 50; i++) {
      const { cards } = plan([
        ...deck(200),
        card('today-1', day(10, 11)),
        card('today-2', day(10, 12)),
        card('yesterday', day(9, 20)),
      ]);
      const timeOf = (id: string) => cards.find((c) => c.cardId === id)!.time;
      expect(timeOf('today-1')).toBeLessThan(day(12));
      expect(timeOf('today-2')).toBeLessThan(day(12));
      expect(timeOf('yesterday')).toBeLessThan(day(11));
    }
  });

  it('does not hurry a new card that has already been shown', () => {
    const { cards } = plan(
      [...deck(100), card('new', day(10, 8))],
      {},
      { new: { time: day(10, 9), round: 1 } }
    );
    expect(cards.map((c) => c.cardId)).not.toContain('new');
  });

  it('fills both days when there are more new cards than slots', () => {
    const added = Array.from({ length: 30 }, (_, i) =>
      card(`new-${i}`, day(10, 11))
    );
    const ids = plan([...deck(100), ...added])
      .cards.filter((c) => c.time < day(12))
      .map((c) => c.cardId);
    expect(ids).toHaveLength(8);
    expect(ids.every((id) => id.startsWith('new-'))).toBe(true);
  });

  it('works with a single new card', () => {
    const { cards } = plan([card('only', day(10, 11))]);
    expect(cards).toHaveLength(maximumPlannedCards);
  });
});
