import { CardsLimit } from '@vocably/model';
import { FC, useEffect } from 'react';
import * as asyncAppStorage from './asyncAppStorage';
import { useCardsLimit } from './useCardsLimit';

export const cardsLimitStorageKey = 'cardsLimit';

export const saveCardsLimit = (cardsLimit: CardsLimit) =>
  asyncAppStorage.setItem(cardsLimitStorageKey, JSON.stringify(cardsLimit));

// Shares the user's cards limit with the iOS translation extension
// (ios/VocablyTranslate), which can't tell a Premium subscription apart on its
// own.
export const PersistCardsLimit: FC = () => {
  const cardsLimit = useCardsLimit();

  useEffect(() => {
    saveCardsLimit(cardsLimit).catch(() => {});
  }, [JSON.stringify(cardsLimit)]);

  return null;
};
