import { sanitizeSynonyms } from './sanitizeSynonyms';

describe('sanitizeSynonyms', () => {
  it('returns an empty list for non-arrays', () => {
    expect(sanitizeSynonyms(undefined, 'house')).toEqual([]);
    expect(sanitizeSynonyms('home', 'house')).toEqual([]);
  });

  it('trims, drops empty values, non-strings, duplicates and the source', () => {
    expect(
      sanitizeSynonyms(
        [' home ', '', 'House', 42, 'dwelling', 'Home', null],
        'house'
      )
    ).toEqual(['home', 'dwelling']);
  });
});
