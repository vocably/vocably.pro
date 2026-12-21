import { YouTubeCounterKind } from '@vocably/extension-messages';
import { browserEnv } from './browserEnv';

type YouTubeCounters = Record<YouTubeCounterKind, number>;

// Local storage: the counters belong to this installation and
// are incremented too often for the sync storage write quota.
const storage = browserEnv.storage.local;
const storageKey = 'youtubeCounters';

const getYouTubeCounters = async (): Promise<YouTubeCounters> => {
  const storageResult = await storage.get([storageKey]);
  const stored: Partial<YouTubeCounters> = storageResult[storageKey] ?? {};

  return {
    opened: stored.opened ?? 0,
    translated: stored.translated ?? 0,
  };
};

// Increments are chained, so concurrent messages don't overwrite each other.
let queue: Promise<unknown> = Promise.resolve();

export const incrementYouTubeCounter = (
  kind: YouTubeCounterKind
): Promise<void> => {
  const increment = queue.then(async () => {
    const counters = await getYouTubeCounters();
    counters[kind] += 1;
    await storage.set({ [storageKey]: counters });
  });

  queue = increment.catch(() => {});

  return increment;
};

export const updateUninstallUrl = async (baseUrl: string): Promise<void> => {
  // Safari has no uninstall URL.
  if (typeof browserEnv.runtime.setUninstallURL !== 'function') {
    return;
  }

  const { opened, translated } = await getYouTubeCounters();
  const url = new URL(baseUrl);
  url.searchParams.set('y', String(opened));
  url.searchParams.set('ty', String(translated));

  await browserEnv.runtime.setUninstallURL(url.toString());
};
