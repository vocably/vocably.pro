const svgNamespace = 'http://www.w3.org/2000/svg';

export const createElement = <K extends keyof HTMLElementTagNameMap>(
  tagName: K,
  className: string
): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tagName);
  element.className = className;
  return element;
};

export const createIcon = (viewBox: string, paths: string[]): SVGElement => {
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', viewBox);
  svg.setAttribute('aria-hidden', 'true');
  paths.forEach((d) => {
    const path = document.createElementNS(svgNamespace, 'path');
    path.setAttribute('d', d);
    svg.append(path);
  });
  return svg;
};

/**
 * Keeps the events from the player, which pauses the video on a click
 * and has a shortcut for almost every key.
 */
export const isolateEvents = (element: HTMLElement, names: string[]) => {
  names.forEach((name) =>
    element.addEventListener(name, (event) => event.stopPropagation())
  );
};

// The player would react to the keys that press the buttons.
export const isolateButtonKeys = (element: HTMLElement) => {
  ['keydown', 'keyup'].forEach((name) =>
    element.addEventListener(name, (event) => {
      if (['Enter', 'Space'].includes((event as KeyboardEvent).code)) {
        event.stopPropagation();
      }
    })
  );
};

export const setLabel = (element: HTMLElement, label: string) => {
  element.title = label;
  element.setAttribute('aria-label', label);
};

export const setText = (element: HTMLElement, text: string): boolean => {
  if (element.textContent === text) {
    return false;
  }
  element.textContent = text;
  return true;
};
