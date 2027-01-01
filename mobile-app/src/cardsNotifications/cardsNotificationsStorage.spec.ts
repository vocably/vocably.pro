import * as asyncAppStorage from '../asyncAppStorage';
import { saveAuthStatusToStorage } from '../auth/authStatusStorage';
import {
  cardsNotificationsProgressKey,
  loadCardsNotificationsSettings,
  pruneCardsNotificationsHistory,
  saveCardsNotificationsProgress,
  saveCardsNotificationsSettings,
  settleCardsNotificationsProgress,
  settleEveryCardsNotificationsProgress,
  subscribeToCardsNotificationsSettings,
} from './cardsNotificationsStorage';
import { defaultCardsNotificationsSettings } from './planCardsNotifications';

const logIn = (sub: string) =>
  saveAuthStatusToStorage({
    status: 'logged-in',
    sub,
    email: 'user@example.com',
    isPaidGroup: false,
  });

beforeEach(async () => {
  await asyncAppStorage.clearAll();
  await logIn('user-1');
});

const enabled = { ...defaultCardsNotificationsSettings, enabled: true };

describe('cards notifications settings', () => {
  it('are kept per language and per user', async () => {
    await saveCardsNotificationsSettings('nl', enabled);
    await saveCardsNotificationsSettings('de', { ...enabled, everyHours: 4 });

    expect(await loadCardsNotificationsSettings('nl')).toEqual(enabled);
    expect((await loadCardsNotificationsSettings('de')).everyHours).toBe(4);
    expect((await loadCardsNotificationsSettings('fr')).enabled).toBe(false);

    await logIn('user-2');
    expect((await loadCardsNotificationsSettings('nl')).enabled).toBe(false);
  });

  it('notify the subscribers about changes', async () => {
    const calls: string[] = [];
    const unsubscribe = subscribeToCardsNotificationsSettings(() =>
      calls.push('changed')
    );
    await saveCardsNotificationsSettings('nl', enabled);
    unsubscribe();
    await saveCardsNotificationsSettings('nl', enabled);
    expect(calls).toEqual(['changed']);
  });
});

describe('cards notifications progress', () => {
  const planned = [
    { time: 100, language: 'nl', cardId: 'a', round: 1 },
    { time: 200, language: 'nl', cardId: 'b', round: 1 },
  ];

  it('counts only the cards whose time has come', async () => {
    const key = cardsNotificationsProgressKey('user-1');
    await saveCardsNotificationsProgress(key, { history: {}, planned });

    const expected = { nl: { a: { time: 100, round: 1 } } };
    expect(await settleCardsNotificationsProgress(key, 150)).toEqual(expected);
    // The rest was cancelled, so it doesn't count later either
    expect(await settleCardsNotificationsProgress(key, 300)).toEqual(expected);
  });

  it('is settled for everyone on sign out', async () => {
    const key = cardsNotificationsProgressKey('user-1');
    await saveCardsNotificationsProgress(key, { history: {}, planned });
    await saveAuthStatusToStorage({ status: 'not-logged-in' });
    await settleEveryCardsNotificationsProgress(150);
    expect(await settleCardsNotificationsProgress(key, 300)).toEqual({
      nl: { a: { time: 100, round: 1 } },
    });
  });

  it('forgets deleted cards and languages', () => {
    const shown = { time: 1, round: 1 };
    expect(
      pruneCardsNotificationsHistory(
        { nl: { a: shown, b: shown }, de: { c: shown } },
        { nl: [{ id: 'a' }] }
      )
    ).toEqual({ nl: { a: shown } });
  });
});
