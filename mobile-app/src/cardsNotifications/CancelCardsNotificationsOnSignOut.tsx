import { FC, useContext, useEffect } from 'react';
import { AuthContext } from '../auth/AuthContainer';
import { cancelCardsNotifications } from './scheduleCardsNotifications';

// Has to be rendered outside of `AuthFlow`, which unmounts its children when
// the user signs out.
export const CancelCardsNotificationsOnSignOut: FC = () => {
  const { status } = useContext(AuthContext);

  useEffect(() => {
    if (status === 'not-logged-in' || status === 'anonymous-logged-in') {
      cancelCardsNotifications().catch((error) =>
        console.error('Unable to cancel cards notifications', error)
      );
    }
  }, [status]);

  return null;
};
