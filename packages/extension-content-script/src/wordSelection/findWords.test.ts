import { findWords, getSentenceEndLength } from './findWords';

const words = (text: string) =>
  findWords(text).map(({ start, end }) => text.slice(start, end));

describe('findWords', () => {
  it('leaves punctuation out', () => {
    expect(words('“landen,')).toEqual(['landen']);
    expect(words('sturen.')).toEqual(['sturen']);
    expect(words(' - ')).toEqual([]);
  });

  it('keeps hyphenated words and words with apostrophes whole', () => {
    expect(words('Wit-Rusland')).toEqual(['Wit-Rusland']);
    expect(words("zo'n")).toEqual(["zo'n"]);
    expect(words('-In')).toEqual(['In']);
    expect(words('wolf--hond')).toEqual(['wolf', 'hond']);
  });

  it('splits text without spaces', () => {
    expect(words('我喜欢学习。').length).toBeGreaterThan(1);
    expect(words('我喜欢学习。').join('')).toEqual('我喜欢学习');
  });
});

describe('getSentenceEndLength', () => {
  it('finds the end of a sentence', () => {
    expect(getSentenceEndLength('. De')).toBe(1);
    expect(getSentenceEndLength('.')).toBe(1);
    expect(getSentenceEndLength('?! De')).toBe(2);
    expect(getSentenceEndLength('。我')).toBe(1);
    expect(getSentenceEndLength('). De')).toBe(2);
    expect(getSentenceEndLength('\u00a0! De')).toBe(2);
  });

  it('ignores everything else', () => {
    expect(getSentenceEndLength('')).toBe(0);
    expect(getSentenceEndLength(', maar')).toBe(0);
    expect(getSentenceEndLength(' De.')).toBe(0);
    expect(getSentenceEndLength('.com')).toBe(0);
    expect(getSentenceEndLength('" en')).toBe(0);
  });
});
