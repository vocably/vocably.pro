import { postOnboardingAction } from '@vocably/api';
import { ResultError, resultify } from '@vocably/model';
import { Hub } from 'aws-amplify/utils';
import { get } from 'lodash-es';
import { usePostHog } from 'posthog-react-native';
import React, {
  createContext,
  FC,
  ReactNode,
  useEffect,
  useState,
} from 'react';
import { Alert } from 'react-native';
import { useTranslation } from 'react-i18next';
import * as asyncAppStorage from '../asyncAppStorage';
import { clearAll, getAll } from '../asyncAppStorage';
import { Sentry } from '../BetterSentry';
import { facility } from '../facility';
import { forcefulSignOut } from '../forcefulSignOut';
import { Loader } from '../loaders/Loader';
import { registerPushToken } from '../registerPushToken';
import { useAsync } from '../useAsync';
import { getSessionAttributes } from './getSessionAttributes';
import { apiEventBus } from '../apiEventBus';
import { safeFetchAuthSession } from './safeFunctions';
import {
  AuthStatus,
  loadAuthStatusFromStorage,
  saveAuthStatusToStorage,
} from './authStatusStorage';

export type { AuthStatus };
export { loadAuthStatusFromStorage };

type LoginStatus =
  | {
      reason: 'undefined';
    }
  | {
      reason: 'logged-out';
    };

type AuthErrorCode =
  | 'UNABLE_TO_GET_ATTRIBUTES'
  | 'UNABLE_TO_REFRESH_TOKEN'
  | 'UNABLE_TO_FETCH_AUTH_SESSION'
  | 'FETCHED_SESSION_HAS_NO_TOKENS';

export type ExtendedAuthStatus = {
  createAnonymousUser: () => Promise<void>;
  reset: () => Promise<void>;
  error: AuthErrorCode | null;
} & {
  login: LoginStatus;
} & AuthStatus;

export const AuthContext = createContext<ExtendedAuthStatus>({
  status: 'undefined',
  login: {
    reason: 'undefined',
  },
  error: null,
  createAnonymousUser: async () => {},
  reset: async () => {},
});

export const loadLoginStatusFromStorage = async (): Promise<LoginStatus> => {
  const status = await asyncAppStorage.getItem('loginStatus');
  if (!status) {
    return { reason: 'undefined' };
  }
  return JSON.parse(status);
};

export const saveLoginStatusToStorage = async (status: LoginStatus) => {
  await asyncAppStorage.setItem('loginStatus', JSON.stringify(status));
};

export const getStorageValuesToLog = async (): Promise<
  Record<string, string>
> => {
  return Object.fromEntries(
    Object.entries(await getAll()).filter(([key]) => {
      return !key.endsWith('.languageDecks');
    })
  );
};

