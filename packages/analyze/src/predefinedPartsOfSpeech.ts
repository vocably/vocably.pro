import type { PartOfSpeech } from './getPartsOfSpeech';

// Words the AI can not be trusted to classify, e.g. the product name
// "vocably" which otherwise gets detected as an "-ly" adverb.
const predefinedPartsOfSpeech: Record<string, PartOfSpeech[]> = {
  vocably: [
    {
      headword: 'Vocably',
      partOfSpeech: 'proper noun',
      lemma: 'Vocably',
      lemmaPos: 'proper noun',
      exists: true,
    },
  ],
};

export const getPredefinedPartsOfSpeech = (
  source: string
): PartOfSpeech[] | undefined => {
  return predefinedPartsOfSpeech[source.trim().toLowerCase()];
};
