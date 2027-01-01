import {
  addPushTokenListener,
  getDevicePushTokenAsync,
  getPermissionsAsync,
  IosAuthorizationStatus,
  NotificationPermissionsStatus,
  requestPermissionsAsync,
  setNotificationHandler,
} from 'expo-notifications';
import { isCardsNotification } from './cardsNotifications/identifiers';
import { registerPushToken, setPushToken } from './registerPushToken';

export type NotificationsPermission = 'granted' | 'denied' | 'shouldRequest';

const toNotificationsPermission = (
  status: NotificationPermissionsStatus
): NotificationsPermission => {
  if (
    status.granted ||
    status.ios?.status === IosAuthorizationStatus.PROVISIONAL
  ) {
    return 'granted';
  }

  // Once the user has denied the permission, the system no longer asks:
  // it has to be enabled in the system settings.
  if (status.status === 'denied' && !status.canAskAgain) {
    return 'denied';
  }

  return 'shouldRequest';
};

export const getNotificationsPermission =
  async (): Promise<NotificationsPermission> =>
    toNotificationsPermission(await getPermissionsAsync());

export const requestNotificationsPermission =
  async (): Promise<NotificationsPermission> =>
    toNotificationsPermission(
      await requestPermissionsAsync({
        ios: {
          allowAlert: true,
          allowBadge: true,
          allowSound: true,
        },
      })
    );

// Registers the device with APNs/FCM and sends the raw device token to the
// backend, which sends the reminders through Pinpoint.
export const refreshPushToken = async () => {
  const { data } = await getDevicePushTokenAsync();
  if (typeof data !== 'string') {
    return;
  }

  setPushToken(data);
  await registerPushToken();
};

// Called once at startup (index.js).
export const initializePushNotifications = () => {
  // Reminders received while the app is open are shown as well.
  setNotificationHandler({
    handleNotification: async ({ request }) => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: !isCardsNotification(request.identifier),
    }),
  });

  // APNs/FCM can rotate the token while the app is running.
  addPushTokenListener(({ data }) => {
    if (typeof data !== 'string') {
      return;
    }

    setPushToken(data);
    registerPushToken();
  });

  getNotificationsPermission()
    .then(async (permission) => {
      if (permission === 'granted') {
        await refreshPushToken();
      }
    })
    .catch(console.error);
};
