type RootStyles = {
  apply: (root: Node) => void;
  remove: () => void;
};

/**
 * Styles for the inside of a shadow root, where the styles of the document
 * don't reach. Only one shadow root is styled at a time.
 */
export const createShadowStyles = (css: string): RootStyles => {
  let styledRoot: ShadowRoot | null = null;
  let styleSheet: CSSStyleSheet | null = null;
  let styleElement: HTMLStyleElement | null = null;

  const remove = () => {
    if (styledRoot && styleSheet) {
      styledRoot.adoptedStyleSheets = styledRoot.adoptedStyleSheets.filter(
        (sheet) => sheet !== styleSheet
      );
    }
    styleElement?.remove();
    styledRoot = null;
    styleSheet = null;
    styleElement = null;
  };

  const apply = (root: Node) => {
    if (root === styledRoot) {
      return;
    }

    remove();

    if (!(root instanceof ShadowRoot)) {
      return;
    }

    styledRoot = root;

    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(css);
      root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
      styleSheet = sheet;
    } catch {
      // Not every browser lets extensions adopt their style sheets.
      styleElement = document.createElement('style');
      styleElement.textContent = css;
      root.append(styleElement);
    }
  };

  return { apply, remove };
};
