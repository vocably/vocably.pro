import { CaptionTrack } from './protocol';
import {
  findTrack,
  isSameLanguage,
  pickTrack,
  pickTranslation,
} from './tracks';

const track = (languageCode: string, isGenerated = false): CaptionTrack => ({
  id: `${isGenerated ? 'a' : ''}.${languageCode}`,
  url: '',
  name: languageCode,
  languageCode,
  isGenerated,
  isTranslatable: true,
});

const tracks = [
  track('en', true),
  track('en-GB'),
  track('pt-BR'),
  track('zh-Hans'),
  track('zh-TW'),
  track('iw'),
];

describe('isSameLanguage', () => {
  it('ignores regions but not the Chinese scripts', () => {
    expect(isSameLanguage('en', 'en-GB')).toBe(true);
    expect(isSameLanguage('he', 'iw')).toBe(true);
    expect(isSameLanguage('zh-TW', 'zh-Hant')).toBe(true);
    expect(isSameLanguage('zh', 'zh-Hans')).toBe(true);
    expect(isSameLanguage('zh', 'zh-TW')).toBe(false);
  });
});

describe('findTrack', () => {
  it('prefers tracks made by people', () => {
    expect(findTrack(tracks, 'en')?.id).toBe('.en-GB');
  });

  it('finds the languages YouTube calls differently', () => {
    expect(findTrack(tracks, 'zh')?.id).toBe('.zh-Hans');
    expect(findTrack(tracks, 'he')?.id).toBe('.iw');
    expect(findTrack(tracks, 'nl')).toBe(null);
  });
});

describe('pickTrack', () => {
  it('prefers the study language, then the default track', () => {
    expect(pickTrack(tracks, null, 'pt', 'a.en')?.id).toBe('.pt-BR');
    expect(pickTrack(tracks, null, 'nl', '.iw')?.id).toBe('.iw');
    expect(pickTrack(tracks, null, null, null)?.id).toBe('a.en');
    expect(pickTrack([], null, 'en', null)).toBe(null);
  });

  it('prefers the chosen track to the study language', () => {
    const chosen = { trackId: 'a.en', languageCode: 'en' };
    expect(pickTrack(tracks, chosen, 'pt', '.iw')?.id).toBe('a.en');
  });

  it('finds the chosen language when the track itself is missing', () => {
    const chosen = { trackId: '.en-US', languageCode: 'en-US' };
    expect(pickTrack(tracks, chosen, 'pt', '.iw')?.id).toBe('.en-GB');
  });

  it('ignores the choice when the video does not have the language', () => {
    const chosen = { trackId: '.nl', languageCode: 'nl' };
    expect(pickTrack(tracks, chosen, 'pt', '.iw')?.id).toBe('.pt-BR');
    expect(pickTrack(tracks, chosen, null, '.iw')?.id).toBe('.iw');
  });
});

describe('pickTranslation', () => {
  const main = track('en-GB');

  it('prefers a track made by people', () => {
    expect(pickTranslation(tracks, main, 'pt', ['pt'])).toEqual({
      track: track('pt-BR'),
    });
  });

  it('falls back to the machine translation', () => {
    expect(pickTranslation([main], main, 'zh-TW', ['zh-Hant'])).toEqual({
      track: main,
      translateTo: 'zh-Hant',
    });
  });

  it('is not available for the languages YouTube does not translate to', () => {
    expect(pickTranslation([main], main, 'co', ['ru'])).toBe(null);
  });
});
