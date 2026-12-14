import { isItem } from '@vocably/crud';
import { DecksStore } from '@vocably/decks';
import {
  AddCardPayload,
  AttachTagPayload,
  DeleteTagPayload,
  DetachTagPayload,
  isCardItem,
  LanguageDeck,
  RemoveCardPayload,
  Result,
  TagItem,
  TranslationCards,
  UpdateCardPayload,
  UpdateTagPayload,
} from '@vocably/model';
import { buildTagMap, updateDetachedCard } from '@vocably/model-operations';
import { createSrsItem } from '@vocably/srs';
import { uniq } from 'lodash-es';
import { getDecksStore } from './decksStore';
import { getLastUsedTagsIds, saveLastUsedTagsIds } from './lastUsedTags';

/**
 * Card and tag operations for the website, ported from the extension's service
 * worker (`packages/extension-service-worker/src/index.ts`).
 *
 * They run on the local-first deck store (`./decksStore`): a change is applied
 * to the deck on the device right away and queued for the server, where it is
 * saved in the background. A change that fails to reach the server stays
 * queued and goes with the next search.
 */

export const getLocalDeck = (
  store: DecksStore,
  language: string
): LanguageDeck | undefined => store.getSnapshot().decks[language]?.deck;

/**
 * `vocably-translation` re-renders from the deck it is handed back, which is
 * how a freshly added card turns into a removable one.
 */
const withLocalDeck = (
  store: DecksStore,
  translationCards: TranslationCards
): TranslationCards => {
  const deck = getLocalDeck(store, translationCards.sourceLanguage);

  return deck ? { ...translationCards, deck } : translationCards;
};

const run = async (
  translationCards: TranslationCards,
  change: (store: DecksStore, language: string) => Promise<Result<unknown>>
): Promise<Result<TranslationCards>> => {
  const store = await getDecksStore();
  const result = await change(store, translationCards.sourceLanguage);

  if (result.success === false) {
    return result;
  }

  return {
    success: true,
    value: withLocalDeck(store, translationCards),
  };
};

const tagOperationError = (reason: string, extra: unknown): Result<never> => ({
  success: false,
  errorCode: 'UNABLE_TO_COMPLETE_TAG_OPERATION',
  reason,
  extra,
});

export const addCard = ({
  translationCards,
  card,
}: AddCardPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, (store, language) => {
    const tagMap = buildTagMap(getLocalDeck(store, language)?.tags ?? []);
    const tags = uniq(getLastUsedTagsIds())
      .filter((tagId) => tagMap[tagId])
      .map((tagId) => tagMap[tagId]);

    saveLastUsedTagsIds(tags.map((tag) => tag.id));

    return store.addCard(language, {
      ...createSrsItem(),
      ...card.data,
      tags,
    });
  });

export const removeCard = ({
  translationCards,
  card,
}: RemoveCardPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, (store, language) =>
    store.removeCard(language, card.id)
  );

export const updateCard = async (
  payload: UpdateCardPayload
): Promise<Result<TranslationCards>> => {
  const { translationCards, card, data } = payload;

  // A card that has not been added yet exists only in the analysis result, so
  // editing it touches nothing on the server.
  if (!isCardItem(card)) {
    return updateDetachedCard({ ...payload, card });
  }

  return run(translationCards, (store, language) =>
    store.updateCard(language, card.id, data)
  );
};

export const attachTag = ({
  translationCards,
  cardId,
  tag,
}: AttachTagPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, async (store, language) => {
    const deck = getLocalDeck(store, language);
    const card = deck?.cards.find((deckCard) => deckCard.id === cardId);

    if (card === undefined) {
      return tagOperationError(`Unable to find card with ID ${cardId}`, {
        cardId,
        tag,
      });
    }

    // The tags menu sends an existing `TagItem` when a tag is picked, and a
    // bare `{ data }` candidate when the user types a new one.
    let tagItem: TagItem | undefined;

    if (isItem(tag)) {
      tagItem = deck?.tags.find((deckTag) => deckTag.id === tag.id);
    } else {
      const addTagResult = await store.addTag(language, tag.data);

      if (addTagResult.success === false) {
        return addTagResult;
      }

      tagItem = addTagResult.value;
    }

    if (tagItem === undefined) {
      return tagOperationError('Unable to find tag in the collection', {
        cardId,
        tag,
      });
    }

    const tags = card.data.tags.some((cardTag) => cardTag.id === tagItem.id)
      ? card.data.tags
      : [...card.data.tags, tagItem];

    saveLastUsedTagsIds(tags.map((cardTag) => cardTag.id));

    if (tags === card.data.tags) {
      return { success: true, value: null };
    }

    return store.updateCard(language, cardId, { tags });
  });

export const detachTag = ({
  translationCards,
  cardId,
  tag,
}: DetachTagPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, async (store, language) => {
    const card = getLocalDeck(store, language)?.cards.find(
      (deckCard) => deckCard.id === cardId
    );

    if (card === undefined) {
      return tagOperationError(`Unable to find card with ID ${cardId}`, {
        cardId,
        tag,
      });
    }

    const tags = card.data.tags.filter((cardTag) => cardTag.id !== tag.id);

    saveLastUsedTagsIds(tags.map((cardTag) => cardTag.id));

    return store.updateCard(language, cardId, { tags });
  });

// The store renames and removes the copies of the tag the cards carry too.
export const updateTag = ({
  translationCards,
  tag,
}: UpdateTagPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, (store, language) =>
    store.updateTag(language, tag.id, tag.data)
  );

export const deleteTag = ({
  translationCards,
  tag,
}: DeleteTagPayload): Promise<Result<TranslationCards>> =>
  run(translationCards, (store, language) => store.removeTag(language, tag.id));
