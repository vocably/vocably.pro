import { BaseCardItem } from '@vocably/model';
import { analysisToExtra, getCandidateCacheKeys } from './getCandidateExtra';
import { parseDeckKey } from './enrichDeck';

const card = (data: Partial<BaseCardItem['data']>): BaseCardItem => ({
  id: 'id',
  created: 0,
  data: {
    language: 'de',
    source: 'der Hund',
    definition: '',
    translation: '',
    partOfSpeech: 'noun',
    tags: [],
    interval: 0,
    repetition: 0,
    eFactor: 2.5,
    dueDate: 0,
    ...data,
  },
});

describe('getCandidateCacheKeys', () => {
  it('tries the source and the source without the article', () => {
    expect(getCandidateCacheKeys(card({}))).toEqual([
      'de/units-of-speech/der hund/noun.json',
      'de/units-of-speech/hund/noun.json',
    ]);
  });

  it('tries the source once when there is no article', () => {
    expect(
      getCandidateCacheKeys(
        card({ language: 'en', source: 'Run', partOfSpeech: 'verb' })
      )
    ).toEqual(['en/units-of-speech/run/verb.json']);
  });

  it('gives nothing without a part of speech', () => {
    expect(getCandidateCacheKeys(card({ partOfSpeech: '' }))).toEqual([]);
  });
});

describe('analysisToExtra', () => {
  it('takes the sanitized synonyms', () => {
    expect(
      analysisToExtra(
        card({ language: 'en', source: 'run', partOfSpeech: 'verb' }),
        {
          source: 'run',
          definitions: ['to move fast'],
          examples: [],
          lemma: 'run',
          lemmaPos: 'verb',
          synonyms: ['sprint', 'run', ' dash ', 'Sprint'],
          transcript: '',
          number: '',
        }
      )
    ).toEqual({ synonyms: ['sprint', 'dash'] });
  });

  it('gives no extra without synonyms', () => {
    expect(
      analysisToExtra(
        card({ language: 'en', source: 'run', partOfSpeech: 'verb' }),
        {
          source: 'run',
          definitions: [],
          examples: [],
          lemma: 'run',
          lemmaPos: 'verb',
          synonyms: [],
          transcript: '',
          number: '',
        }
      )
    ).toBeUndefined();
  });
});

describe('parseDeckKey', () => {
  it('parses deck keys only', () => {
    expect(parseDeckKey('user-1/languages/zh-TW')).toEqual({
      userId: 'user-1',
      language: 'zh-TW',
    });
    expect(parseDeckKey('user-1/files/x.json')).toBeNull();
    expect(parseDeckKey('user-1/languages/en/x')).toBeNull();
  });
});
