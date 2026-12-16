import {
  loadLanguageDeck,
  loadLanguageExtras,
  saveLanguageDeck,
  saveLanguageExtras,
} from '@vocably/api';
import { BaseLanguageDeck, LanguageDeck, Result } from '@vocably/model';
import { mergeExtras, splitExtras } from '@vocably/model-operations';

const syncSingleDeck = async (
  anonymousDeck: LanguageDeck
): Promise<Result<LanguageDeck>> => {
  // The extras are stored apart from the deck.
  const { deck: fromDeck, extras: fromExtras } = splitExtras(anonymousDeck);

  const loadDeckResult = await loadLanguageDeck(fromDeck.language);
  if (loadDeckResult.success === false) {
    return loadDeckResult;
  }

  const syncedDeck: BaseLanguageDeck = {
    language: fromDeck.language,
    tags: fromDeck.tags.reduce((acc, fromTag) => {
      if (acc.find((t) => t.id === fromTag.id)) {
        return acc;
      }

      return [...acc, fromTag];
    }, loadDeckResult.value.tags),
    cards: fromDeck.cards.reduce((acc, fromCard) => {
      if (acc.find((t) => t.id === fromCard.id)) {
        return acc;
      }

      return [...acc, fromCard];
    }, loadDeckResult.value.cards),
    settings: fromDeck.settings,
  };

  const saveResult = await saveLanguageDeck(syncedDeck);
  if (saveResult.success === false) {
    return saveResult;
  }

  const loadExtrasResult = await loadLanguageExtras(fromDeck.language);
  if (loadExtrasResult.success === false) {
    return loadExtrasResult;
  }

  // Like the cards, the server ones win.
  const syncedExtras = {
    cards: { ...fromExtras.cards, ...loadExtrasResult.value.cards },
  };

  if (Object.keys(fromExtras.cards).length > 0) {
    const saveExtrasResult = await saveLanguageExtras(
      fromDeck.language,
      syncedExtras
    );
    if (saveExtrasResult.success === false) {
      return saveExtrasResult;
    }
  }

  return { success: true, value: mergeExtras(syncedDeck, syncedExtras) };
};

export const syncDecks = async (
  decks: LanguageDeck[]
): Promise<Result<LanguageDeck[]>> => {
  const syncResults = await Promise.all(decks.map(syncSingleDeck));
  let syncedDecks: LanguageDeck[] = [];
  let errors: any[] = [];

  syncResults.forEach((result) => {
    if (result.success) {
      syncedDecks.push(result.value);
    } else {
      errors.push(result);
    }
  });

  if (errors.length > 0) {
    return {
      success: false,
      reason: 'Unable to sync all the decks',
      extra: errors,
    };
  }

  return { success: true, value: syncedDecks };
};
