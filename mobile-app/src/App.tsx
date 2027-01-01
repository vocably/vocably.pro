import {
  API_BASE_URL,
  API_CARDS_BUCKET,
  API_REGION,
  PUBLIC_API_BASE_URL,
} from '@env';
import { configureApi } from '@vocably/api';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthContainer } from './auth/AuthContainer';
import { AuthFlow } from './auth/AuthFlow';
import { CancelCardsNotificationsOnSignOut } from './cardsNotifications/CancelCardsNotificationsOnSignOut';
import { CardsNotificationsScheduler } from './cardsNotifications/CardsNotificationsScheduler';
import { configurePurchases } from './configurePurchases';
import { CustomerInfoContainer } from './CustomerInfoContainer';
import { LanguagesContainer } from './languages/LanguagesContainer';
import { NavigationContainer } from './NavigationContainer';
import { NotificationsContainer } from './NotificationsContainer';
import { PersistCardsLimit } from './PersistCardsLimit';
import { PlaySoundContainer } from './PlaySoundContainer';
import { PostHogProvider } from './PostHogProvider';
import { RootModalStack } from './RootModalStack';
import { ThemeProvider } from './ThemeProvider';
import { TranslationPresetContainer } from './TranslationPreset/TranslationPresetContainer';
import { UserMetadataContainer } from './UserMetadataContainer';
import { apiCacheStorage } from './apiCacheStorage';
import { apiEventBus } from './apiEventBus';
import {
  safeFetchAuthSession,
  safeForceRefreshAuthSession,
} from './auth/safeFunctions';
import { StatusBar } from 'react-native';
import { useColorScheme } from './useColorScheme';

configureApi({
  publicBaseUrl: PUBLIC_API_BASE_URL,
  baseUrl: API_BASE_URL,
  region: API_REGION,
  cardsBucket: API_CARDS_BUCKET,
  getJwtToken: ({ forceRefresh = false } = {}) =>
    (forceRefresh
      ? safeForceRefreshAuthSession()
      : safeFetchAuthSession()
    ).then((session) => session.tokens?.idToken?.toString() ?? ''),
  onError: (error) => {
    apiEventBus.emit('error', error);
  },
  cacheStorage: apiCacheStorage,
});

const App = () => {
  configurePurchases();
  const colorScheme = useColorScheme();
  return (
    <KeyboardProvider>
      <StatusBar
        backgroundColor="transparent"
        translucent={false}
        barStyle={colorScheme === 'light' ? 'dark-content' : 'light-content'}
      />
      <ThemeProvider>
        <NavigationContainer>
          <PostHogProvider>
            <AuthContainer>
              <CancelCardsNotificationsOnSignOut />
              <AuthFlow>
                <CustomerInfoContainer>
                  <NotificationsContainer>
                    <PlaySoundContainer>
                      <UserMetadataContainer>
                        <LanguagesContainer refreshLanguagesOnActive={true}>
                          <TranslationPresetContainer>
                            <PersistCardsLimit />
                            <CardsNotificationsScheduler />
                            <SafeAreaProvider>
                              <RootModalStack />
                            </SafeAreaProvider>
                          </TranslationPresetContainer>
                        </LanguagesContainer>
                      </UserMetadataContainer>
                    </PlaySoundContainer>
                  </NotificationsContainer>
                </CustomerInfoContainer>
              </AuthFlow>
            </AuthContainer>
          </PostHogProvider>
        </NavigationContainer>
      </ThemeProvider>
    </KeyboardProvider>
  );
};

export default App;
