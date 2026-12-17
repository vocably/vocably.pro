import { CardExtra } from '@vocably/model';

const isEmptyValue = (value: unknown): boolean =>
  value === undefined ||
  value === null ||
  value === '' ||
  (Array.isArray(value) && value.length === 0);

/**
 * Adds the fields of `candidate` that `existing` lacks. Fields `existing`
 * already has are never changed, whatever their value.
 */
export const mergeMissingExtra = (
  existing: CardExtra | undefined,
  candidate: CardExtra | undefined
): { extra: CardExtra | undefined; changed: boolean } => {
  if (!candidate) {
    return { extra: existing, changed: false };
  }

  const extra: CardExtra = { ...existing };
  let changed = false;

  for (const [key, value] of Object.entries(candidate) as [
    keyof CardExtra,
    CardExtra[keyof CardExtra],
  ][]) {
    if (extra[key] !== undefined || isEmptyValue(value)) {
      continue;
    }
    (extra as Record<string, unknown>)[key] = value;
    changed = true;
  }

  return changed ? { extra, changed } : { extra: existing, changed: false };
};
