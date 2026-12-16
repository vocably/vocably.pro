import { Collection } from '@vocably/crud';
import { AnalysisItem, CardItemData, TranslationCard } from '@vocably/model';
import { explode, join } from '@vocably/sulna';
import { merge } from 'lodash-es';
import { byCard, equalCards } from './compareCards';
import { analysisItemToCard } from './analysisItemToCard';

export const getCardCandidates = (
  collection: Collection<CardItemData>,
  cardCandidates: CardItemData[]
): TranslationCard[] => {
  return cardCandidates.map((card) => {
    const existingItem = collection.find(byCard(card));

    if (existingItem === undefined) {
      return {
        data: card,
      };
    }

    const merged = merge({ data: card }, existingItem);

    // lodash merges arrays index by index, which would mix the synonyms of the
    // saved card with the fresh ones. The saved ones win as a whole.
    const synonyms = existingItem.data.extra?.synonyms ?? card.extra?.synonyms;
    if (synonyms !== undefined) {
      merged.data.extra = { ...merged.data.extra, synonyms };
    }

    return merged;
  });
};

const combineSynonyms = (
  a: CardItemData,
  b: CardItemData
): Pick<CardItemData, 'extra'> => {
  const synonyms = [
    ...new Set([...(a.extra?.synonyms ?? []), ...(b.extra?.synonyms ?? [])]),
  ];

  if (synonyms.length === 0) {
    return {};
  }

  return { extra: { ...a.extra, synonyms } };
};

export const combineCards = (
  acc: CardItemData[],
  card: CardItemData
): CardItemData[] => {
  const existingIndex = acc.findIndex(equalCards(card));
  if (existingIndex === -1) {
    return [...acc, card];
  }

  return acc.map((existingCard, index) => {
    if (index !== existingIndex) {
      return existingCard;
    }

    return {
      ...existingCard,
      definition: join([
        ...explode(existingCard.definition),
        ...explode(card.definition),
      ]),
      ...combineSynonyms(existingCard, card),
    };
  });
};

type Payload = {
  collection: Collection<CardItemData>;
  analysisItems: AnalysisItem[];
  language: string;
};

export const createTranslationCards = ({
  collection,
  analysisItems,
  language,
}: Payload): TranslationCard[] => {
  return getCardCandidates(
    collection,
    analysisItems
      .map((analysisItem) =>
        analysisItemToCard({
          language,
          analysisItem,
        })
      )
      .reduce(combineCards, [])
  );
};
