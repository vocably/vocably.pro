import { t } from '@vocably/extension-content-ui/src/i18n';
import {
  createElement,
  createIcon,
  isolateButtonKeys,
  isolateEvents,
  setLabel,
} from './dom';
import { firstAttribute, youTubeClassNames } from './styles';

// Drawn for 12x14px, the size of the icon in the styles.
const logoPaths = [
  'M11.1141 2.47849H0.885906C0.402685 2.47849 0 2.86546 0 3.36529V9.16984C0 9.65355 0.386577 10.0566 0.885906 10.0566H1.56242V12.1527C1.56242 12.5881 1.80403 12.975 2.1745 13.1685C2.31946 13.2491 2.48054 13.2814 2.64161 13.2814C2.88322 13.2814 3.10872 13.2008 3.31812 13.0556L6.70067 10.0728H11.1141C11.5973 10.0728 12 9.68579 12 9.18595V3.38141C12 2.88158 11.5973 2.47849 11.1141 2.47849ZM2.85101 12.443C2.70604 12.5558 2.57718 12.5074 2.52886 12.4752C2.48054 12.443 2.35168 12.3623 2.35168 12.1527V6.46104C2.35168 6.0902 2.60939 5.542 2.89933 5.30014L6.08859 2.52687V9.58905L2.85101 12.443Z',
  'M9.95436 0.688754C9.95436 0.205042 9.43892 -0.262558 8.82684 0.172783L6.74899 1.93027H9.95436V0.688754Z',
];

// Not a cog, which the player has for its own settings.
const settingsPaths = [
  'M3,17V19H9V17H3M3,5V7H13V5H3M13,21V19H21V17H13V15H11V21H13M7,9V11H3V13H7V15H9V9H7M21,13V11H11V13H21M15,9H17V7H21V5H17V3H15V9Z',
];

export type ControlsState = {
  isEnabled: boolean;
  isAvailable: boolean;
};

export type Controls = {
  element: HTMLElement;
  update: (state: ControlsState) => void;
};

type ControlsOptions = {
  onToggle: () => void;
  onSettings: () => void;
};

export const createControls = ({
  onToggle,
  onSettings,
}: ControlsOptions): Controls => {
  const element = createElement('div', youTubeClassNames.controls);
  const toggle = createElement('button', youTubeClassNames.toggle);
  const track = createElement('span', youTubeClassNames.toggleTrack);
  const knob = createElement('span', youTubeClassNames.toggleKnob);
  const cog = createElement('button', youTubeClassNames.cog);

  toggle.type = 'button';
  toggle.setAttribute('role', 'switch');
  knob.append(createIcon('0 0 12 14', logoPaths));
  track.append(knob);
  toggle.append(track);

  cog.type = 'button';
  cog.append(createIcon('0 0 24 24', settingsPaths));

  isolateEvents(element, ['mousedown', 'click', 'dblclick']);
  isolateButtonKeys(element);
  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-disabled') !== 'true') {
      onToggle();
    }
  });
  cog.addEventListener('click', onSettings);
  element.append(toggle, cog);

  return {
    element,
    update: ({ isEnabled, isAvailable }) => {
      toggle.setAttribute('aria-checked', String(isEnabled && isAvailable));
      toggle.setAttribute('aria-disabled', String(!isAvailable));
      setLabel(
        toggle,
        !isAvailable
          ? t('youtube.no_subtitles')
          : isEnabled
            ? t('youtube.turn_off')
            : t('youtube.turn_on')
      );
      setLabel(cog, t('youtube.settings'));
    },
  };
};

// The player hides some of its buttons instead of removing them,
// so the :first-child selector is not enough.
const isFirstVisible = (element: HTMLElement): boolean => {
  let previous = element.previousElementSibling;
  while (previous) {
    if (previous.getBoundingClientRect().width > 0) {
      return false;
    }
    previous = previous.previousElementSibling;
  }
  return true;
};

/**
 * Puts the controls next to the captions button of the player.
 */
export const mountControls = (player: HTMLElement, controls: HTMLElement) => {
  insertControls(player, controls);
  // Nothing has a size while the whole bar is hidden.
  if (controls.offsetWidth > 0) {
    controls.toggleAttribute(firstAttribute, isFirstVisible(controls));
  }
};

const insertControls = (player: HTMLElement, controls: HTMLElement) => {
  if (player.contains(controls)) {
    return;
  }

  const captionsButton = player.querySelector('.ytp-subtitles-button');
  if (captionsButton) {
    captionsButton.before(controls);
    return;
  }

  player.querySelector('.ytp-right-controls')?.prepend(controls);
};
