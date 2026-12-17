import {
  aiAnalysisToItem,
  AiAnalysis,
  getAnalyseCacheFileName,
  isAiAnalysis,
  sanitizeAiAnalyseResult,
} from '@vocably/analyze';
import { parseJson } from '@vocably/api';
import { nodeFetchS3File } from '@vocably/lambda-shared';
import { BaseCardItem, CardExtra, GoogleLanguage } from '@vocably/model';
import { analysisItemToCard } from '@vocably/model-operations';
import { trimArticle } from '@vocably/sulna';

/**
 * The cache keys the analysis of a card may be stored under. The card source
 * may carry an article that `addArticle` put there, while the cache is keyed
 * by the bare headword, so the trimmed source is tried as well.
 */
export const getCandidateCacheKeys = (card: BaseCardItem): string[] => {
  const { language, source, partOfSpeech } = card.data;
  if (!language || !source || !partOfSpeech) {
    return [];
  }

  const sources = [source.trim(), trimArticle(language, source.trim()).source];

  return [
    ...new Set(
      sources
        .filter((s) => s.length > 0)
        .map((s) =>
          getAnalyseCacheFileName({
            sourceLanguage: language as GoogleLanguage,
            source: s,
            partOfSpeech,
          })
        )
    ),
  ];
};

/**
 * The extra a card made from the analysis would get.
 */
export const analysisToExtra = (
  card: BaseCardItem,
  aiAnalysis: AiAnalysis
): CardExtra | undefined => {
  const language = card.data.language as GoogleLanguage;
  const partOfSpeech = card.data.partOfSpeech;

  const analysisItem = aiAnalysisToItem({
    sourceLanguage: language,
    partOfSpeech,
    aiAnalysis: sanitizeAiAnalyseResult(language, partOfSpeech, aiAnalysis),
    translations: [],
  });

  return analysisItemToCard({ language, analysisItem }).extra;
};

export type CandidateExtraResult =
  | { found: false }
  | { found: true; extra: CardExtra | undefined };

export const getCandidateExtra = async (
  bucket: string,
  card: BaseCardItem
): Promise<CandidateExtraResult> => {
  for (const key of getCandidateCacheKeys(card)) {
    const fetchResult = await nodeFetchS3File(bucket, key);
    if (!fetchResult.success) {
      throw new Error(fetchResult.reason);
    }
    if (fetchResult.value === null) {
      continue;
    }

    const parseResult = parseJson(fetchResult.value);
    if (!parseResult.success || !isAiAnalysis(parseResult.value)) {
      continue;
    }

    return { found: true, extra: analysisToExtra(card, parseResult.value) };
  }

  return { found: false };
};
