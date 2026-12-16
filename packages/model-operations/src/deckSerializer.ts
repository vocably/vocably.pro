import { BaseCardItem, BaseLanguageDeck, CardItemData } from '@vocably/model';
import { buildTagMap } from './buildTagMap';

export type SerializedLanguageDeck = Omit<
  BaseLanguageDeck,
  'cards' | 'tags'
> & {
  cards: Array<
    Omit<BaseCardItem, 'data'> & {
      data: Omit<BaseCardItem['data'], 'tags'> & {
        tagIds?: string[];
      };
    }
  >;

  tags?: BaseLanguageDeck['tags'];
};

export const serializeDeck = (
  deck: BaseLanguageDeck
): SerializedLanguageDeck => {
  return {
    ...deck,
    cards: deck.cards.map((card) => {
      // A deck with extras is assignable to `BaseLanguageDeck`: the extras
      // never reach the deck file.
      const { tags, extra: _extra, ...data } = card.data as CardItemData;
      return {
        ...card,
        data: {
          ...data,
          tagIds: tags.map((tag) => tag.id),
        },
      };
    }),
  };
};

export const deserializeDeck = (
  serializedDeck: SerializedLanguageDeck
): BaseLanguageDeck => {
  const tagMap = buildTagMap(serializedDeck.tags ?? []);

  return {
    ...serializedDeck,
    cards: serializedDeck.cards.map((card) => {
      const {
        tagIds,
        extra: _extra,
        ...data
      } = card.data as typeof card.data & {
        extra?: unknown;
      };
      return {
        ...card,
        data: {
          ...data,
          tags: (tagIds ?? [])
            .filter((tagId) => tagMap[tagId])
            .map((tagId) => tagMap[tagId]),
        },
      };
    }),
    tags: serializedDeck.tags ?? [],
    settings: serializedDeck.settings ?? {},
  };
};
