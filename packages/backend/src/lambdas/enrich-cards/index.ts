import { Context } from 'aws-lambda';
import {
  Buckets,
  emptyStats,
  enrichDeck,
  parseDeckKey,
  Stats,
} from './enrichDeck';
import { getText, listKeys, putJson } from './s3';

// Run by hand with scripts/enrich-cards.mts. Walks every deck of every user
// and adds to the language extras what the cached units of speech have and
// the extras lack. Existing extra fields are never changed.
//
// The progress is saved after each deck, so a call that stops (on purpose,
// before the time runs out, or by a timeout) is continued by the next one.

export type EnrichCardsEvent = {
  restart?: boolean;
  dryRun?: boolean;
};

export type EnrichCardsResult = {
  done: boolean;
  startAfter: string | null;
  stats: Stats;
};

type Progress = {
  startAfter: string | null;
  done: boolean;
  stats: Stats;
};

const PROGRESS_KEY = 'enrich-cards/progress.json';
const DRY_RUN_PROGRESS_KEY = 'enrich-cards/progress-dry-run.json';
const TIME_RESERVE_MS = 60_000;

const getBuckets = (): Buckets => ({
  cards: process.env.CARDS_BUCKET as string,
  userFiles: process.env.USER_FILES_BUCKET as string,
  unitsOfSpeech: process.env.UNITS_OF_SPEECH_BUCKET as string,
});

const progressBucket = () => process.env.CARDS_BACKUP_BUCKET as string;

const newProgress = (): Progress => ({
  startAfter: null,
  done: false,
  stats: emptyStats(),
});

const loadProgress = async (key: string): Promise<Progress> => {
  const file = await getText(progressBucket(), key);
  if (file === null) {
    return newProgress();
  }
  const progress = JSON.parse(file.body) as Progress;
  return {
    ...newProgress(),
    ...progress,
    stats: { ...emptyStats(), ...progress.stats },
  };
};

const saveProgress = (key: string, progress: Progress) =>
  putJson(progressBucket(), key, progress);

export const enrichCards = async (
  event: EnrichCardsEvent,
  context: Context
): Promise<EnrichCardsResult> => {
  const dryRun = event?.dryRun === true;
  const progressKey = dryRun ? DRY_RUN_PROGRESS_KEY : PROGRESS_KEY;
  const buckets = getBuckets();

  const progress = event?.restart
    ? newProgress()
    : await loadProgress(progressKey);

  const result = (): EnrichCardsResult => ({
    done: progress.done,
    startAfter: progress.startAfter,
    stats: progress.stats,
  });

  if (progress.done) {
    console.log('Already done. Pass restart to start over.');
    return result();
  }

  console.log(`Starting after ${progress.startAfter ?? 'the beginning'}`);

  let continuationToken: string | undefined;
  do {
    const page = await listKeys(
      buckets.cards,
      progress.startAfter ?? undefined,
      continuationToken
    );
    continuationToken = page.nextToken;

    for (const key of page.keys) {
      if (!parseDeckKey(key)) {
        continue;
      }

      if (context.getRemainingTimeInMillis() < TIME_RESERVE_MS) {
        await saveProgress(progressKey, progress);
        console.log('Out of time', result());
        return result();
      }

      try {
        await enrichDeck(buckets, key, progress.stats, dryRun);
      } catch (e) {
        console.error(`Failed to enrich ${key}`, e);
        progress.stats.failedDecks++;
      }

      progress.startAfter = key;
      await saveProgress(progressKey, progress);
    }
  } while (continuationToken);

  progress.done = true;
  await saveProgress(progressKey, progress);
  console.log('Done', result());
  return result();
};

exports.enrichCards = enrichCards;
