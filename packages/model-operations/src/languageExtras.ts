import {
  BaseLanguageDeck,
  CardExtra,
  LanguageDeck,
  LanguageExtras,
} from '@vocably/model';
import { isObject, omit } from 'lodash-es';

export const createEmptyLanguageExtras = (): LanguageExtras => ({ cards: {} });

// `undefined` and `{}` both mean "no extra": `undefined` can't survive JSON,
// so `{}` is how an extra is cleared.
export const isEmptyExtra = (extra: CardExtra | undefined): boolean =>
  !isObject(extra) ||
  Object.values(extra).every((value) => value === undefined);

// Normalises whatever the extras file holds.
export const mapLanguageExtras = (value: unknown): LanguageExtras => {
  const cards = isObject(value) ? (value as any).cards : undefined;
  if (!isObject(cards) || Array.isArray(cards)) {
    return createEmptyLanguageExtras();
  }

  const result: LanguageExtras = { cards: {} };
  for (const [id, entry] of Object.entries(cards)) {
    const extra = isObject(entry) ? (entry as any).extra : undefined;
    if (isObject(extra) && !isEmptyExtra(extra)) {
      result.cards[id] = { extra };
    }
  }
  return result;
};

export const setCardExtra = (
  extras: LanguageExtras,
  id: string,
  extra: CardExtra | undefined
): LanguageExtras => {
  const { [id]: _removed, ...cards } = extras.cards;
  if (isEmptyExtra(extra)) {
    return { ...extras, cards };
  }
  return { ...extras, cards: { ...cards, [id]: { extra } } };
};

// Takes the extras out of a deck: the deck goes to `/languages/${language}`,
// the extras to `/files/language-extras-${language}.json`.
export const splitExtras = (
  deck: LanguageDeck
): { deck: BaseLanguageDeck; extras: LanguageExtras } => {
  const extras = createEmptyLanguageExtras();

  const cards = deck.cards.map((card) => {
    if (!('extra' in card.data)) {
      return card;
    }

    const { extra } = card.data;
    if (!isEmptyExtra(extra)) {
      extras.cards[card.id] = { extra };
    }
    return { ...card, data: omit(card.data, 'extra') };
  });

  return { deck: { ...deck, cards }, extras };
};

// Puts the extras into the cards of a deck. Extras of cards the deck doesn't
// have are ignored; cards without an entry get no extra.
export const mergeExtras = (
  deck: BaseLanguageDeck,
  extras: LanguageExtras
): LanguageDeck => ({
  ...deck,
  cards: deck.cards.map((card) => {
    const data = omit(card.data, 'extra');
    const extra = extras.cards[card.id]?.extra;
    return isEmptyExtra(extra)
      ? { ...card, data }
      : { ...card, data: { ...data, extra } };
  }),
});

// The extras the cards of a deck hold.
export const getExtras = (deck: LanguageDeck): LanguageExtras =>
  splitExtras(deck).extras;

// Keeps only the extras of the cards the deck has, e.g. to drop the ones of
// cards removed by clients that don't know about extras.
export const pruneExtras = (
  extras: LanguageExtras,
  deck: BaseLanguageDeck
): LanguageExtras => {
  const ids = new Set(deck.cards.map((card) => card.id));
  const cards: LanguageExtras['cards'] = {};
  for (const [id, entry] of Object.entries(extras.cards)) {
    if (ids.has(id)) {
      cards[id] = entry;
    }
  }
  return { ...extras, cards };
};
