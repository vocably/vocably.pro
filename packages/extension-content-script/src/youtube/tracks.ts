import { YouTubeSettings } from '@vocably/extension-messages';
import { GoogleLanguage } from '@vocably/model';
import { CaptionTrack } from './protocol';

// The languages YouTube has different codes for.
const youTubeCodes: Partial<Record<GoogleLanguage, string>> = {
  zh: 'zh-Hans',
  'zh-TW': 'zh-Hant',
  he: 'iw',
  tl: 'fil',
  hyw: 'hy',
  'en-GB': 'en',
};

const traditionalChinese = /^zh-(hant|tw|hk|mo)/;

const aliases: Record<string, string> = {
  iw: 'he',
  fil: 'tl',
  nb: 'no',
  hyw: 'hy',
};

/**
 * Reduces a code to what makes two languages different for a reader: regional
 * variants are the same language, but the Chinese scripts are not.
 */
const normalize = (code: string): string => {
  const lowerCased = code.toLowerCase();
  if (traditionalChinese.test(lowerCased)) {
    return 'zh-hant';
  }

  const [language] = lowerCased.split('-');
  return aliases[language] ?? language;
};

export const isSameLanguage = (a: string, b: string): boolean =>
  normalize(a) === normalize(b);

export const toYouTubeLanguage = (language: GoogleLanguage): string =>
  youTubeCodes[language] ?? language;

/**
 * Tracks made by people are preferred to the generated ones, and the ones of
 * the very same regional variant are preferred to the others.
 */
export const findTrack = (
  tracks: CaptionTrack[],
  language: string
): CaptionTrack | null =>
  tracks
    .filter(({ languageCode }) => isSameLanguage(languageCode, language))
    .sort(
      (a, b) =>
        Number(a.isGenerated) - Number(b.isGenerated) ||
        Number(b.languageCode === language) -
          Number(a.languageCode === language)
    )[0] ?? null;

/**
 * What the user chose last wins, even if it was on another video.
 */
export const pickTrack = (
  tracks: CaptionTrack[],
  chosen: YouTubeSettings['subtitles'],
  studyLanguage: GoogleLanguage | null,
  defaultTrackId: string | null
): CaptionTrack | null =>
  (chosen &&
    (tracks.find(({ id }) => id === chosen.trackId) ??
      findTrack(tracks, chosen.languageCode))) ||
  (studyLanguage && findTrack(tracks, studyLanguage)) ||
  tracks.find(({ id }) => id === defaultTrackId) ||
  tracks[0] ||
  null;

export type TranslationSource = {
  track: CaptionTrack;
  // The language to translate the track to.
  translateTo?: string;
};

/**
 * Where to get the parallel translation from. Null when it isn't available.
 */
export const pickTranslation = (
  tracks: CaptionTrack[],
  mainTrack: CaptionTrack,
  language: GoogleLanguage,
  translationLanguages: string[]
): TranslationSource | null => {
  const track = findTrack(tracks, language);
  if (track && !track.isGenerated) {
    return { track };
  }

  const translateTo = toYouTubeLanguage(language);
  return mainTrack.isTranslatable && translationLanguages.includes(translateTo)
    ? { track: mainTrack, translateTo }
    : null;
};
