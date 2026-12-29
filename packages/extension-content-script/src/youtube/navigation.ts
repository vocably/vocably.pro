import { Cue, findCue, findStartedCue } from './cues';

export type NavigationStep = -1 | 0 | 1;

const actions: Record<string, NavigationStep> = { KeyA: -1, KeyS: 0, KeyD: 1 };

// The video may stop slightly before the time it was asked for.
const tolerance = 0.05;

const isTyping = (event: KeyboardEvent): boolean => {
  const target = event.composedPath()[0];
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
};

/**
 * Which way to go from the current subtitle, or null
 * when the event isn't one of the shortcuts.
 */
export const getNavigationStep = (
  event: KeyboardEvent
): NavigationStep | null => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    isTyping(event)
  ) {
    return null;
  }

  // The physical key is the same in every keyboard layout.
  return actions[event.code] ?? null;
};

export const getStepTime = (
  cues: Cue[],
  time: number,
  step: NavigationStep
): number | null => {
  const current = findStartedCue(cues, time + tolerance);
  const index = Math.max(current + step, 0);
  return cues[index] ? cues[index].start + tolerance / 5 : null;
};

/**
 * Tells when to pause the video, once at the end of every subtitle.
 */
export const createAutoPause = () => {
  let armedCue: Cue | null = null;
  let previousTime = 0;

  return (cues: Cue[], time: number): boolean => {
    const hasJumped = time < previousTime || time - previousTime > 1;
    previousTime = time;

    if (armedCue && !hasJumped && time >= armedCue.end - tolerance) {
      armedCue = null;
      return true;
    }

    const cue = cues[findCue(cues, time)];
    // The end of the subtitle that was just resumed doesn't count.
    if (cue && time < cue.start + (cue.end - cue.start) * 0.7) {
      armedCue = cue;
    } else if (hasJumped) {
      armedCue = null;
    }

    return false;
  };
};
