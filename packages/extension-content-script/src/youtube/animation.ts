const hidden: Keyframe = {
  opacity: 0,
  transform: 'translateY(8px) scale(0.96)',
};
const visible: Keyframe = { opacity: 1, transform: 'none' };

const isMotionReduced = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const animateIn = (element: HTMLElement) => {
  if (!isMotionReduced()) {
    element.animate([hidden, visible], {
      duration: 200,
      easing: 'cubic-bezier(0.2, 0, 0, 1)',
    });
  }
};

/**
 * Removes the element once it has faded away.
 */
export const animateOut = (element: HTMLElement) => {
  if (isMotionReduced()) {
    element.remove();
    return;
  }

  // The element is on its way out, so it doesn't take clicks anymore.
  element.style.pointerEvents = 'none';
  const animation = element.animate([visible, hidden], {
    duration: 140,
    easing: 'cubic-bezier(0.4, 0, 1, 1)',
    // Keeps it from flashing between the last frame and the removal.
    fill: 'forwards',
  });
  const remove = () => element.remove();
  animation.finished.then(remove, remove);
};

/**
 * Reveals an element that has just been put on the page, while what is below
 * it glides down instead of jumping. The layout changes only once: animating
 * the height would move everything by whole pixels, which looks jittery when
 * the animation slows down.
 */
export const animateUnfold = (element: HTMLElement) => {
  if (isMotionReduced()) {
    return;
  }

  const { marginBottom } = window.getComputedStyle(element);
  const distance = element.offsetHeight + parseFloat(marginBottom);
  const timing: KeyframeAnimationOptions = {
    duration: 400,
    easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
  };

  // The edge of the visible part moves together with the elements below.
  element.animate(
    [
      { clipPath: `inset(0 0 ${element.offsetHeight}px 0)`, opacity: 0 },
      { clipPath: `inset(0 0 -${marginBottom} 0)`, opacity: 1 },
    ],
    timing
  );

  for (
    let next = element.nextElementSibling;
    next;
    next = next.nextElementSibling
  ) {
    next.animate(
      [
        { transform: `translateY(${-distance}px)` },
        { transform: 'translateY(0)' },
      ],
      timing
    );
  }
};
