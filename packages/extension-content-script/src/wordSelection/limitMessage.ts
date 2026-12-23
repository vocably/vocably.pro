import { detectLocale } from '@vocably/browser-i18n';
import { setLocale, t } from '@vocably/extension-content-ui/src/i18n';
import { MAX_SYMBOLS_TO_BE_TRANSLATED } from '@vocably/model';
import { api } from '../api';
import {
  selectionMessageClassNames,
  selectionMessageTransitionDuration,
  setSelectionMessageStyles,
} from '../styles';
import { applyMaxZIndex, promoteToTopLayer } from '../styling';
import { clamp } from '../visibleViewport';

export type LimitPosition = {
  // The character the selection stopped at.
  rect: DOMRect;
  // The message is displayed outside of the selected text.
  isAbove: boolean;
};

const gap = 6;

let message: HTMLElement | null = null;
let hideTimeout: ReturnType<typeof setTimeout> | null = null;
let anchor: LimitPosition | null = null;

const cancelScheduledHide = () => {
  if (hideTimeout !== null) {
    clearTimeout(hideTimeout);
    hideTimeout = null;
  }
};

const applyPosition = (
  element: HTMLElement,
  { rect, isAbove }: LimitPosition
) => {
  const { offsetWidth: width, offsetHeight: height } = element;
  const viewportWidth = document.documentElement.clientWidth;
  const left = clamp(
    rect.left + rect.width / 2 - width / 2,
    gap,
    Math.max(viewportWidth - width - gap, gap)
  );
  const above = rect.top - gap - height;
  const below = rect.bottom + gap;
  const top = isAbove
    ? above >= 0
      ? above
      : below
    : below + height <= window.innerHeight
      ? below
      : above;

  element.style.left = `${left + window.scrollX}px`;
  element.style.top = `${top + window.scrollY}px`;
};

/**
 * Tells that the selection can't be any longer, next to the place it stopped.
 */
export const showLimitMessage = async (position: LimitPosition) => {
  cancelScheduledHide();
  anchor = position;

  if (message) {
    applyPosition(message, position);
    return;
  }

  const { locale } = await api.getSettings();

  // Hidden or already displayed while the settings were loading.
  if (!anchor || message) {
    return;
  }

  setLocale(locale ?? detectLocale());
  setSelectionMessageStyles();

  message = document.createElement('div');
  message.classList.add(selectionMessageClassNames.message);
  message.setAttribute('role', 'status');
  message.innerText = t('selection.limit_reached', {
    limit: MAX_SYMBOLS_TO_BE_TRANSLATED,
  });
  applyMaxZIndex(message);
  document.body.appendChild(message);
  promoteToTopLayer(message);
  // Reads the layout, so the message is transitioned in as well.
  applyPosition(message, anchor);
  message.classList.add(selectionMessageClassNames.visible);
};

export const hideLimitMessage = () => {
  cancelScheduledHide();
  anchor = null;

  if (!message) {
    return;
  }

  const element = message;
  message = null;
  element.classList.remove(selectionMessageClassNames.visible);
  setTimeout(() => element.remove(), selectionMessageTransitionDuration);
};

export const scheduleHideLimitMessage = (delay: number) => {
  cancelScheduledHide();
  hideTimeout = setTimeout(hideLimitMessage, delay);
};
