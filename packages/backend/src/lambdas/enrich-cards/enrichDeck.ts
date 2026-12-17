import { BaseCardItem, BaseLanguageDeck, CardExtra } from '@vocably/model';
import { mapLanguageExtras, setCardExtra } from '@vocably/model-operations';
import { getCandidateExtra } from './getCandidateExtra';
import { mergeMissingExtra } from './mergeMissingExtra';
import { getText, isPreconditionFailed, putJson } from './s3';

export type Buckets = {
  cards: string;
  userFiles: string;
  unitsOfSpeech: string;
};

export type Stats = {
  decks: number;
  cards: number;
  cardsEnriched: number;
  cacheMisses: number;
  writeConflicts: number;
  failedDecks: number;
};

export const emptyStats = (): Stats => ({
  decks: 0,
  cards: 0,
  cardsEnriched: 0,
  cacheMisses: 0,
  writeConflicts: 0,
  failedDecks: 0,
});

const CONCURRENCY = 20;
const MAX_WRITE_ATTEMPTS = 3;

// `{userId}/languages/{language}`
export const parseDeckKey = (
  key: string
): { userId: string; language: string } | null => {
  const match = key.match(/^([^/]+)\/languages\/([^/]+)$/);
  return match ? { userId: match[1], language: match[2] } : null;
};

export const getExtrasKey = (userId: string, language: string) =>
  `${userId}/files/language-extras-${language}.json`;

const mapWithConcurrency = async <T, R>(
  items: T[],
  limit: number,
  fn: (item: T) => Promise<R>
): Promise<R[]> => {
  const results: R[] = new Array(items.length);
  let index = 0;
  const worker = async () => {
    while (index < items.length) {
      const current = index++;
      results[current] = await fn(items[current]);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, worker)
  );
  return results;
};

const isDeck = (value: any): value is BaseLanguageDeck =>
  value && typeof value === 'object' && Array.isArray(value.cards);

export const enrichDeck = async (
  buckets: Buckets,
  deckKey: string,
  stats: Stats,
  dryRun: boolean
): Promise<void> => {
  const parsedKey = parseDeckKey(deckKey);
  if (!parsedKey) {
    return;
  }

  const deckFile = await getText(buckets.cards, deckKey);
  if (deckFile === null) {
    return;
  }

  let deck: unknown;
  try {
    deck = JSON.parse(deckFile.body);
  } catch {
    console.error(`Unable to parse the deck ${deckKey}`);
    stats.failedDecks++;
    return;
  }

  if (!isDeck(deck)) {
    console.error(`${deckKey} is not a deck`);
    stats.failedDecks++;
    return;
  }

  stats.decks++;
  stats.cards += deck.cards.length;

  const candidates = await mapWithConcurrency(
    deck.cards as BaseCardItem[],
    CONCURRENCY,
    async (card) => ({
      id: card.id,
      result: await getCandidateExtra(buckets.unitsOfSpeech, card),
    })
  );

  const candidateExtras: Record<string, CardExtra> = {};
  for (const { id, result } of candidates) {
    if (!result.found) {
      stats.cacheMisses++;
      continue;
    }
    if (result.extra) {
      candidateExtras[id] = result.extra;
    }
  }

  if (Object.keys(candidateExtras).length === 0) {
    return;
  }

  const extrasKey = getExtrasKey(parsedKey.userId, parsedKey.language);

  for (let attempt = 1; attempt <= MAX_WRITE_ATTEMPTS; attempt++) {
    const extrasFile = await getText(buckets.userFiles, extrasKey);

    let rawExtras: unknown = {};
    if (extrasFile !== null && extrasFile.body.length > 0) {
      try {
        rawExtras = JSON.parse(extrasFile.body);
      } catch {
        console.error(`Unable to parse ${extrasKey}, skipping`);
        stats.failedDecks++;
        return;
      }
    }

    let extras = mapLanguageExtras(rawExtras);
    let enriched = 0;
    for (const [id, candidate] of Object.entries(candidateExtras)) {
      const { extra, changed } = mergeMissingExtra(
        extras.cards[id]?.extra,
        candidate
      );
      if (changed) {
        extras = setCardExtra(extras, id, extra);
        enriched++;
      }
    }

    if (enriched === 0) {
      return;
    }

    if (dryRun) {
      stats.cardsEnriched += enriched;
      console.log(`[dry run] ${extrasKey}: ${enriched} cards`);
      return;
    }

    try {
      await putJson(
        buckets.userFiles,
        extrasKey,
        extras,
        extrasFile?.etag ? { IfMatch: extrasFile.etag } : { IfNoneMatch: '*' }
      );
      stats.cardsEnriched += enriched;
      console.log(`${extrasKey}: ${enriched} cards`);
      return;
    } catch (e) {
      if (!isPreconditionFailed(e)) {
        throw e;
      }
      stats.writeConflicts++;
      console.log(`${extrasKey}: changed meanwhile, attempt ${attempt}`);
    }
  }

  console.error(`${extrasKey}: gave up after ${MAX_WRITE_ATTEMPTS} conflicts`);
  stats.failedDecks++;
};
