/**
 * The part of the current window's viewport that the user can actually see,
 * in client (viewport) coordinates.
 *
 * In the top frame this is the whole viewport. Inside an iframe the frame can
 * be partially scrolled out of the top-level viewport or clipped by its
 * ancestors, so anchoring UI to the frame's own viewport may put it off-screen.
 */
export type VisibleViewport = {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
};

const toVisibleViewport = (
  left: number,
  top: number,
  right: number,
  bottom: number
): VisibleViewport => ({
  left,
  top,
  right,
  bottom,
  width: right - left,
  height: bottom - top,
});

export const getFullViewport = (): VisibleViewport =>
  toVisibleViewport(0, 0, window.innerWidth, window.innerHeight);

const isTopFrame = (): boolean => {
  try {
    return window.self === window.top;
  } catch {
    return false;
  }
};

const MIN_VISIBLE_SIZE = 1;
const OBSERVER_TIMEOUT_MS = 150;

/**
 * Resolves the visible part of the viewport.
 *
 * It relies on IntersectionObserver with the implicit root: for a target
 * inside an iframe (including cross-origin ones) `intersectionRect` is clipped
 * by every ancestor frame and the top-level viewport, and is expressed in the
 * target document's viewport coordinates. Observing a fixed element covering
 * the whole viewport therefore yields exactly the visible region of the frame.
 */
export const getVisibleViewport = (): Promise<VisibleViewport> => {
  const fullViewport = getFullViewport();

  if (isTopFrame() || typeof IntersectionObserver === 'undefined') {
    return Promise.resolve(fullViewport);
  }

  return new Promise((resolve) => {
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = [
      'position: fixed',
      'left: 0',
      'top: 0',
      'right: 0',
      'bottom: 0',
      'opacity: 0',
      'pointer-events: none',
      'z-index: -2147483647',
      'margin: 0',
      'padding: 0',
      'border: 0',
    ]
      .map((rule) => `${rule} !important`)
      .join(';');

    let settled = false;
    let observer: IntersectionObserver | null = null;

    const finish = (viewport: VisibleViewport) => {
      if (settled) {
        return;
      }
      settled = true;
      clearTimeout(timeoutId);
      observer?.disconnect();
      sentinel.remove();
      resolve(viewport);
    };

    const timeoutId = setTimeout(
      () => finish(fullViewport),
      OBSERVER_TIMEOUT_MS
    );

    observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) {
        return;
      }

      const rect = entry.intersectionRect;
      if (
        !entry.isIntersecting ||
        rect.width < MIN_VISIBLE_SIZE ||
        rect.height < MIN_VISIBLE_SIZE
      ) {
        finish(fullViewport);
        return;
      }

      finish(
        toVisibleViewport(
          Math.max(rect.left, 0),
          Math.max(rect.top, 0),
          Math.min(rect.right, fullViewport.right),
          Math.min(rect.bottom, fullViewport.bottom)
        )
      );
    });

    (document.body ?? document.documentElement).appendChild(sentinel);
    observer.observe(sentinel);
  });
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), Math.max(min, max));
