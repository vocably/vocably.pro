import { enableDirectSelection } from '../wordSelection/directSelection';
import { createElement, isolateEvents, setText } from './dom';
import { youTubeClassNames } from './styles';

export type Layer = {
  element: HTMLElement;
  setLanguage: (language: string) => void;
  // Returns whether the subtitle has changed.
  render: (subtitle: string, translation: string) => boolean;
};

export const createLayer = (navigation: HTMLElement): Layer => {
  const element = createElement('div', youTubeClassNames.layer);
  const lines = createElement('div', youTubeClassNames.lines);
  const subtitle = createElement('div', youTubeClassNames.subtitle);
  const translation = createElement('div', youTubeClassNames.translation);

  subtitle.dir = 'auto';
  translation.dir = 'auto';
  enableDirectSelection(subtitle);
  [subtitle, translation].forEach((line) =>
    isolateEvents(line, ['mousedown', 'click', 'dblclick', 'contextmenu'])
  );

  lines.append(subtitle, translation);
  element.append(navigation, lines);

  return {
    element,
    setLanguage: (language) => {
      subtitle.lang = language;
    },
    render: (subtitleText, translationText) => {
      setText(translation, translationText);
      return setText(subtitle, subtitleText);
    },
  };
};
