import { t } from '@vocably/extension-content-ui/src/i18n';
import {
  createElement,
  createIcon,
  isolateButtonKeys,
  isolateEvents,
  setLabel,
} from './dom';
import { NavigationStep } from './navigation';
import { youTubeClassNames } from './styles';

type NavigationButtons = {
  element: HTMLElement;
  // The labels follow the interface language.
  update: (isVisible: boolean) => void;
};

const buttons: {
  step: NavigationStep;
  key: string;
  label: string;
  icon: string;
}[] = [
  {
    step: 1,
    key: 'D',
    label: 'youtube.next',
    icon: 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z',
  },
  {
    step: 0,
    key: 'S',
    label: 'youtube.repeat',
    // Drawn to be as big as the arrows, with a slightly thinner line.
    icon: 'M16.525,7.475A6.4,6.4 0 1,0 18.197,13.6H16.366A4.65,4.65 0 1,1 15.288,8.712L13.4,10.6H18.4V5.6L16.525,7.475Z',
  },
  {
    step: -1,
    key: 'A',
    label: 'youtube.previous',
    icon: 'M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z',
  },
];

export const createNavigationButtons = (
  onStep: (step: NavigationStep) => void
): NavigationButtons => {
  const element = createElement('div', youTubeClassNames.navigation);
  const labelled = buttons.map(({ step, key, label, icon }) => {
    const button = createElement('button', youTubeClassNames.navigationButton);
    button.type = 'button';
    button.append(createIcon('0 0 24 24', [icon]));
    // Otherwise the space bar would press the button again
    // instead of pausing the video.
    button.addEventListener('mousedown', (event) => event.preventDefault());
    button.addEventListener('click', () => onStep(step));
    return { button, key, label };
  });

  isolateEvents(element, ['mousedown', 'click', 'dblclick']);
  isolateButtonKeys(element);
  element.append(...labelled.map(({ button }) => button));

  return {
    element,
    update: (isVisible) => {
      element.hidden = !isVisible;
      labelled.forEach(({ button, key, label }) =>
        setLabel(button, `${t(label)} (${key})`)
      );
    },
  };
};
