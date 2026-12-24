import { api } from './api';
import { isDirectSelection } from './wordSelection/directSelection';
import {
  animateSelection,
  resetSelectionStyles,
  saveSelection,
  selectRange,
  selectWords,
  setPointerCursor,
} from './wordSelection/highlight';
import {
  hideLimitMessage,
  scheduleHideLimitMessage,
  showLimitMessage,
} from './wordSelection/limitMessage';
import {
  getWordAtPoint,
  isInsidePopup,
  isSameRange,
  joinWords,
  Point,
} from './wordSelection/wordAtPoint';

const limitMessageDelay = 1000;

type WordSelectionOptions = {
  onStart: (word: Range) => void;
  onSelect: (range: Range | null) => Promise<void>;
};

const isAltOnly = (event: MouseEvent | KeyboardEvent): boolean =>
  event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;

const isActivated = (event: MouseEvent): boolean =>
  isAltOnly(event) ||
  (!event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.shiftKey &&
    isDirectSelection(event.composedPath()[0] as Node));

const isTyping = (): boolean => {
  const element = document.activeElement;
  return (
    element instanceof HTMLElement &&
    (element.isContentEditable ||
      ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName))
  );
};

/**
 * While Alt (Option) is pressed, the word under the cursor gets selected.
 * A click translates it, and a drag translates all the words on its way.
 * Some elements don't need Alt, see `enableDirectSelection`.
 */
