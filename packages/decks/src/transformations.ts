import { makeDelete, makeUpdate } from '@vocably/crud';
import {
  CardItem,
  CardItemData,
  DeckSettings,
  LanguageDeck,
  LanguageExtras,
  Tag,
  TagItem,
} from '@vocably/model';
import { isEmptyExtra, setCardExtra } from '@vocably/model-operations';

export type TransformationAddCard = {
  type: 'addCard';
  card: CardItem;
};

// `data.extra`, when present, is the card's complete extra: it replaces the
// previous one, and `{}` clears it.
export type TransformationUpdateCard = {
  type: 'updateCard';
  id: string;
  data: Partial<CardItemData>;
};

export type TransformationRemoveCard = {
  type: 'removeCard';
  id: string;
};

export type TransformationAddTag = {
  type: 'addTag';
  tag: TagItem;
};

export type TransformationUpdateTag = {
  type: 'updateTag';
  id: string;
  data: Partial<Tag>;
};

export type TransformationRemoveTag = {
  type: 'removeTag';
  id: string;
};

export type TransformationUpdateSettings = {
  type: 'updateSettings';
  data: DeckSettings;
};

export type LanguageDeckTransformation =
  | TransformationAddCard
  | TransformationUpdateCard
  | TransformationRemoveCard
  | TransformationAddTag
  | TransformationRemoveTag
  | TransformationUpdateTag
  | TransformationUpdateSettings;

export const applyTransformation = (
  deck: LanguageDeck,
  transformation: LanguageDeckTransformation
): LanguageDeck => {
  if (transformation.type === 'addCard') {
    const cardAlreadyExists = deck.cards.some(
      (c) => c.id === transformation.card.id
    );
    if (!cardAlreadyExists) {
      deck.cards.push(transformation.card);
    }
  }

  if (transformation.type === 'updateCard') {
    makeUpdate(deck.cards)(transformation.id, transformation.data);
  }

  if (transformation.type === 'removeCard') {
    makeDelete(deck.cards)(transformation.id);
  }

  if (transformation.type === 'addTag') {
    // A sync cut off before the queue was saved replays its transformations.
    const tagAlreadyExists = deck.tags.some(
      (t) => t.id === transformation.tag.id
    );
    if (!tagAlreadyExists) {
      deck.tags.push(transformation.tag);
    }
  }

  if (transformation.type === 'updateTag') {
    const updateResult = makeUpdate(deck.tags)(
      transformation.id,
      transformation.data
    );
    if (updateResult.success === false) {
      return deck;
    }

    deck.cards.forEach((card) => {
      card.data.tags = card.data.tags.map((t) => {
        if (t.id === transformation.id) {
          return updateResult.value;
        } else {
          return t;
        }
      });
    });
  }

  if (transformation.type === 'removeTag') {
    makeDelete(deck.tags)(transformation.id);
    deck.cards.forEach((card) => {
      card.data.tags = card.data.tags.filter((t) => t.id !== transformation.id);
    });
  }

  if (transformation.type === 'updateSettings') {
    deck.settings = transformation.data;
  }

  return {
    ...deck,
    tags: [...deck.tags],
    cards: [...deck.cards],
  };
};

export const applyTransformations = (
  deck: LanguageDeck,
  transformations: LanguageDeckTransformation[]
): LanguageDeck => {
  return transformations.reduce(applyTransformation, deck);
};

// Card extras are stored apart from the deck (see `@vocably/api`'s
// `languageExtras`). The transformations carry them inside the card data;
// these tell the sync which of the two files a transformation changes.

const hasExtra = (data: Partial<CardItemData>) => 'extra' in data;

export const affectsExtras = (
  transformation: LanguageDeckTransformation
): boolean =>
  (transformation.type === 'addCard' &&
    !isEmptyExtra(transformation.card.data.extra)) ||
  (transformation.type === 'updateCard' && hasExtra(transformation.data)) ||
  transformation.type === 'removeCard';

// An update of nothing but the extra leaves the deck file alone.
export const affectsDeck = (
  transformation: LanguageDeckTransformation
): boolean =>
  !(
    transformation.type === 'updateCard' &&
    Object.keys(transformation.data).every((key) => key === 'extra')
  );

export const applyExtrasTransformation = (
  extras: LanguageExtras,
  transformation: LanguageDeckTransformation
): LanguageExtras => {
  if (
    transformation.type === 'addCard' &&
    !isEmptyExtra(transformation.card.data.extra)
  ) {
    return setCardExtra(
      extras,
      transformation.card.id,
      transformation.card.data.extra
    );
  }

  if (transformation.type === 'updateCard' && hasExtra(transformation.data)) {
    return setCardExtra(extras, transformation.id, transformation.data.extra);
  }

  if (transformation.type === 'removeCard') {
    return setCardExtra(extras, transformation.id, undefined);
  }

  return extras;
};

export const applyExtrasTransformations = (
  extras: LanguageExtras,
  transformations: LanguageDeckTransformation[]
): LanguageExtras => transformations.reduce(applyExtrasTransformation, extras);
