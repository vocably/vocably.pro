import { Cue, parseCues } from './cues';
import { CaptionTrack } from './protocol';

const retryDelay = 1500;

let cachedVideoId: string | null = null;
const cache = new Map<string, Promise<Cue[]>>();

const buildUrl = (
  track: CaptionTrack,
  token: Record<string, string>,
  translateTo?: string
): string => {
  const url = new URL(track.url);
  // The address comes from the page, so it can't be trusted.
  if (
    url.origin !== 'https://www.youtube.com' ||
    url.pathname !== '/api/timedtext'
  ) {
    throw new Error('Unexpected address of the subtitles');
  }

  Object.entries(token).forEach(([name, value]) =>
    url.searchParams.set(name, value)
  );
  url.searchParams.set('fmt', 'json3');
  if (translateTo) {
    url.searchParams.set('tlang', translateTo);
  }
  return url.toString();
};

const download = async (url: string): Promise<Cue[]> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Subtitles responded with ${response.status}`);
  }
  // The body is empty when the token isn't accepted.
  return parseCues(await response.json());
};

export const loadSubtitles = (
  videoId: string,
  track: CaptionTrack,
  token: Record<string, string>,
  translateTo?: string
): Promise<Cue[]> => {
  if (videoId !== cachedVideoId) {
    cache.clear();
    cachedVideoId = videoId;
  }

  const key = `${track.id}>${translateTo ?? ''}`;
  const cached = cache.get(key);
  if (cached) {
    return cached;
  }

  const load = async () => {
    const url = buildUrl(track, token, translateTo);
    try {
      return await download(url);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, retryDelay));
      return download(url);
    }
  };

  const loading = load();
  cache.set(key, loading);
  loading.catch(() => {
    if (cache.get(key) === loading) {
      cache.delete(key);
    }
  });
  return loading;
};
