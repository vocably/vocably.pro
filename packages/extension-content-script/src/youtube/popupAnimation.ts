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
