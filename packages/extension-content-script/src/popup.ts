import { setLocale } from '@vocably/extension-content-ui/src/i18n';
import { GoogleLanguage, RelatedWordClickPayload } from '@vocably/model';
import { api } from './api';
import { setContents, TearDown } from './popup/contents';
import { getGlobalRect, GlobalRect } from './position';
import {
  applyMaxZIndex,
  applyPosition,
  applyTransform,
  isTop,
  Position,
  setupTransform,
} from './styling';
import { detectLocale } from '@vocably/browser-i18n';
import { clamp, getVisibleViewport, VisibleViewport } from './visibleViewport';

type PopupStackItem = {
  overlay: HTMLVocablyOverlayElement;
  resizeObserver: ResizeObserver;
  tearDownContents: TearDown;
};

const popupStack: PopupStackItem[] = [];

const calculatePosition = (
  globalRect: GlobalRect,
  isTouchscreen: boolean,
  viewport: VisibleViewport
): Position => {
  const left =
    viewport.width < 640
      ? window.scrollX + viewport.left + viewport.width / 2
      : clamp(
          globalRect.left + globalRect.width / 2,
          window.scrollX + viewport.left,
          window.scrollX + viewport.right
        );

  // Selection edges in client coordinates, limited to the visible area so the
  // popup never gets anchored to a part of the page (or iframe) that is
  // scrolled out of view.
  const top = clamp(
    globalRect.top - window.scrollY,
    viewport.top,
    viewport.bottom
  );
  const bottom = clamp(
    globalRect.top - window.scrollY + globalRect.height,
    viewport.top,
    viewport.bottom
  );
  const selectionContextMenuHeight = Math.ceil(
    50 / (window?.visualViewport?.scale ?? 1)
  );

  if (bottom < viewport.top + viewport.height / 2) {
    return {
      left,
      top:
        window.scrollY +
        bottom +
        (isTouchscreen ? selectionContextMenuHeight : 0),
    };
  } else {
    return {
      left,
      bottom:
        window.scrollY + top - (isTouchscreen ? selectionContextMenuHeight : 0),
    };
  }
};

const calculateMaxHeight = (
  position: Position,
  viewport: VisibleViewport
): string => {
  if (isTop(position)) {
    return `${Math.max(viewport.bottom - (position.top - window.scrollY), 0)}px`;
  } else {
    return `${Math.max(position.bottom - window.scrollY - viewport.top, 0)}px`;
  }
};

const applyInitialStyles = (popup: HTMLElement) => {
  applyMaxZIndex(popup);
  popup.style.opacity = '0';
  popup.style.transition = 'opacity 100ms';
};

const show = (popup: HTMLElement) => {
  popup.style.opacity = '1';
};

type PopupOptions = {
  text: string;
  context?: string;
  detectedLanguage?: GoogleLanguage;
  targetLanguage?: GoogleLanguage;
  globalRect: GlobalRect;
  isTouchscreen: boolean;
  initiator?: string;
};

export const popupAlreadyExists = (text: string) => {
  const lastPopup = [...document.querySelectorAll('vocably-popup')].pop();
  if (!lastPopup) {
    return false;
  }

  return lastPopup.dataset.text === text;
};

export const createPopup = async (options: PopupOptions) => {
  const popup = document.createElement('vocably-popup');
  popup.dataset.text = options.text;

  const { autoPlay, locale } = await api.getSettings();
  setLocale(locale ?? detectLocale());

  const tearDownContents = await setContents({
    popup,
    source: options.text,
    detectedLanguage: options.detectedLanguage,
    targetLanguage: options.targetLanguage,
    context: options.context,
    autoPlay,
    initiator: options.initiator,
    // A related word opens its own popup on top of this one.
    onRelatedWordClick: (payload) =>
      lookUpRelatedWord(payload, options.isTouchscreen),
  });

  const viewport = await getVisibleViewport();
  const position = calculatePosition(
    options.globalRect,
    options.isTouchscreen,
    viewport
  );

  popup.style.setProperty(
    '--max-height',
    calculateMaxHeight(position, viewport)
  );
  popup.style.setProperty(
    '--max-width',
    `${Math.min(viewport.width, window?.visualViewport?.width ?? viewport.width)}px`
  );
  applyPosition(popup, position);
  setupTransform(popup);
  show(popup);

  const resizeObserver = new ResizeObserver(() => {
    requestAnimationFrame(() => applyTransform(popup, position, viewport));
  });
  resizeObserver.observe(popup);

  const overlay = document.createElement('vocably-overlay');
  overlay.style.setProperty('--backdropOpacity', '0');
  overlay.closeKeyCode = ['Escape', 'Space'];
  overlay.appendChild(popup);

  overlay.addEventListener('close', () => {
    destroyOverlay(overlay);
  });

  document.body.appendChild(overlay);

  popupStack.push({ overlay, resizeObserver, tearDownContents });
};

/**
 * Opens a popup for a related word of a card, anchored at the clicked word and
 * translated between the languages of that card.
 */
export const lookUpRelatedWord = async (
  { word, sourceLanguage, targetLanguage, rect }: RelatedWordClickPayload,
  isTouchscreen: boolean
) => {
  if (popupAlreadyExists(word)) {
    return;
  }

  await createPopup({
    text: word,
    detectedLanguage: sourceLanguage,
    targetLanguage,
    globalRect: getGlobalRect(rect),
    isTouchscreen,
    initiator: 'related-word',
  });
};

export const destroyOverlay = (overlayToDestroy: HTMLVocablyOverlayElement) => {
  const stackItemIndex = popupStack.findIndex(
    (item) => item.overlay === overlayToDestroy
  );

  if (stackItemIndex === -1) {
    return;
  }

  const { overlay, resizeObserver, tearDownContents } =
    popupStack[stackItemIndex];

  tearDownContents();
  resizeObserver.unobserve(overlay);
  resizeObserver.disconnect();
  overlay.hide();

  popupStack.splice(stackItemIndex, 1);
};

export const destroyAllOverlays = () => {
  while (popupStack.length > 0) {
    destroyOverlay(popupStack[0].overlay);
  }
};
