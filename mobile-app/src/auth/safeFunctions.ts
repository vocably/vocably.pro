import { fetchAuthSession } from 'aws-amplify/auth';
import { singlePromise } from '@vocably/sulna';

// We explicitly don't want to accept any extra params
// Because maintaining extra params is a pain
export const safeFetchAuthSession: () => ReturnType<typeof fetchAuthSession> =
  singlePromise(fetchAuthSession);

// Refreshes the tokens even if they look valid. Amplify decides that from the
// device clock, so it can be wrong when the API has already rejected them.
export const safeForceRefreshAuthSession: () => ReturnType<
  typeof fetchAuthSession
> = singlePromise(() => fetchAuthSession({ forceRefresh: true }));
