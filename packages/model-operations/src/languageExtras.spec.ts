import { BaseLanguageDeck, LanguageDeck, SrsCard } from '@vocably/model';
import {
  getExtras,
  isEmptyExtra,
  mapLanguageExtras,
  mergeExtras,
  pruneExtras,
  setCardExtra,
  splitExtras,
} from './languageExtras';

const cardData = (source: string): SrsCard => ({
  language: 'nl',
  source,
  definition: '',
  translation: '',
  partOfSpeech: 'noun',
  tags: [],
  dueDate: 0,
  eFactor: 2.5,
  interval: 0,
  repetition: 0,
});

const baseDeck: BaseLanguageDeck = {
  language: 'nl',
  tags: [],
  settings: {},
  cards: [
    { id: 'c1', created: 1, data: cardData('huis') },
    { id: 'c2', created: 2, data: cardData('boom') },
  ],
};

const mergedDeck: LanguageDeck = {
  ...baseDeck,
  cards: [
    {
      id: 'c1',
      created: 1,
      data: { ...cardData('huis'), extra: { synonyms: ['woning'] } },
    },
    { id: 'c2', created: 2, data: cardData('boom') },
  ],
};

describe('languageExtras', () => {
  it('splits the extras out of a deck', () => {
    const { deck, extras } = splitExtras(mergedDeck);

    expect(deck).toEqual(baseDeck);
    expect(deck.cards.every((card) => !('extra' in card.data))).toBe(true);
    expect(extras).toEqual({
      cards: { c1: { extra: { synonyms: ['woning'] } } },
    });
  });

  it('merges the extras into a deck', () => {
    const merged = mergeExtras(baseDeck, {
      cards: {
        c1: { extra: { synonyms: ['woning'] } },
        removed: { extra: { sideA: 'A' } },
      },
    });

    expect(merged).toEqual(mergedDeck);
  });

  it('round-trips', () => {
    const { deck, extras } = splitExtras(mergedDeck);
    expect(mergeExtras(deck, extras)).toEqual(mergedDeck);
    expect(getExtras(mergedDeck)).toEqual(extras);
  });

  it('drops empty extras', () => {
    const { extras } = splitExtras({
      ...mergedDeck,
      cards: [{ id: 'c1', created: 1, data: { ...cardData('a'), extra: {} } }],
    });
    expect(extras).toEqual({ cards: {} });

    const merged = mergeExtras(baseDeck, { cards: { c1: { extra: {} } } });
    expect(merged).toEqual(baseDeck);
  });

  it('sets and clears the extra of a card', () => {
    const set = setCardExtra({ cards: {} }, 'c1', { sideB: 'B' });
    expect(set).toEqual({ cards: { c1: { extra: { sideB: 'B' } } } });
    expect(setCardExtra(set, 'c1', {})).toEqual({ cards: {} });
    expect(setCardExtra(set, 'c1', undefined)).toEqual({ cards: {} });
  });

  it('tells empty extras apart', () => {
    expect(isEmptyExtra(undefined)).toBe(true);
    expect(isEmptyExtra({})).toBe(true);
    expect(isEmptyExtra({ sideA: undefined })).toBe(true);
    expect(isEmptyExtra({ sideA: '' })).toBe(false);
  });

  it('prunes the extras of cards the deck does not have', () => {
    expect(
      pruneExtras(
        {
          cards: {
            c1: { extra: { sideA: 'A' } },
            removed: { extra: { sideB: 'B' } },
          },
        },
        baseDeck
      )
    ).toEqual({ cards: { c1: { extra: { sideA: 'A' } } } });
  });

  it('normalises the stored extras', () => {
    expect(mapLanguageExtras('')).toEqual({ cards: {} });
    expect(mapLanguageExtras(null)).toEqual({ cards: {} });
    expect(mapLanguageExtras({})).toEqual({ cards: {} });
    expect(mapLanguageExtras({ cards: [] })).toEqual({ cards: {} });
    expect(
      mapLanguageExtras({
        cards: {
          c1: { extra: { sideA: 'A' } },
          c2: {},
          c3: { extra: 'broken' },
        },
      })
    ).toEqual({ cards: { c1: { extra: { sideA: 'A' } } } });
  });
});
