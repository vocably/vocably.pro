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
    icon: 'M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z',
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