export const initWordSelection = ({
  onStart,
  onSelect,
}: WordSelectionOptions) => {
  let pointer: Point | null = null;
  let hoveredWord: Range | null = null;
  // The word the drag was started from.
  let draggedWord: Range | null = null;
  // The word the drag has reached.
  let reachedWord: Range | null = null;
  let draggedRange: Range | null = null;
  let restoreSelection: (() => void) | null = null;
  // The selection made by a click or a drag stays after Alt is released.
  let ownSelection: Range | null = null;
  // The page shouldn't react to the mouse events of a click or a drag.
  let isGestureHandled = false;
  // Alt was used for something else, like a keyboard shortcut.
  let isSuspended = false;
  // The selection has to stay intact until the popup is there.
  let isTranslating = false;
  // An updated extension leaves the old content script on the page.
  let isDisconnected = false;

  const checkConnection = async (): Promise<boolean> => {
    try {
      await api.ping();
      return true;
    } catch {
      isDisconnected = true;
      cancelHover();
      return false;
    }
  };

  const saveCurrentSelection = (isPopupOpen: boolean): (() => void) => {
    const range = ownSelection;

    if (!range) {
      return saveSelection();
    }

    // The word the popup was opened for stays selected while it's open.
    return isPopupOpen
      ? () => {
          selectRange(range);
          ownSelection = range;
        }
      : () => window.getSelection()?.removeAllRanges();
  };

  const cancelHover = () => {
    hoveredWord = null;
    setPointerCursor(null);

    if (!restoreSelection) {
      return;
    }

    resetSelectionStyles();
    restoreSelection();
    restoreSelection = null;
  };

  const hover = (point: Point) => {
    if (isDisconnected || isSuspended || isTranslating) {
      return;
    }

    const word = getWordAtPoint(point);
    const popup = [...document.querySelectorAll('vocably-popup')].pop();

    // Only the text of the last popup is available while it's open. Its overlay
    // doesn't cover everything else right away, so it has to be checked.
    if (!word || (popup && !isInsidePopup(word, popup))) {
      cancelHover();
      return;
    }

    if (isSameRange(word, hoveredWord)) {
      return;
    }

    if (!restoreSelection) {
      restoreSelection = saveCurrentSelection(popup !== undefined);
      ownSelection = null;
      checkConnection();
    }

    hoveredWord = word;
    selectRange(word);
    animateSelection(word);
    setPointerCursor(word);
  };

  const drag = (point: Point) => {
    const word = getWordAtPoint(point, { isNearest: true });

    if (
      !word ||
      !draggedWord ||
      isSameRange(word, reachedWord) ||
      // Words of different trees can't be selected together.
      !joinWords(draggedWord, word)
    ) {
      return;
    }

    reachedWord = word;
    const { range, limitPosition } = selectWords(draggedWord, word);
    draggedRange = range;
    if (limitPosition) {
      // The settings aren't available when the extension is disconnected.
      showLimitMessage(limitPosition).catch(() => {});
    } else {
      hideLimitMessage();
    }
  };

  const stopEvent = (event: Event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  const finishDrag = () => {
    // Leaves some time to read the message after a quick drag.
    scheduleHideLimitMessage(limitMessageDelay);
    draggedWord = null;
    reachedWord = null;
    hoveredWord = null;
    restoreSelection = null;
    ownSelection = draggedRange;
    draggedRange = null;
    setPointerCursor(null);
  };

  const onMouseMove = (event: MouseEvent) => {
    pointer = { x: event.clientX, y: event.clientY };

    if (draggedWord) {
      if (event.buttons & 1) {
        event.stopImmediatePropagation();
        drag(pointer);
        return;
      }

      // The button was released outside of the window.
      finishDrag();
    }

    if (!isActivated(event)) {
      isSuspended = false;
      cancelHover();
      return;
    }

    if (event.buttons === 0) {
      hover(pointer);
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    isGestureHandled = false;

    if (
      event.button !== 0 ||
      !isActivated(event) ||
      (event.pointerType !== 'mouse' && isAltOnly(event))
    ) {
      return;
    }

    pointer = { x: event.clientX, y: event.clientY };
    hover(pointer);

    if (hoveredWord) {
      isGestureHandled = true;
      // Prevented pointer events don't produce mouse events.
      event.stopImmediatePropagation();
    }
  };

  const onMouseDown = (event: MouseEvent) => {
    if (isGestureHandled && hoveredWord) {
      stopEvent(event);
      draggedWord = hoveredWord;
      reachedWord = hoveredWord;
      draggedRange = hoveredWord;
      onStart(hoveredWord);
      return;
    }

    const isPopupEvent = event
      .composedPath()
      .some((node) => (node as Element).tagName === 'VOCABLY-POPUP');

    if (!ownSelection || isPopupEvent || event.button !== 0 || event.shiftKey) {
      return;
    }

    // Browsers keep the selection when a selected link or a button is clicked,
    // which would translate it once again.
    ownSelection = null;
    resetSelectionStyles();
    window.getSelection()?.removeAllRanges();
  };

  const onMouseUp = async (event: MouseEvent) => {
    if (!draggedWord || event.button !== 0) {
      return;
    }

    stopEvent(event);
    drag({ x: event.clientX, y: event.clientY });
    finishDrag();

    isTranslating = true;
    try {
      if (await checkConnection()) {
        await onSelect(ownSelection);
      }
    } finally {
      isTranslating = false;
    }
  };

  const onPointerUp = (event: PointerEvent) => {
    if (isGestureHandled) {
      event.stopImmediatePropagation();
    }
  };

  // Alt + click on a link downloads it.
  const onClick = (event: MouseEvent) => {
    // The clicks made with the keyboard or by scripts have no details.
    if (isGestureHandled && event.detail > 0) {
      stopEvent(event);
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Alt') {
      if (event.altKey && !draggedWord) {
        isSuspended = true;
        cancelHover();
      }
      return;
    }

    // Alt is a part of typing in some of the keyboard layouts,
    // so wait for the mouse to move.
    if (!event.repeat && isAltOnly(event) && pointer && !isTyping()) {
      hover(pointer);
    }
  };

  const onKeyUp = (event: KeyboardEvent) => {
    if (event.key !== 'Alt') {
      return;
    }

    isSuspended = false;

    if (hoveredWord || isGestureHandled) {
      // Releasing Alt moves the focus to the browser's menu on Windows.
      event.preventDefault();
    }

    if (
      !draggedWord &&
      !isDirectSelection(hoveredWord?.startContainer ?? null)
    ) {
      cancelHover();
    }
  };

  const onScroll = () => {
    if (!pointer) {
      return;
    }

    if (draggedWord) {
      drag(pointer);
    } else if (hoveredWord) {
      hover(pointer);
    }
  };

  const onLeave = () => {
    pointer = null;
    if (!draggedWord) {
      cancelHover();
    }
  };

  const onBlur = () => {
    isSuspended = false;
    if (draggedWord) {
      finishDrag();
    } else {
      cancelHover();
    }
  };

  /**
   * Has to be called when the text of an element with the direct selection
   * changes, because the word under a still cursor is a different one now.
   */
  const refresh = () => {
    if (!pointer || draggedWord || isTranslating) {
      return;
    }

    if (isDirectSelection(document.elementFromPoint(pointer.x, pointer.y))) {
      hoveredWord = null;
      hover(pointer);
    } else if (isDirectSelection(hoveredWord?.startContainer ?? null)) {
      cancelHover();
    }
  };

  // The events are caught before they reach the page.
  window.addEventListener('mousemove', onMouseMove, true);
  window.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointerup', onPointerUp, true);
  window.addEventListener('mousedown', onMouseDown, true);
  window.addEventListener('mouseup', onMouseUp, true);
  window.addEventListener('click', onClick, true);
  window.addEventListener('dblclick', onClick, true);
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('scroll', onScroll, { capture: true, passive: true });
  window.addEventListener('blur', onBlur);
  document.documentElement.addEventListener('mouseleave', onLeave);

  return { refresh };
};
