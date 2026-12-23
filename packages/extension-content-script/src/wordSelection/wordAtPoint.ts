import { findWords, getSentenceEndLength } from './findWords';

export type Point = {
  x: number;
  y: number;
};

type TextPosition = {
  node: Text;
  offset: number;
};

type TextPiece = {
  node: Text;
  start: number;
  end: number;
};

// Texts without spaces are only looked at this far around the cursor.
const maxLookAround = 100;

const maxSentenceEndLength = 10;

const ownElements = ['VOCABLY-BUTTON', 'VOCABLY-MOBILE-BUTTON'];

const isText = (node: Node | null): node is Text =>
  node?.nodeType === Node.TEXT_NODE;

const isElement = (node: Node | null): node is Element =>
  node?.nodeType === Node.ELEMENT_NODE;

/**
 * The next (or the previous) text of the same line of text, or null when
 * something visually separates it, like a block boundary or an image.
 */
const getAdjacentText = (node: Node, isForward: boolean): Text | null => {
  const isSeparator = (element: Element) =>
    /^(br|wbr|img|svg|video|canvas|input|textarea|select|button|sup|sub)$/i.test(
      element.tagName
    ) || !['inline', 'contents'].includes(getComputedStyle(element).display);

  let current: Node = node;

  while (true) {
    let next: Node | null = isForward
      ? current.nextSibling
      : current.previousSibling;

    while (!next) {
      const parent: Node | null = current.parentNode;
      if (!isElement(parent) || isSeparator(parent)) {
        return null;
      }
      current = parent;
      next = isForward ? current.nextSibling : current.previousSibling;
    }

    while (isElement(next)) {
      if (getComputedStyle(next).display === 'none') {
        break;
      }

      if (isSeparator(next)) {
        return null;
      }

      const child: Node | null = isForward ? next.firstChild : next.lastChild;
      if (!child) {
        break;
      }
      next = child;
    }

    if (!next) {
      return null;
    }

    if (isText(next) && next.data !== '') {
      return next;
    }

    current = next;
  }
};

const readForward = (
  position: TextPosition,
  maxLength: number,
  stopAtSpace: boolean
): TextPiece[] => {
  const pieces: TextPiece[] = [];
  let node: Text | null = position.node;
  let start = position.offset;
  let rest = maxLength;

  while (node && rest > 0) {
    const text = node.data.slice(start, start + rest);
    const space = stopAtSpace ? text.search(/\s/) : -1;
    const length = space === -1 ? text.length : space;
    if (length > 0) {
      pieces.push({ node, start, end: start + length });
    }
    if (space !== -1) {
      break;
    }
    rest -= length;
    node = getAdjacentText(node, true);
    start = 0;
  }

  return pieces;
};

const readBackward = (
  position: TextPosition,
  maxLength: number
): TextPiece[] => {
  const pieces: TextPiece[] = [];
  let node: Text | null = position.node;
  let end = position.offset;
  let rest = maxLength;

  while (node && rest > 0) {
    const text = node.data.slice(Math.max(end - rest, 0), end);
    const length = /\S*$/.exec(text)?.[0].length ?? 0;
    if (length > 0) {
      pieces.unshift({ node, start: end - length, end });
    }
    if (length < text.length) {
      break;
    }
    rest -= length;
    node = getAdjacentText(node, false);
    end = node?.data.length ?? 0;
  }

  return pieces;
};

const getPiecesText = (pieces: TextPiece[]): string =>
  pieces.map(({ node, start, end }) => node.data.slice(start, end)).join('');

const createRange = (
  pieces: TextPiece[],
  start: number,
  end: number
): Range => {
  const range = document.createRange();
  let pieceStart = 0;

  pieces.forEach((piece) => {
    const pieceEnd = pieceStart + piece.end - piece.start;
    if (start >= pieceStart && start < pieceEnd) {
      range.setStart(piece.node, piece.start + start - pieceStart);
    }
    if (end > pieceStart && end <= pieceEnd) {
      range.setEnd(piece.node, piece.start + end - pieceStart);
    }
    pieceStart = pieceEnd;
  });

  return range;
};

type CaretDocument = {
  caretPositionFromPoint?: (
    x: number,
    y: number,
    options?: { shadowRoots: ShadowRoot[] }
  ) => { offsetNode: Node; offset: number } | null;
  caretRangeFromPoint?: (x: number, y: number) => Range | null;
};

const isSelectable = (element: Element | null): boolean => {
  if (!element || (element as HTMLElement).isContentEditable) {
    return false;
  }

  const style = getComputedStyle(element);
  return (style.userSelect || style.webkitUserSelect) !== 'none';
};

const getTextPosition = ({ x, y }: Point): TextPosition | null => {
  const shadowRoots: ShadowRoot[] = [];
  let element = document.elementFromPoint(x, y);

  while (element) {
    if (ownElements.includes(element.tagName)) {
      return null;
    }

    const root: ShadowRoot | null = element.shadowRoot;
    if (!root || shadowRoots.includes(root)) {
      break;
    }
    shadowRoots.push(root);
    element = root.elementFromPoint(x, y);
  }

  const caretDocument = document as unknown as CaretDocument;
  let node: Node | null = null;
  let offset = 0;

  if (caretDocument.caretPositionFromPoint) {
    const position = caretDocument.caretPositionFromPoint(x, y, {
      shadowRoots,
    });
    node = position?.offsetNode ?? null;
    offset = position?.offset ?? 0;
  } else if (caretDocument.caretRangeFromPoint) {
    const range = caretDocument.caretRangeFromPoint(x, y);
    node = range?.startContainer ?? null;
    offset = range?.startOffset ?? 0;
  }

  // The text of <textarea> is exposed by some of the browsers.
  if (!isText(node) || !isSelectable(node.parentElement)) {
    return null;
  }

  return { node, offset };
};