export const AuthContainer: FC<{
  children?: ReactNode;
}> = ({ children }) => {
  const { t } = useTranslation();
  const [authStatusResult, setAuthStatus] = useAsync(
    loadAuthStatusFromStorage,
    saveAuthStatusToStorage
  );

  const [loginStatusResult, setLoginStatus] = useAsync(
    loadLoginStatusFromStorage,
    saveLoginStatusToStorage
  );

  const [error, setError] = useState<AuthErrorCode | null>(null);

  const posthog = usePostHog();

  const getIdentityId = async () => {
    try {
      const { identityId } = await safeFetchAuthSession();
      return identityId;
    } catch (err) {
      console.error('Error fetching session:', err);
    }
  };

  const createAnonymousUser = async () => {
    const id = await getIdentityId();

    if (id === undefined) {
      Alert.alert(
        t('auth.anonymousUserError.title'),
        t('auth.anonymousUserError.message')
      );
      Sentry.captureException(
        new Error('Unable to create anonymous user'),
        await getAll()
      );
      await clearAll();
      await setAuthStatus({
        status: 'undefined',
      });
      return;
    }

    await setAuthStatus({
      status: 'anonymous-logged-in',
      id: id,
    });
  };

  const reset = async () => {
    await setAuthStatus({
      status: 'undefined',
    });
    await setLoginStatus({
      reason: 'undefined',
    });
  };

  const defineAuthStatus = async () => {
    const fetchSessionResult = await resultify(safeFetchAuthSession(), {
      reason: 'Unable to fetch auth session.',
    });

    setError(null);

    if (!fetchSessionResult.success) {
      if (
        authStatusResult.status === 'loaded' &&
        authStatusResult.value.status === 'undefined'
      ) {
        await setAuthStatus({
          status: 'not-logged-in',
        });
      }
      setError('UNABLE_TO_FETCH_AUTH_SESSION');
      return;
    }

    if (!fetchSessionResult.value.tokens) {
      if (
        authStatusResult.status === 'loaded' &&
        authStatusResult.value.status === 'undefined'
      ) {
        await setAuthStatus({
          status: 'not-logged-in',
        });
      }
      setError('FETCHED_SESSION_HAS_NO_TOKENS');
      return;
    }

    const attributesResult = getSessionAttributes(fetchSessionResult.value);

    if (!attributesResult.success) {
      if (
        authStatusResult.status === 'loaded' &&
        authStatusResult.value.status === 'undefined'
      ) {
        await setAuthStatus({
          status: 'not-logged-in',
        });
      }
      setError('UNABLE_TO_GET_ATTRIBUTES');
      return;
    }

    await setAuthStatus({
      status: 'logged-in',
      sub: attributesResult.value.sub,
      email: attributesResult.value.email,
      isPaidGroup: (
        get(
          fetchSessionResult.value,
          'tokens.accessToken.payload.cognito:groups',
          []
        ) as string[]
      ).includes('paid'),
    });
  };

  useEffect(() => {
    if (authStatusResult.status !== 'loaded') {
      return;
    }

    if (authStatusResult.value.status === 'logged-in') {
      posthog.capture('$set', {
        $set: {
          registeredUser: true,
        },
      });
    }

    if (
      authStatusResult.value.status !== 'logged-in' &&
      authStatusResult.value.status !== 'not-logged-in' &&
      authStatusResult.value.status !== 'anonymous-logged-in'
    ) {
      defineAuthStatus();
    }
  }, [authStatusResult]);

  useEffect(() => {
    const onApiError = async (error: ResultError) => {
      if (
        error.errorCode === 'API_REQUEST_UNAUTHORIZED' &&
        authStatusResult.status === 'loaded' &&
        authStatusResult.value.status === 'logged-in'
      ) {
        // Signing out revokes the refresh token, so do it only when the
        // session is really gone. A rejected refresh token removes the tokens,
        // while a network error throws and says nothing about the session.
        const sessionResult = await resultify(safeFetchAuthSession(), {
          reason: 'Unable to fetch auth session.',
        });

        if (!sessionResult.success || sessionResult.value.tokens) {
          Sentry.captureMessage('Unauthorized API request, session is kept', {
            extra: {
              sessionFetched: sessionResult.success,
            },
          });
          return;
        }

        await forcefulSignOut();
        await setLoginStatus({ reason: 'logged-out' });
        await setAuthStatus({
          status: 'undefined',
        });
      }
    };
    apiEventBus.addListener('error', onApiError);

    return () => {
      apiEventBus.removeListener('error', onApiError);
    };
  }, [authStatusResult]);

  useEffect(() => {
    posthog.identify();

    return Hub.listen('auth', async (event) => {
      console.log('Auth event', event);

      if (event.payload.event === 'tokenRefresh_failure') {
        if (event.payload.data.error?.name !== 'NotAuthorizedException') {
          return;
        }

        await forcefulSignOut();
        await setLoginStatus({ reason: 'logged-out' });
        await setAuthStatus({
          status: 'undefined',
        });

        //@ts-ignore
        Sentry.captureMessage('tokenRefreshFailure', { ...event.payload });
        setError('UNABLE_TO_REFRESH_TOKEN');

        //@ts-ignore
        posthog.capture('tokenRefreshFailure', {
          ...event.payload,
        });

        return;
      }

      if (event.payload.event === 'tokenRefresh') {
        setError(null);
        return;
      }

      if (event.payload.event === 'signedOut') {
        setError(null);
        await setAuthStatus({
          status: 'undefined',
        });
        return;
      }

      if (event.payload.event !== 'signedIn') {
        return;
      }

      await registerPushToken();
      const fetchSessionResult = await resultify(safeFetchAuthSession(), {
        reason: 'Unable to fetch auth session.',
      });

      if (!fetchSessionResult.success) {
        setError('UNABLE_TO_FETCH_AUTH_SESSION');
        return;
      }

      if (!fetchSessionResult.value.tokens) {
        setError('FETCHED_SESSION_HAS_NO_TOKENS');
        return;
      }

      const attributesResult = getSessionAttributes(fetchSessionResult.value);

      if (!attributesResult.success) {
        setError('UNABLE_TO_GET_ATTRIBUTES');
        return;
      }

      await setAuthStatus({
        status: 'logged-in',
        sub: attributesResult.value.sub,
        email: attributesResult.value.email,
        isPaidGroup: (
          get(
            fetchSessionResult.value,
            'tokens.accessToken.payload.cognito:groups',
            []
          ) as string[]
        ).includes('paid'),
      });
      setError(null);
      await setLoginStatus({ reason: 'undefined' });

      await postOnboardingAction({
        name: 'userLoggedIn',
        payload: {
          facility,
        },
      });
    });
  }, []);

  if (
    authStatusResult.status !== 'loaded' ||
    loginStatusResult.status !== 'loaded'
  ) {
    return <Loader>{t('auth.authenticating')}</Loader>;
  }

  return (
    <AuthContext.Provider
      value={{
        createAnonymousUser,
        reset,
        ...authStatusResult.value,
        login: loginStatusResult.value,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
