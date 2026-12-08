import { isTop, Position } from '../styling';
import { VisibleViewport } from '../visibleViewport';

type Payload = {
  element: HTMLElement;
  position: Position;
  isTouchscreen: boolean;
  viewport: VisibleViewport;
};

export const applyButtonPosition = ({
  element,
  position,
  isTouchscreen,
  viewport,
}: Payload) => {
  if (isTouchscreen) {
    // Fixed positioning is relative to the viewport, while the position is in
    // page coordinates. Keep the button above the bottom of the visible area,
    // which inside an iframe may be higher than the frame's own bottom edge.
    element.style.position = 'fixed';
    element.style.left = `${position.left - window.scrollX}px`;
    element.style.bottom = `${window.innerHeight - viewport.bottom + 60}px`;
    return;
  }

  element.style.position = 'absolute';
  element.style.left = `${position.left}px`;

  if (isTop(position)) {
    element.style.top = `${position.top}px`;
  } else {
    element.style.top = `${position.bottom}px`;
  }
};
