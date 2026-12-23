import { MAX_SYMBOLS_TO_BE_TRANSLATED } from '@vocably/model';
import { isHtmlElement } from './isHtmlElement';

/**
 * The subset of the Selection API the content script relies on.
 * A native Selection satisfies it, and so does a selection that was
 * resolved inside a shadow root.
 */
export type TextSelection = {
  readonly rangeCount: number;
  readonly anchorNode: Node | null;
  getRangeAt(index: number): Range;
  toString(): string;
};

type ComposedRangesSelection = Selection & {
  getComposedRanges?: (...args: unknown[]) => StaticRange[];
};

const getComposedRange = (
  selection: Selection,
  shadowRoots: ShadowRoot[]
): StaticRange | null => {
  const { getComposedRanges } = selection as ComposedRangesSelection;
  if (typeof getComposedRanges !== 'function') {
    return null;
  }

  try {
    return getComposedRanges.call(selection, { shadowRoots })[0] ?? null;
  } catch {
    // Older Safari versions take shadow roots as rest arguments.
    try {
      return getComposedRanges.call(selection, ...shadowRoots)[0] ?? null;
    } catch {
      return null;
    }
  }
};

const toRange = (staticRange: StaticRange): Range | null => {
  try {
    const range = document.createRange();
    range.setStart(staticRange.startContainer, staticRange.startOffset);
    range.setEnd(staticRange.endContainer, staticRange.endOffset);
    // Boundaries in different trees make the range collapse.
    return range.collapsed ? null : range;
  } catch {
    return null;
  }
};

const isElement = (node: Node): node is Element =>
  node.nodeType === Node.ELEMENT_NODE;

const collectNestedShadowRoots = (root: ShadowRoot, roots: ShadowRoot[]) => {
  roots.push(root);
  root.querySelectorAll('*').forEach((element) => {
    if (element.shadowRoot) {
      collectNestedShadowRoots(element.shadowRoot, roots);
    }
  });
};

/**
 * Open shadow roots whose hosts intersect the range,
 * including the shadow roots nested inside them.
 */
const getShadowRootsWithin = (range: Range): ShadowRoot[] => {
  const roots: ShadowRoot[] = [];
  const walker = document.createTreeWalker(
    range.commonAncestorContainer,
    NodeFilter.SHOW_ELEMENT,
    (node) =>
      range.intersectsNode(node)
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT
  );

  let node: Node | null = walker.currentNode;
  while (node) {
    if (isElement(node) && node.shadowRoot) {
      collectNestedShadowRoots(node.shadowRoot, roots);
    }
    node = walker.nextNode();
  }

  return roots;
};

/**
 * Browsers retarget a selection made inside a shadow root to its host,
 * so the regular range is collapsed or doesn't contain the selected text.
 * Composed ranges expose the real boundaries when given the shadow roots.
 */
const getShadowSelection = (selection: Selection): TextSelection | null => {
  const lightRange = getComposedRange(selection, []);
  if (!lightRange) {
    return null;
  }

  const lightTreeRange = document.createRange();
  try {
    lightTreeRange.setStart(lightRange.startContainer, lightRange.startOffset);
    lightTreeRange.setEnd(lightRange.endContainer, lightRange.endOffset);
  } catch {
    return null;
  }

  const shadowRoots = getShadowRootsWithin(lightTreeRange);
  if (shadowRoots.length === 0) {
    return null;
  }

  const composedRange = getComposedRange(selection, shadowRoots);
  const range = composedRange ? toRange(composedRange) : null;
  if (!range) {
    return null;
  }

  return {
    rangeCount: 1,
    anchorNode: range.startContainer,
    getRangeAt: () => range,
    // Unlike the text of the range, the text of the selection keeps the line
    // breaks between blocks. It's empty in the browsers that don't support it.
    toString: () => selection.toString() || range.toString(),
  };
};

const getPopupSelection = (popup: HTMLElement): TextSelection | null => {
  const translation = popup.querySelector('vocably-translation');
  if (!translation) {
    return null;
  }

  // @ts-ignore
  if (translation.shadowRoot && translation.shadowRoot['getSelection']) {
    // @ts-ignore
    return translation.shadowRoot['getSelection']();
  }

  return null;
};

export const getSelection = (): TextSelection | null => {
  const globalSelection = window.getSelection();

  if (!globalSelection || globalSelection.rangeCount === 0) {
    return null;
  }

  if (
    globalSelection.focusNode &&
    globalSelection.focusNode.nodeName === 'VOCABLY-POPUP' &&
    isHtmlElement(globalSelection.focusNode)
  ) {
    return getPopupSelection(globalSelection.focusNode);
  }

  const shadowSelection = getShadowSelection(globalSelection);
  if (shadowSelection) {
    return shadowSelection.toString() === '' ? null : shadowSelection;
  }

  if (globalSelection.toString() === '') {
    return null;
  }

  return globalSelection;
};

export const isValidSelection = (
  selection: TextSelection | null
): selection is TextSelection => {
  if (selection === null) {
    return false;
  }

  if (selection.rangeCount === 0) {
    return false;
  }

  const clientRect = selection.getRangeAt(0).getBoundingClientRect();
  if (clientRect.height === 0 || clientRect.width === 0) {
    return false;
  }

  const text = selection.toString().trim();

  if (text === '') {
    return false;
  }

  if (text.length > MAX_SYMBOLS_TO_BE_TRANSLATED) {
    return false;
  }

  return true;
};
