import { isArray, isString } from 'lodash-es';

/**
 * Keeps the non-empty, unique synonyms that differ from the source.
 */
export const sanitizeSynonyms = (
  synonyms: unknown,
  source: string
): string[] => {
  if (!isArray(synonyms)) {
    return [];
  }

  const seen = new Set([source.trim().toLowerCase()]);

  return synonyms.filter(isString).reduce<string[]>((result, synonym) => {
    const trimmed = synonym.trim();
    const key = trimmed.toLowerCase();
    if (trimmed === '' || seen.has(key)) {
      return result;
    }
    seen.add(key);
    result.push(trimmed);
    return result;
  }, []);
};
