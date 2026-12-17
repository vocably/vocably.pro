import { Analysis, Card, CardItemData } from '@vocably/model';
import { join } from '@vocably/sulna';
import { pick } from 'lodash-es';

export const makeCards = (
  analysis: Analysis
): (Card & Pick<CardItemData, 'extra'>)[] => {
  return analysis.items.map((item) => ({
    language: analysis.sourceLanguage,
    source: item.source,
    ipa: item.ipa ?? '',
    definition: join(item.definitions),
    example: join(item.examples ?? []),
    translation: item.translation,
    partOfSpeech: item.partOfSpeech ?? '',
    ...pick(item, [
      'g',
      'tense',
      'presentTenses',
      'pastTenses',
      'number',
      'pluralForm',
      'frequency',
    ]),
    // Mirrors analysisItemToCard from @vocably/model-operations
    ...(item.synonyms?.length ? { extra: { synonyms: item.synonyms } } : {}),
    tags: [],
  }));
};
