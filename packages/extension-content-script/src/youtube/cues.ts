export type Cue = {
  // Seconds
  start: number;
  end: number;
  text: string;
};

type Json3Event = {
  tStartMs?: number;
  dDurationMs?: number;
  aAppend?: number;
  segs?: { utf8?: string }[];
};

/**
 * Converts the subtitles in YouTube's `json3` format. The lines of generated
 * subtitles overlap, because two of them are displayed at a time. Here every
 * line lasts until the next one starts.
 */
export const parseCues = (json: { events?: Json3Event[] }): Cue[] => {
  const cues: Cue[] = [];

  (json.events ?? [])
    .filter(({ aAppend, segs }) => !aAppend && segs)
    .map(({ tStartMs = 0, dDurationMs = 0, segs = [] }) => ({
      start: tStartMs / 1000,
      end: (tStartMs + dDurationMs) / 1000,
      text: segs
        .map(({ utf8 }) => utf8 ?? '')
        .join('')
        .replace(/[\s\u200b]+/g, ' ')
        .trim(),
    }))
    .filter(({ text }) => text !== '')
    .sort((a, b) => a.start - b.start)
    .forEach((cue) => {
      const previous = cues[cues.length - 1];

      if (previous && previous.start === cue.start) {
        previous.text += ` ${cue.text}`;
        previous.end = Math.max(previous.end, cue.end);
        return;
      }

      if (previous) {
        previous.end = Math.min(previous.end, cue.start);
      }
      cues.push(cue);
    });

  return cues;
};

/**
 * The index of the last cue that has started by the time, or -1.
 */
export const findStartedCue = (cues: Cue[], time: number): number => {
  let low = 0;
  let high = cues.length - 1;

  while (low <= high) {
    const middle = Math.floor((low + high) / 2);
    if (cues[middle].start <= time) {
      low = middle + 1;
    } else {
      high = middle - 1;
    }
  }

  return high;
};

/**
 * The index of the cue that is spoken at the time, or -1.
 */
export const findCue = (cues: Cue[], time: number): number => {
  const index = findStartedCue(cues, time);
  return index !== -1 && time < cues[index].end ? index : -1;
};

/**
 * The index of the cue to display at the time, or -1. A cue stays until the
 * next one starts: the subtitle and the translation have gaps at different
 * moments, so they would blink out of sync. Only the last cue disappears.
 */
export const findDisplayedCue = (cues: Cue[], time: number): number => {
  const index = findStartedCue(cues, time);
  return index === cues.length - 1 ? findCue(cues, time) : index;
};

/**
 * The text of the cues that are mostly displayed together with the given one.
 * Tracks made by different people don't share the timing.
 */
export const getParallelText = (cues: Cue[], { start, end }: Cue): string => {
  const texts: string[] = [];

  for (
    let i = Math.max(findStartedCue(cues, start) - 1, 0);
    i < cues.length && cues[i].start < end;
    i++
  ) {
    const middle = (cues[i].start + cues[i].end) / 2;
    if (middle >= start && middle < end) {
      texts.push(cues[i].text);
    }
  }

  return texts.join(' ');
};
