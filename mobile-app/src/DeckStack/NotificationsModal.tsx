import { NavigationProp } from '@react-navigation/native';
import { getNotificationTime, setNotificationTime } from '@vocably/api';
import { Result } from '@vocably/model';
import { usePostHog } from 'posthog-react-native';
import { FC, useContext, useEffect, useLayoutEffect, useState } from 'react';
import { Alert, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { getTimeZone } from 'react-native-localize';
import { Text } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSelectedDeck } from '../languageDeck/useSelectedDeck';
import { InlineLoader } from '../loaders/InlineLoader';
import {
  getNotificationsPermission,
  NotificationsPermission,
  refreshPushToken,
  requestNotificationsPermission,
} from '../pushNotifications';
import { CustomScrollView } from '../ui/CustomScrollView';
import { CustomSurface } from '../ui/CustomSurface';
import { ListItem } from '../ui/ListItem';
import { CardsNotifications } from './notifications/CardsNotifications';
import { NotificationsAllowed } from './notifications/NotificationsAllowed';
import { NotificationsDenied } from './notifications/NotificationsDenied';
import { trimLanguage } from '@vocably/sulna';
import { useCurrentLanguageName } from '../useCurrentLanguageName';
import { UserMetadataContext } from '../UserMetadataContainer';

type Props = {
  navigation: NavigationProp<any>;
};

const enableNotificationIfNecessary = async (
  language: string
): Promise<Result<unknown>> => {
  const notificationTimeResult = await getNotificationTime(language);
  if (notificationTimeResult.success === false) {
    return notificationTimeResult;
  }

  if (notificationTimeResult.value.exists === true) {
    return notificationTimeResult;
  }

  return await setNotificationTime({
    language,
    IANATimezone: getTimeZone(),
    localTime: '17:00',
  });
};

export const NotificationsModal: FC<Props> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();
  const languageName = useCurrentLanguageName();
  const [notificationsStatus, setNotificationsStatus] = useState<
    NotificationsPermission | 'loading'
  >('loading');

  const [enablingNotifications, setEnablingNotifications] = useState(false);

  const {
    deck: { language },
  } = useSelectedDeck({ autoReload: false });

  const postHog = usePostHog();
  const { userStaticMetadata } = useContext(UserMetadataContext);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: t('deck.studyRemindersTitle', { languageName }),
    });
  }, [navigation, t, languageName]);

  useEffect(() => {
    const intervalId = setInterval(async () => {
      const status = await getNotificationsPermission();
      setNotificationsStatus(status);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    postHog.capture('notificationsScreenShow', {
      language,
    });
  }, []);

  const requestPermissions = async () => {
    setEnablingNotifications(true);

    requestNotificationsPermission()
      .then(async (permission) => {
        const enabled = permission === 'granted';

        if (!enabled) {
          Alert.alert(
            t('notifications.failedTitle'),
            Platform.OS === 'android'
              ? t('notifications.failedAndroidMessage')
              : t('notifications.failedIosMessage')
          );
        }

        if (enabled) {
          refreshPushToken().catch(console.error);
          await enableNotificationIfNecessary(language);
        }

        postHog.capture('notificationsOSRequested', {
          enabled,
          language,
        });

        setEnablingNotifications(false);
      })
      .catch((e) => {
        postHog.capture('notificationOSRequestError', {
          e,
          language,
        });

        setEnablingNotifications(false);
      });
  };

  const requestCardsPermission = async (): Promise<boolean> => {
    const permission = await requestNotificationsPermission();
    setNotificationsStatus(permission);

    if (permission !== 'granted') {
      Alert.alert(
        t('cardsNotifications.failedTitle'),
        Platform.OS === 'android'
          ? t('notifications.failedAndroidMessage')
          : t('notifications.failedIosMessage')
      );
      return false;
    }

    // The study reminders need the token, and they can be enabled now too.
    refreshPushToken().catch(console.error);
    return true;
  };

  return (
    <CustomScrollView>
      {notificationsStatus === 'loading' && (
        <InlineLoader center={false}>
          {t('notifications.checking')}
        </InlineLoader>
      )}

      {notificationsStatus === 'granted' && !enablingNotifications && (
        <NotificationsAllowed language={language} />
      )}
      {notificationsStatus === 'denied' && <NotificationsDenied />}
      {(notificationsStatus === 'shouldRequest' || enablingNotifications) && (
        <>
          <CustomSurface style={{ marginBottom: 8 }}>
            <ListItem
              testID="notifications-enable"
              leftIcon="bell"
              title={t('notifications.enableReminders')}
              onPress={requestPermissions}
              disabled={enablingNotifications}
              rightIcon=""
            />
          </CustomSurface>
          <View style={{ paddingHorizontal: 16 }}>
            <Text>
              {t('notifications.remindersDescription', {
                languageName: trimLanguage(t(`language.objective_${language}`)),
              })}
            </Text>
          </View>
        </>
      )}

      {userStaticMetadata.cardsNotifications === true &&
        notificationsStatus !== 'loading' && (
          <>
            {/* The feature was requested by a single user. */}
            <Text
              style={{
                paddingHorizontal: 16,
                marginTop: 32,
                marginBottom: -24,
              }}
            >
              Specially for ju ju ;-)
            </Text>
            <CardsNotifications
              key={language}
              language={language}
              permission={notificationsStatus}
              onRequestPermission={requestCardsPermission}
            />
          </>
        )}
    </CustomScrollView>
  );
};
