import {
  findCue,
  findDisplayedCue,
  findStartedCue,
  getParallelText,
  parseCues,
} from './cues';

const cue = (start: number, end: number, text: string) => ({
  start,
  end,
  text,
});

describe('parseCues', () => {
  it('parses subtitles made by people', () => {
    expect(
      parseCues({
        events: [
          { tStartMs: 1360, dDurationMs: 1680, segs: [{ utf8: '[Music]' }] },
          {
            tStartMs: 22640,
            dDurationMs: 4320,
            segs: [{ utf8: 'You know the rules\nand so do I' }],
          },
        ],
      })
    ).toEqual([
      cue(1.36, 3.04, '[Music]'),
      cue(22.64, 26.96, 'You know the rules and so do I'),
    ]);
  });

  it('separates the overlapping lines of generated subtitles', () => {
    expect(
      parseCues({
        events: [
          { tStartMs: 0, dDurationMs: 904320 },
          {
            tStartMs: 7520,
            dDurationMs: 4360,
            segs: [{ utf8: 'this' }, { utf8: ' program' }],
          },
          {
            tStartMs: 8950,
            dDurationMs: 2930,
            aAppend: 1,
            segs: [{ utf8: '\n' }],
          },
          { tStartMs: 8960, dDurationMs: 5920, segs: [{ utf8: 'Stanford' }] },
        ],
      })
    ).toEqual([cue(7.52, 8.96, 'this program'), cue(8.96, 14.88, 'Stanford')]);
  });

  it('joins the lines that start together', () => {
    expect(
      parseCues({
        events: [
          { tStartMs: 1000, dDurationMs: 1000, segs: [{ utf8: '- Hi' }] },
          { tStartMs: 1000, dDurationMs: 2000, segs: [{ utf8: '- Hello' }] },
        ],
      })
    ).toEqual([cue(1, 3, '- Hi - Hello')]);
  });

  it('handles a file without events', () => {
    expect(parseCues({})).toEqual([]);
  });
});

describe('findCue', () => {
  const cues = [cue(1, 2, 'a'), cue(3, 4, 'b')];

  it('finds the displayed cue', () => {
    expect([0, 1, 1.9, 2, 3.5, 4].map((time) => findCue(cues, time))).toEqual([
      -1, 0, 0, -1, 1, -1,
    ]);
  });

  it('finds the started cue', () => {
    expect([0, 2.5, 9].map((time) => findStartedCue(cues, time))).toEqual([
      -1, 0, 1,
    ]);
  });
});

describe('findDisplayedCue', () => {
  it('keeps the cue until the next one, except for the last one', () => {
    const cues = [cue(1, 2, 'a'), cue(3, 4, 'b')];
    expect(
      [0, 1, 2, 2.9, 3, 4].map((time) => findDisplayedCue(cues, time))
    ).toEqual([-1, 0, 0, 0, 1, -1]);
    expect(findDisplayedCue([], 1)).toEqual(-1);
  });
});

describe('getParallelText', () => {
  it('takes the cues that are mostly displayed at the same time', () => {
    const cues = [
      cue(0, 1, 'a'),
      cue(1, 2, 'b'),
      cue(2, 3.2, 'c'),
      cue(4, 6, 'd'),
    ];
    expect(getParallelText(cues, cue(0.8, 3, 'x'))).toEqual('b c');
    expect(getParallelText(cues, cue(3.3, 4.5, 'x'))).toEqual('');
  });
});
