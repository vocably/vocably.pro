export const wordSelectionStyles = {
  attribute: 'data-vocably-word-selection',
  hoverAttribute: 'data-vocably-word-hover',
  colorProperty: '--vocably-word-selection-color',
  // Translucent, so the text keeps its color on both light and dark pages.
  color: 'rgba(40, 165, 255, 0.45)',
  duration: 150,
};

const selectionRule = `{
    background-color: var(${wordSelectionStyles.colorProperty}, ${wordSelectionStyles.color}) !important;
    color: currentColor !important;
  }`;

const cursorRule = `{
    cursor: pointer !important;
  }`;

// The styles of the document don't reach the text inside of the popup.
export const wordSelectionShadowStyles = {
  selection: `::selection ${selectionRule}`,
  cursor: `* ${cursorRule}`,
};

let wordSelectionStylesAreSet = false;

export const setWordSelectionStyles = () => {
  if (wordSelectionStylesAreSet) {
    return;
  }

  wordSelectionStylesAreSet = true;

  const { attribute, hoverAttribute, colorProperty, color } =
    wordSelectionStyles;
  const style = document.createElement('style');
  style.innerHTML = `
  @property ${colorProperty} {
    syntax: '<color>';
    inherits: true;
    initial-value: ${color};
  }

  html[${attribute}] ::selection ${selectionRule}

  html[${hoverAttribute}],
  html[${hoverAttribute}] * ${cursorRule}
`;
  document.head.appendChild(style);
};

export const selectionMessageTransitionDuration = 150;

export const selectionMessageClassNames = {
  message: 'vocably-selection-message',
  visible: 'vocably-selection-message-visible',
};

let selectionMessageStylesAreSet = false;

export const setSelectionMessageStyles = () => {
  if (selectionMessageStylesAreSet) {
    return;
  }

  selectionMessageStylesAreSet = true;

  const { message, visible } = selectionMessageClassNames;
  const style = document.createElement('style');
  // The inset, margin and border are the defaults of a popover.
  style.innerHTML = `
  .${message} {
    position: absolute;
    inset: auto;
    margin: 0;
    border: none;
    box-sizing: border-box;
    width: max-content;
    max-width: min(90vw, 320px);
    padding: 6px 12px;
    border-radius: 8px;
    background-color: rgba(32, 33, 36, 0.95);
    color: #ffffff;
    font-family: Roboto, Arial, Helvetica, sans-serif;
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    text-align: center;
    pointer-events: none;
    opacity: 0;
    transition: opacity ${selectionMessageTransitionDuration}ms ease-in-out;
  }

  .${message}.${visible} {
    opacity: 1;
  }
`;
  document.head.appendChild(style);
};
