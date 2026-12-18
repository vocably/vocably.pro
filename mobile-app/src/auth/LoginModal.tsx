import { NavigationProp, Route } from '@react-navigation/native';
import { StudyStreak, UserMetadata } from '@vocably/model';
import { safeStringify } from '@vocably/sulna';
import React, { FC, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from 'react-native-paper';
import { Divider } from '../ui/Divider';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Sentry } from '../BetterSentry';
import { CustomerInfoContext } from '../CustomerInfoContainer';
import {
  DecksCollection,
  LanguagesContext,
} from '../languages/LanguagesContainer';
import { mainPadding } from '../styles';
import { syncDecks } from '../syncAnonymous/syncDecks';
import { syncStudyStreak } from '../syncAnonymous/syncStudyStreak';
import { syncUserMetadata } from '../syncAnonymous/syncUserMetadata';
import { UserMetadataContext } from '../UserMetadataContainer';
import { AuthContext } from './AuthContainer';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';
import { usePostHog } from 'posthog-react-native';

type Props = {
  navigation: NavigationProp<any>;
  route: Route<
    string,
    {
      onLogin: (navigation: NavigationProp<any>) => void;
      form?: 'login' | 'signUp';
    }
  >;
};

export const LoginModal: FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { onLogin } = route.params;
  // Both forms are rendered here rather than in the `signUp` screen, because
  // this screen migrates the anonymous user's data once they are logged in.
  const [form, setForm] = useState(route.params.form ?? 'login');
  const [formEmail, setFormEmail] = useState('');
  const posthog = usePostHog();

  const [synchronizing, setSynchronizing] = useState(false);

  const { restore } = useContext(CustomerInfoContext);
  const { decks, refreshLanguages } = useContext(LanguagesContext);
  const { userMetadata, studyStreak, refresh } =
    useContext(UserMetadataContext);
  const { status } = useContext(AuthContext);

  const [anonymousDecks, setAnonymousDecks] = useState<DecksCollection>();
  const [anonymousMetadata, setAnonymousMetadata] = useState<UserMetadata>();
  const [anonymousStudyStreak, setAnonymousStudyStreak] =
    useState<StudyStreak>();

  useEffect(() => {
    if (status !== 'anonymous-logged-in') {
      return;
    }
    setAnonymousDecks(decks);
    setAnonymousMetadata(userMetadata);
    setAnonymousStudyStreak(studyStreak);
  }, [decks, status]);

  useEffect(() => {
    if (synchronizing) {
      return;
    }

    if (status !== 'logged-in') {
      return;
    }

    setSynchronizing(true);

    const synchronize = async () => {
      posthog.capture('anonymous-user-logged-in');

      // Wait for one second to make sure the shit went through
      // ToDo: delete this nonsense
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (anonymousDecks) {
        const result = await syncDecks(
          Object.values(anonymousDecks).map((d) => d.deck)
        );
        if (result.success === false) {
          console.error('Unable to sync decks', result);
          Sentry.setExtras({
            deckSyncResult: {
              ...result,
              extra: safeStringify(result.extra),
            },
          });
          Sentry.captureException(new Error('Unable to sync decks'));
        }
      }

      if (anonymousMetadata) {
        const result = await syncUserMetadata(anonymousMetadata);
        if (result.success === false) {
          console.error('Unable to sync metadata', result);
          Sentry.setExtras({
            metadataSyncResult: {
              ...result,
              extra: safeStringify(result.extra),
            },
          });
          Sentry.captureException(new Error('Unable to sync metadata'));
        }
      }

      if (anonymousStudyStreak) {
        const result = await syncStudyStreak(anonymousStudyStreak);
        if (result.success === false) {
          console.error('Unable to sync study streak', result);
          Sentry.setExtras({
            studySyncResult: {
              ...result,
              extra: safeStringify(result.extra),
            },
          });
          Sentry.captureException(new Error('Unable to sync study streak'));
        }
      }

      await Promise.all([refreshLanguages(), refresh(), restore()]);

      onLogin && onLogin(navigation);
    };

    synchronize();
  }, [
    synchronizing,
    setSynchronizing,
    status,
    refresh,
    refreshLanguages,
    restore,
    anonymousDecks,
    anonymousMetadata,
    anonymousStudyStreak,
  ]);

  const { t } = useTranslation();

  const listColor = theme.colors.onBackground;
  const textStyle = {
    fontSize: 18,
    color: listColor,
  };

  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets={true}
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        paddingLeft: insets.left + mainPadding,
        paddingRight: insets.right + mainPadding,
        paddingBottom: insets.bottom + mainPadding,
      }}
    >
      <View
        style={{
          width: '90%',
          gap: 8,
          marginBottom: 32,
          marginTop: 32,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
            paddingRight: 24,
          }}
        >
          <Icon name="cloud-outline" size={24} color={listColor} />
          <Text style={textStyle}>{t('loginModal.syncAcrossDevices')}</Text>
        </View>
        <Divider />
        <View
          style={{
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
            paddingRight: 24,
          }}
        >
          <Icon name="puzzle-outline" size={24} color={listColor} />
          <Text style={textStyle}>{t('loginModal.useBrowserExtensions')}</Text>
        </View>
        <Divider />
        <View
          style={{
            flexDirection: 'row',
            gap: 12,
            alignItems: 'center',
            paddingRight: 24,
          }}
        >
          <Icon name="file-delimited-outline" size={24} color={listColor} />
          <Text style={textStyle}>{t('loginModal.importExportCsv')}</Text>
        </View>
      </View>
      {form === 'signUp' ? (
        <SignUpForm
          initialEmail={formEmail}
          loading={synchronizing}
          onSignIn={(email) => {
            setFormEmail(email);
            setForm('login');
          }}
        />
      ) : (
        <LoginForm
          initialEmail={formEmail}
          loading={synchronizing}
          onCreateAccount={(email) => {
            setFormEmail(email);
            setForm('signUp');
          }}
        />
      )}
    </ScrollView>
  );
};
