import { MAX_SYMBOLS_TO_BE_TRANSLATED } from '@vocably/model';
import { getSelection } from '../selection';
import {
  setWordSelectionStyles,
  wordSelectionShadowStyles,
  wordSelectionStyles,
} from '../styles';
import { LimitPosition } from './limitMessage';
import { createShadowStyles } from './shadowStyles';
import { getWordsBetween, joinWords } from './wordAtPoint';

const selectionShadowStyles = createShadowStyles(
  wordSelectionShadowStyles.selection
);
const cursorShadowStyles = createShadowStyles(wordSelectionShadowStyles.cursor);

/**
 * Selects the range. The document's selection is used, so the selected text
 * is available to everything that works with a regular selection.
 */
export const selectRange = (range: Range) => {
  const selection = window.getSelection();
  if (!selection) {
    return;
  }

  setWordSelectionStyles();
  document.documentElement.setAttribute(wordSelectionStyles.attribute, '');
  selectionShadowStyles.apply(range.startContainer.getRootNode());

  // Unlike addRange(), it's able to select text inside of a shadow root.
  selection.setBaseAndExtent(
    range.startContainer,
    range.startOffset,
    range.endContainer,
    range.endOffset
  );
};

const selectWithinLimit = (range: Range): boolean => {
  selectRange(range);
  const text = getSelection()?.toString().trim() ?? '';
  return text.length <= MAX_SYMBOLS_TO_BE_TRANSLATED;
};

/**
 * Selects the words from one to another. When the text is too long to be
 * translated, the selection stops at the last word that fits, and the position
 * of the character it stopped at is returned as well.
 */
export const selectWords = (
  from: Range,
  to: Range
): { range: Range; limitPosition: LimitPosition | null } => {
  const words = getWordsBetween(from, to, MAX_SYMBOLS_TO_BE_TRANSLATED);
  let fitting = from;
  let low = 0;
  let high = words.length - 1;
  // Most of the time everything fits, so start with the last word.
  let middle = high;

  while (low <= high) {
    const range = joinWords(from, words[middle]);
    if (range && selectWithinLimit(range)) {
      fitting = range;
      low = middle + 1;
    } else {
      high = middle - 1;
    }
    middle = Math.floor((low + high) / 2);
  }

  selectRange(fitting);

  if (high === words.length - 1) {
    return { range: fitting, limitPosition: null };
  }

  const isForward = from.compareBoundaryPoints(Range.START_TO_START, to) < 0;
  const lastCharacter = document.createRange();
  if (isForward) {
    lastCharacter.setStart(fitting.endContainer, fitting.endOffset - 1);
    lastCharacter.setEnd(fitting.endContainer, fitting.endOffset);
  } else {
    lastCharacter.setStart(fitting.startContainer, fitting.startOffset);
    lastCharacter.setEnd(fitting.startContainer, fitting.startOffset + 1);
  }

  return {
    range: fitting,
    limitPosition: {
      rect: lastCharacter.getBoundingClientRect(),
      isAbove: !isForward,
    },
  };
};

/**
 * CSS transitions don't apply to ::selection, but it takes its color from
 * a custom property of the element that contains the text, and that property
 * can be animated.
 */
export const animateSelection = (range: Range) => {
  const element = range.startContainer.parentElement;
  if (
    !element ||
    typeof element.animate !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  element.animate(
    [
      { [wordSelectionStyles.colorProperty]: 'transparent' },
      { [wordSelectionStyles.colorProperty]: wordSelectionStyles.color },
    ] as Keyframe[],
    { duration: wordSelectionStyles.duration, easing: 'ease-out' }
  );
};

/**
 * Shows that the word under the cursor can be clicked.
 */
export const setPointerCursor = (word: Range | null) => {
  document.documentElement.toggleAttribute(
    wordSelectionStyles.hoverAttribute,
    word !== null
  );

  if (word) {
    cursorShadowStyles.apply(word.startContainer.getRootNode());
  } else {
    cursorShadowStyles.remove();
  }
};

export const resetSelectionStyles = () => {
  document.documentElement.removeAttribute(wordSelectionStyles.attribute);
  selectionShadowStyles.remove();
};

/**
 * Remembers the current selection and the text cursor.
 * Returns the function that brings them back.
 */
export const saveSelection = (): (() => void) => {
  const selection = window.getSelection();
  const ranges: Range[] = [];
  for (let i = 0; i < (selection?.rangeCount ?? 0); i++) {
    ranges.push(selection!.getRangeAt(i).cloneRange());
  }

  const field = document.activeElement;
  const isField =
    field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement;
  const start = isField ? field.selectionStart : null;
  const end = isField ? field.selectionEnd : null;

  return () => {
    selection?.removeAllRanges();

    if (isField && document.activeElement === field && start !== null) {
      field.setSelectionRange(start, end);
      return;
    }

    ranges.forEach((range) => selection?.addRange(range));
  };
};
