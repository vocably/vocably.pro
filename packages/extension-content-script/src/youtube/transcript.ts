import { t } from '@vocably/extension-content-ui/src/i18n';
import { enableDirectSelection } from '../wordSelection/directSelection';
import { Cue, getParallelText } from './cues';
import { createElement, createIcon, setText } from './dom';
import { youTubeClassNames } from './styles';

export type Transcript = {
  element: HTMLElement;
  setCues: (cues: Cue[], language: string) => void;
  setTranslation: (cues: Cue[]) => void;
  setCurrent: (index: number) => void;
};

type TranscriptOptions = {
  onSeek: (time: number) => void;
  onClose: () => void;
};

type Row = {
  element: HTMLElement;
  translation: HTMLElement;
};

const closeIconPaths = [
  'M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z',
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

export const createTranscript = ({
  onSeek,
  onClose,
}: TranscriptOptions): Transcript => {
  const element = createElement('section', youTubeClassNames.transcript);
  const header = createElement('header', youTubeClassNames.transcriptHeader);
  const title = createElement('span', '');
  const close = createElement('button', youTubeClassNames.transcriptClose);
  const list = createElement('div', youTubeClassNames.transcriptList);

  title.textContent = t('youtube.transcript');
  element.setAttribute('aria-label', t('youtube.transcript'));
  close.type = 'button';
  close.title = t('close_button.label');
  close.setAttribute('aria-label', t('close_button.label'));
  close.append(createIcon('0 0 24 24', closeIconPaths));
  close.addEventListener('click', onClose);
  header.append(title, close);
  element.append(header, list);

  let cues: Cue[] = [];
  let rows: Row[] = [];
  let current = -1;
  // Stops when the user scrolls away, and starts again
  // when the current line is back in sight.
  let isFollowing = true;

  const stopFollowing = () => {
    isFollowing = false;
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

  const follow = () => {
    const row = rows[current]?.element;
    if (!row) {
      return;
    }

    isFollowing = isFollowing || isInSight(row);
    if (isFollowing) {
      const rowRect = row.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();
      // Unlike scrollIntoView(), it doesn't scroll the page.
      list.scrollTop +=
        rowRect.top - listRect.top - (listRect.height - rowRect.height) / 2;
    }
  };

  const createRow = (cue: Cue, language: string): Row => {
    const row = createElement('div', youTubeClassNames.transcriptRow);
    const time = createElement('button', youTubeClassNames.transcriptTime);
    const text = createElement('div', youTubeClassNames.transcriptText);
    const translation = createElement(
      'div',
      youTubeClassNames.transcriptTranslation
    );

    time.type = 'button';
    time.textContent = formatTime(cue.start);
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

  return {
    element,
    setCues: (newCues, language) => {
      cues = newCues;
      rows = cues.map((cue) => createRow(cue, language));
      current = -1;
      isFollowing = true;
      list.replaceChildren(...rows.map((row) => row.element));
      list.scrollTop = 0;
    },
    setTranslation: (translationCues) => {
      rows.forEach(({ translation }, index) =>
        setText(translation, getParallelText(translationCues, cues[index]))
      );
    },
    setCurrent: (index) => {
      // The last line stays highlighted until the next one starts.
      if (index === current || index === -1) {
        return;
      }

      rows[current]?.element.removeAttribute('aria-current');
      current = index;
      rows[current]?.element.setAttribute('aria-current', 'true');
      follow();
    },
  };
};

/**
 * Puts the transcript next to the video, or under it
 * when the window is too narrow for the second column.
 */
export const mountTranscript = (element: HTMLElement) => {
  const secondary = document.querySelector<HTMLElement>(
    'ytd-watch-flexy #secondary-inner'
  );
  const container =
    secondary && secondary.offsetParent !== null
      ? secondary
      : document.querySelector<HTMLElement>('ytd-watch-flexy #below');

  if (container && element.parentElement !== container) {
    container.prepend(element);
  }
};
