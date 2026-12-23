export type TextSpan = {
  start: number;
  end: number;
};

type Segmenter = {
  segment: (
    text: string
  ) => Iterable<{ segment: string; index: number; isWordLike?: boolean }>;
};

// The built-in type isn't a part of the ES version this package is built with.
const SegmenterConstructor = (
  Intl as unknown as {
    Segmenter?: new (
      locale: undefined,
      options: { granularity: 'word' }
    ) => Segmenter;
  }
).Segmenter;

const segmenter = SegmenterConstructor
  ? new SegmenterConstructor(undefined, { granularity: 'word' })
  : null;

const getWordSegments = (text: string): TextSpan[] => {
  if (segmenter) {
    return [...segmenter.segment(text)]
      .filter(({ isWordLike }) => isWordLike)
      .map(({ segment, index }) => ({
        start: index,
        end: index + segment.length,
      }));
  }

  const wordRegexp = new RegExp(
    "[\\p{L}\\p{M}\\p{N}]+(?:['’][\\p{L}\\p{M}\\p{N}]+)*",
    'gu'
  );
  const words: TextSpan[] = [];
  let match: RegExpExecArray | null;
  while ((match = wordRegexp.exec(text))) {
    words.push({ start: match.index, end: match.index + match[0].length });
  }
  return words;
};

/**
 * Words of the text, including the ones that are written without spaces
 * in between (e.g. Chinese). Hyphenated words are considered to be one word.
 */
export const findWords = (text: string): TextSpan[] => {
  const words: TextSpan[] = [];

  getWordSegments(text).forEach((word) => {
    const previous = words[words.length - 1];
    if (
      previous &&
      /^[-\u2010\u2011]$/.test(text.slice(previous.end, word.start))
    ) {
      previous.end = word.end;
      return;
    }

    words.push(word);
  });

  return words;
};

const sentenceEndRegexp = new RegExp(
  '^["\'”’»)\\]」』）]*[\\u00a0\\u202f]?(?:[。！？｡]+|[.!?…．؟۔।]+(?![\\p{L}\\p{N}]))',
  'u'
);

/**
 * The length of the punctuation that ends a sentence
 * right at the beginning of the text.
 */
export const getSentenceEndLength = (text: string): number =>
  sentenceEndRegexp.exec(text)?.[0].length ?? 0;
