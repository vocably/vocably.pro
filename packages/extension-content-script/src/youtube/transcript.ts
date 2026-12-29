import { t } from '@vocably/extension-content-ui/src/i18n';
import { enableDirectSelection } from '../wordSelection/directSelection';
import { createScroller } from './animation';
import { Cue, getParallelText } from './cues';
import { createElement, createIcon, isolateButtonKeys, setText } from './dom';
import { youTubeClassNames } from './styles';

export type Transcript = {
  element: HTMLElement;
  setCues: (cues: Cue[], language: string) => void;
  setTranslation: (cues: Cue[]) => void;
  setCurrent: (index: number) => void;
  // Highlights the line and scrolls to it, even if the user has scrolled away.
  goTo: (index: number) => void;
  setExpanded: (isExpanded: boolean) => void;
};

type TranscriptOptions = {
  onSeek: (time: number) => void;
  onToggle: () => void;
};

type Row = {
  element: HTMLElement;
  translation: HTMLElement;
};

const chevronPaths = [
  'M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z',
];

export const formatTime = (seconds: number): string => {
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const rest = String(total % 60).padStart(2, '0');
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${rest}`
    : `${minutes}:${rest}`;
};

/**
 * An accordion: the header is always there and opens the list of subtitles.
 */
export const createTranscript = ({
  onSeek,
  onToggle,
}: TranscriptOptions): Transcript => {
  const element = createElement('section', youTubeClassNames.transcript);
  const header = createElement('button', youTubeClassNames.transcriptHeader);
  const title = createElement('span', '');
  const list = createElement('div', youTubeClassNames.transcriptList);

  header.type = 'button';
  header.append(title, createIcon('0 0 24 24', chevronPaths));
  header.addEventListener('click', onToggle);
  isolateButtonKeys(header);
  element.append(header, list);

  let cues: Cue[] = [];
  let translationCues: Cue[] = [];
  let language = '';
  let isExpanded = false;
  // Long videos have thousands of rows, so they wait for the first opening.
  let areRowsReady = false;
  let rows: Row[] = [];
  let current = -1;
  // Stops when the user scrolls away, and starts again
  // when the current line is back in sight.
  let isFollowing = true;
  const scroller = createScroller(list);

  const stopFollowing = () => {
    isFollowing = false;
    scroller.stop();
  };
  list.addEventListener('wheel', stopFollowing, { passive: true });
  list.addEventListener('touchmove', stopFollowing, { passive: true });
  list.addEventListener('pointerdown', (event) => {
    // The scrollbar
    if (event.target === list) {
      stopFollowing();
    }
  });

  const isInSight = (row: HTMLElement): boolean => {
    const rowRect = row.getBoundingClientRect();
    const listRect = list.getBoundingClientRect();
    return rowRect.top >= listRect.top && rowRect.bottom <= listRect.bottom;
  };

  const follow = (isSmooth: boolean) => {
    const row = rows[current]?.element;
    if (!row) {
      return;
    }

    isFollowing = isFollowing || isInSight(row);
    if (isFollowing) {
      const rowRect = row.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      // Unlike scrollIntoView(), it doesn't scroll the page.
      scroller.scrollTo(
        list.scrollTop +
          rowRect.top -
          listRect.top -
          (listRect.height - rowRect.height) / 2,
        isSmooth
      );
    }
  };

  const createRow = (cue: Cue): Row => {
    const row = createElement('div', youTubeClassNames.transcriptRow);
    const time = createElement('button', youTubeClassNames.transcriptTime);
    const timeLabel = createElement(
      'span',
      youTubeClassNames.transcriptTimeLabel
    );
    const text = createElement('div', youTubeClassNames.transcriptText);
    const translation = createElement(
      'div',
      youTubeClassNames.transcriptTranslation
    );

    time.type = 'button';
    timeLabel.textContent = formatTime(cue.start);
    time.append(timeLabel);
    time.addEventListener('click', () => {
      isFollowing = true;
      onSeek(cue.start);
    });
    text.dir = 'auto';
    text.lang = language;
    text.textContent = cue.text;
    enableDirectSelection(text);
    translation.dir = 'auto';
    row.append(time, text, translation);

    return { element: row, translation };
  };

  const renderTranslation = () => {
    rows.forEach(({ translation }, index) =>
      setText(translation, getParallelText(translationCues, cues[index]))
    );
  };

  const renderRows = () => {
    areRowsReady = isExpanded;
    rows = isExpanded ? cues.map(createRow) : [];
    scroller.stop();
    list.replaceChildren(...rows.map((row) => row.element));
    list.scrollTop = 0;
    renderTranslation();
    rows[current]?.element.setAttribute('aria-current', 'true');
  };

  const highlight = (index: number) => {
    rows[current]?.element.removeAttribute('aria-current');
    current = index;
    rows[current]?.element.setAttribute('aria-current', 'true');
  };

  return {
    element,
    setCues: (newCues, newLanguage) => {
      cues = newCues;
      language = newLanguage;
      current = -1;
      isFollowing = true;
      renderRows();
    },
    setTranslation: (newTranslationCues) => {
      translationCues = newTranslationCues;
      renderTranslation();
    },
    setExpanded: (newIsExpanded) => {
      // The interface language may have changed.
      setText(title, t('youtube.transcript'));
      element.setAttribute('aria-label', t('youtube.transcript'));
      header.setAttribute('aria-expanded', String(newIsExpanded));

      if (newIsExpanded === isExpanded) {
        return;
      }

      isExpanded = newIsExpanded;
      if (isExpanded) {
        if (!areRowsReady) {
          renderRows();
        }
        isFollowing = true;
        follow(false);
      }
    },
    setCurrent: (index) => {
      // The last line stays highlighted until the next one starts.
      if (index === current || index === -1) {
        return;
      }

      // There is nowhere to scroll from when the transcript is new.
      const isSmooth = current !== -1;
      highlight(index);
      follow(isSmooth);
    },
    goTo: (index) => {
      highlight(index);
      isFollowing = true;
      if (index === -1) {
        scroller.scrollTo(0, true);
      } else {
        follow(true);
      }
    },
  };
};

/**
 * Puts the transcript right above the related videos, wherever they are:
 * they move under the video when the window is narrow.
 */
export const mountTranscript = (element: HTMLElement) => {
  const related = document.querySelector<HTMLElement>(
    'ytd-watch-flexy #related'
  );

  if (related && related.offsetParent !== null) {
    if (element.parentElement !== related.parentElement) {
      related.before(element);
    }
    return;
  }

  const below = document.querySelector<HTMLElement>('ytd-watch-flexy #below');
  if (below && element.parentElement !== below) {
    below.prepend(element);
  }
};
