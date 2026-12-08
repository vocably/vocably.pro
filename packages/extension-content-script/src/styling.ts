import { getFullViewport, VisibleViewport } from './visibleViewport';

type PositionAbove = {
  left: number;
  bottom: number;
};

type PositionBelow = {
  left: number;
  top: number;
};

export type Position = PositionAbove | PositionBelow;

export const isTop = (
  popupPosition: Position
): popupPosition is PositionBelow => {
  return Object.prototype.hasOwnProperty.call(popupPosition, 'top');
};

export const applyPosition = (element: HTMLElement, position: Position) => {
  element.style.position = 'absolute';
  element.style.left = `${position.left}px`;
  if (isTop(position)) {
    element.style.top = `${position.top}px`;
  } else {
    element.style.top = `${position.bottom}px`;
  }
};

export const setupTransform = (element: HTMLElement) => {
  element.style.setProperty('--horizontal-displacement', '0px');
  element.style.setProperty('--translate-y', '0');
  element.style.transform = `translate(calc(-50% + var(--horizontal-displacement)), var(--translate-y))`;
};

const calculateDisplacement = (
  element: HTMLElement,
  position: Position,
  viewport: VisibleViewport
): number => {
  const rect = element.getBoundingClientRect();
  const minLeft = window.scrollX + viewport.left;
  const maxRight = window.scrollX + viewport.right;

  if (position.left - rect.width / 2 < minLeft) {
    return minLeft + rect.width / 2 - position.left;
  }

  if (position.left + rect.width / 2 > maxRight) {
    return maxRight - (position.left + rect.width / 2);
  }

  return 0;
};

export const applyTransform = (
  element: HTMLElement,
  position: Position,
  viewport: VisibleViewport = getFullViewport()
) => {
  const displacement = calculateDisplacement(element, position, viewport);

  if (displacement !== 0) {
    const animationDuration = 200;
    const originalTransition = element.style.transition;

    if (originalTransition) {
      const prev = originalTransition
        .split(',')
        .map((t) => t.trim())
        .filter((t) => !t.startsWith('transform'));
      element.style.transition = [
        ...prev,
        `transform ${animationDuration}ms`,
      ].join(', ');
    } else {
      element.style.transition = `transform ${animationDuration}ms`;
    }

    setTimeout(() => {
      element.style.transition = originalTransition;
    }, animationDuration);
  }

  element.style.setProperty('--horizontal-displacement', `${displacement}px`);

  if (isTop(position)) {
    element.style.setProperty('--translate-y', '0');
  } else {
    element.style.setProperty('--translate-y', '-100%');
  }
};

export const setHorizontalDisplacement = (
  element: HTMLElement,
  displacement: number
) => {
  element.style.setProperty('--horizontal-displacement', `${displacement}px`);
};

export const applyMaxZIndex = (element: HTMLElement) => {
  element.style.zIndex = '2147483647';
};

// Some websites (e.g. Google Play Books) render their own popups in the
// browser's top layer, which sits above any z-index. Showing the element as a
// popover moves it to the top of the top layer.
export const promoteToTopLayer = (element: HTMLElement) => {
  if (typeof element.showPopover !== 'function') {
    return;
  }

  try {
    element.setAttribute('popover', 'manual');
    if (element.matches(':popover-open')) {
      element.hidePopover();
    }
    element.showPopover();
  } catch (e) {
    element.removeAttribute('popover');
  }
};