const isNear = (range: Range, { x, y }: Point): boolean =>
  [...range.getClientRects()].some((rect) => {
    // Covers the spaces between words and lines,
    // so the highlight doesn't blink on the way from one word to another.
    const tolerance = rect.height * 0.3;
    return (
      x >= rect.left - tolerance &&
      x <= rect.right + tolerance &&
      y >= rect.top - tolerance &&
      y <= rect.bottom + tolerance
    );
  });

const getDistance = (range: Range, { x, y }: Point): number =>
  Math.min(
    ...[...range.getClientRects()].map(
      (rect) =>
        Math.max(rect.left - x, x - rect.right, 0) +
        Math.max(rect.top - y, y - rect.bottom, 0)
    )
  );

/**
 * The word under the point. With `isNearest` the point may be anywhere
 * around the text, e.g. to the right of the last word of a line.
 */
export const getWordAtPoint = (
  point: Point,
  { isNearest = false } = {}
): Range | null => {
  const position = getTextPosition(point);
  if (!position) {
    return null;
  }

  const before = readBackward(position, maxLookAround);
  const pieces = [...before, ...readForward(position, maxLookAround, true)];
  const caret = getPiecesText(before).length;

  // The caret between two adjacent words touches both of them.
  const [word] = findWords(getPiecesText(pieces))
    .filter(({ start, end }) => start <= caret && caret <= end)
    .map(({ start, end }) => createRange(pieces, start, end))
    .map((range) => ({ range, distance: getDistance(range, point) }))
    .sort((a, b) => a.distance - b.distance);

  if (!word || (!isNearest && !isNear(word.range, point))) {
    return null;
  }

  return word.range;
};

/**
 * Whether the popup contains the word, no matter how deep in its shadow roots.
 */
export const isInsidePopup = (word: Range, popup: Element): boolean => {
  let node: Node | null = word.startContainer;
  while (node) {
    if (popup.contains(node)) {
      return true;
    }
    const root: Node = node.getRootNode();
    node = root instanceof ShadowRoot ? root.host : null;
  }
  return false;
};

export const isSameRange = (a: Range | null, b: Range | null): boolean =>
  a === b ||
  (a !== null &&
    b !== null &&
    a.startContainer === b.startContainer &&
    a.startOffset === b.startOffset &&
    a.endContainer === b.endContainer &&
    a.endOffset === b.endOffset);

/**
 * The range from one word to another, regardless of their order, together with
 * the punctuation that ends the sentence. Null when the words belong to
 * different trees and can't be selected together.
 */
export const joinWords = (a: Range, b: Range): Range | null => {
  if (isSameRange(a, b)) {
    return a;
  }

  if (a.startContainer.getRootNode() !== b.startContainer.getRootNode()) {
    return null;
  }

  const [first, last] =
    a.compareBoundaryPoints(Range.START_TO_START, b) <= 0 ? [a, b] : [b, a];

  const range = document.createRange();
  range.setStart(first.startContainer, first.startOffset);
  range.setEnd(last.endContainer, last.endOffset);

  const following = readForward(
    { node: last.endContainer as Text, offset: last.endOffset },
    maxSentenceEndLength,
    false
  );
  const sentenceEndLength = getSentenceEndLength(getPiecesText(following));
  if (sentenceEndLength > 0) {
    const sentenceEnd = createRange(following, 0, sentenceEndLength);
    range.setEnd(sentenceEnd.endContainer, sentenceEnd.endOffset);
  }

  return range;
};

const isBefore = (a: Range, b: Range): boolean =>
  a.compareBoundaryPoints(Range.START_TO_START, b) < 0;

const isRendered = (node: Text): boolean => {
  const range = document.createRange();
  range.selectNodeContents(node);
  return range.getClientRects().length > 0;
};

/**
 * The words on the way from one word to another, the closest ones first.
 * Stops when the words have more than `maxLength` characters in total.
 */
export const getWordsBetween = (
  from: Range,
  to: Range,
  maxLength: number
): Range[] => {
  const isForward = isBefore(from, to);
  const walker = document.createTreeWalker(
    from.startContainer.getRootNode(),
    NodeFilter.SHOW_TEXT
  );
  walker.currentNode = isForward ? from.endContainer : from.startContainer;

  // Every line of text is split into words as a whole,
  // because a word may consist of several nodes.
  const lines: TextPiece[][] = [];
  let length = 0;
  let previous: Text | null = null;
  let node: Text | null = walker.currentNode as Text;

  while (node && length <= maxLength) {
    const isBlank = node.data.trim() === '';

    if (isBlank || isRendered(node)) {
      const piece: TextPiece = {
        node,
        start: isForward && !previous ? from.endOffset : 0,
        end: !isForward && !previous ? from.startOffset : node.data.length,
      };
      length += getPiecesText([piece]).replace(/\s/g, '').length;

      if (previous && getAdjacentText(previous, isForward) === node) {
        const line = lines[lines.length - 1];
        isForward ? line.push(piece) : line.unshift(piece);
      } else {
        lines.push([piece]);
      }
      previous = node;
    }

    if (node === (isForward ? to.endContainer : to.startContainer)) {
      break;
    }
    node = (isForward ? walker.nextNode() : walker.previousNode()) as Text;
  }

  return lines
    .flatMap((line) => {
      const words = findWords(getPiecesText(line)).map(({ start, end }) =>
        createRange(line, start, end)
      );
      return isForward ? words : words.reverse();
    })
    .filter((word) => (isForward ? !isBefore(to, word) : !isBefore(word, to)));
};
