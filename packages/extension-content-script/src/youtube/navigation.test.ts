import { createAutoPause, getStepTime } from './navigation';

const cues = [
  { start: 1, end: 3, text: 'a' },
  { start: 3, end: 5, text: 'b' },
  { start: 8, end: 9, text: 'c' },
];

describe('getStepTime', () => {
  it('goes from the current subtitle', () => {
    expect(getStepTime(cues, 4, -1)).toBeCloseTo(1.01);
    expect(getStepTime(cues, 4, 0)).toBeCloseTo(3.01);
    expect(getStepTime(cues, 4, 1)).toBeCloseTo(8.01);
  });

  it('stays within the subtitles', () => {
    expect(getStepTime(cues, 0, -1)).toBeCloseTo(1.01);
    expect(getStepTime(cues, 0, 1)).toBeCloseTo(1.01);
    expect(getStepTime(cues, 9, 1)).toBe(null);
  });
});

describe('createAutoPause', () => {
  const play = (times: number[]) => {
    const shouldPause = createAutoPause();
    return times.filter((time) => shouldPause(cues, time));
  };

  it('pauses once at the end of every subtitle', () => {
    expect(play([1, 2, 2.9, 2.96, 2.98, 3.01, 4, 4.96, 5.5])).toEqual([
      2.96, 4.96,
    ]);
  });

  it('does not pause after a jump', () => {
    expect(play([1, 8.98])).toEqual([]);
    expect(play([4, 1.2, 2.1, 2.97])).toEqual([2.97]);
  });
});
