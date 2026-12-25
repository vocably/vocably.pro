import { t } from '@vocably/extension-content-ui/src/i18n';
import { createElement, createIcon, isolateEvents } from './dom';
import { youTubeClassNames } from './styles';

// Drawn for 12x14px, the size of the icon in the styles.
const logoPaths = [
  'M11.1141 2.47849H0.885906C0.402685 2.47849 0 2.86546 0 3.36529V9.16984C0 9.65355 0.386577 10.0566 0.885906 10.0566H1.56242V12.1527C1.56242 12.5881 1.80403 12.975 2.1745 13.1685C2.31946 13.2491 2.48054 13.2814 2.64161 13.2814C2.88322 13.2814 3.10872 13.2008 3.31812 13.0556L6.70067 10.0728H11.1141C11.5973 10.0728 12 9.68579 12 9.18595V3.38141C12 2.88158 11.5973 2.47849 11.1141 2.47849ZM2.85101 12.443C2.70604 12.5558 2.57718 12.5074 2.52886 12.4752C2.48054 12.443 2.35168 12.3623 2.35168 12.1527V6.46104C2.35168 6.0902 2.60939 5.542 2.89933 5.30014L6.08859 2.52687V9.58905L2.85101 12.443Z',
  'M9.95436 0.688754C9.95436 0.205042 9.43892 -0.262558 8.82684 0.172783L6.74899 1.93027H9.95436V0.688754Z',
];

const cogPaths = [
  'M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z',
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

const setLabel = (element: HTMLElement, label: string) => {
  element.title = label;
  element.setAttribute('aria-label', label);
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
  cog.append(createIcon('0 0 24 24', cogPaths));

  isolateEvents(element, ['mousedown', 'click', 'dblclick']);
  // The player would react to the keys that press the buttons.
  ['keydown', 'keyup'].forEach((name) =>
    element.addEventListener(name, (event) => {
      if (['Enter', 'Space'].includes((event as KeyboardEvent).code)) {
        event.stopPropagation();
      }
    })
  );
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

/**
 * Puts the controls next to the captions button of the player.
 */
export const mountControls = (player: HTMLElement, controls: HTMLElement) => {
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
