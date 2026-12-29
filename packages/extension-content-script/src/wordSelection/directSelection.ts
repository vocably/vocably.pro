const directAttribute = 'data-vocably-direct-selection';

/**
 * The words of the element can be selected and clicked without holding Alt.
 */
export const enableDirectSelection = (element: HTMLElement) => {
  element.setAttribute(directAttribute, '');
};

export const isDirectSelection = (node: Node | null): boolean => {
  const element = node instanceof Element ? node : node?.parentElement;
  return !!element?.closest(`[${directAttribute}]`);
};
