import {
  fireEvent,
  render,
  screen,
  userEvent,
  waitFor,
} from '@testing-library/react-native';
import PostHog, { PostHogProvider } from 'posthog-react-native';
import { PaperProvider } from 'react-native-paper';
import * as asyncAppStorage from '../../asyncAppStorage';
import { saveAuthStatusToStorage } from '../../auth/authStatusStorage';
import {
  loadCardsNotificationsSettings,
  saveCardsNotificationsSettings,
} from '../../cardsNotifications/cardsNotificationsStorage';
import { defaultCardsNotificationsSettings } from '../../cardsNotifications/planCardsNotifications';
import type { NotificationsPermission } from '../../pushNotifications';
import { lightTheme } from '../../ThemeProvider';
import { CardsNotifications } from './CardsNotifications';

const posthog = new PostHog('test', {
  disabled: true,
  persistence: 'memory',
});

const renderSettings = async (
  permission: NotificationsPermission,
  isAllowed = true
) => {
  const requests: string[] = [];
  await render(
    <PostHogProvider client={posthog} autocapture={false}>
      <PaperProvider theme={lightTheme}>
        <CardsNotifications
          language="nl"
          permission={permission}
          onRequestPermission={async () => {
            requests.push('request');
            return isAllowed;
          }}
        />
      </PaperProvider>
    </PostHogProvider>
  );
  await screen.findByTestId('cards-notifications-switch');
  return requests;
};

// `userEvent` doesn't support the native switch.
const toggle = async () => {
  const control = screen.getByTestId('cards-notifications-switch');
  await fireEvent(control, 'change', {
    nativeEvent: { value: !control.props.value },
  });
};

beforeEach(async () => {
  await asyncAppStorage.clearAll();
  await saveAuthStatusToStorage({
    status: 'logged-in',
    sub: 'user-1',
    email: 'user@example.com',
    isPaidGroup: false,
  });
});

describe('CardsNotifications', () => {
  it('shows the range and the frequency only when switched on', async () => {
    const requests = await renderSettings('granted');
    expect(screen.queryByTestId('cards-notifications-range')).toBeNull();

    await toggle();
    await screen.findByTestId('cards-notifications-range');
    expect(screen.getByText('From 9:00 to 18:00')).toBeTruthy();
    expect(screen.getByText('Every 4 hours')).toBeTruthy();
    expect(requests).toEqual([]);

    await toggle();
    await waitFor(() =>
      expect(screen.queryByTestId('cards-notifications-range')).toBeNull()
    );
  });

  it('saves the frequency', async () => {
    await saveCardsNotificationsSettings('nl', {
      ...defaultCardsNotificationsSettings,
      enabled: true,
    });
    await renderSettings('granted');
    await userEvent
      .setup()
      .press(screen.getByTestId('cards-notifications-frequency-4'));
    await waitFor(async () =>
      expect(await loadCardsNotificationsSettings('nl')).toEqual({
        enabled: true,
        startHour: 9,
        endHour: 18,
        everyHours: 4,
      })
    );
  });

  it.each([true, false])(
    'asks for the permission first (allowed: %s)',
    async (isAllowed) => {
      const requests = await renderSettings('shouldRequest', isAllowed);
      await toggle();
      await waitFor(() => expect(requests).toEqual(['request']));
      await waitFor(async () =>
        expect((await loadCardsNotificationsSettings('nl')).enabled).toBe(
          isAllowed
        )
      );
    }
  );

  it('is off and disabled when the permission is denied', async () => {
    await saveCardsNotificationsSettings('nl', {
      ...defaultCardsNotificationsSettings,
      enabled: true,
    });
    await renderSettings('denied');
    const control = screen.getByTestId('cards-notifications-switch');
    expect(control.props.value).toBe(false);
    expect(control.props.disabled).toBe(true);
    expect(screen.queryByTestId('cards-notifications-range')).toBeNull();
  });
});
