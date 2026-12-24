import { browser } from '@vocably/browser';
import { defineCustomElements } from '@vocably/extension-content-ui/loader';
import '@webcomponents/custom-elements';
import { map, merge, Subject, take, timer } from 'rxjs';
import { api, ApiConfigOptions, configureApi } from './api';
import { browserEnv } from './browserEnv';
import { createButton, destroyButton } from './button';
import {
  configureContentScript,
  contentScriptConfiguration,
  ContentScriptConfiguration,
} from './configuration';
import { contextLanguages } from './contextLanguages';
import { detectLanguage } from './detectLanguage';
import { getContext } from './getContext';
import { getText } from './getText';
import { createPopup, destroyAllOverlays, popupAlreadyExists } from './popup';

export { lookUpRelatedWord } from './popup';
import { getGlobalRect } from './position';
import { getSelection, isValidSelection, TextSelection } from './selection';
import { initWordSelection } from './wordSelection';
import {
  initYoutube,
  InitYouTubeOptions,
  isYouTubeText,
  pauseYouTube,
} from './youtube';

type RegisterContentScriptOptions = {
  api: ApiConfigOptions;
  youTube: InitYouTubeOptions;
  contentScript: Partial<ContentScriptConfiguration>;
};

const onCreateSelectionTimeout = async () => {
  try {
    await api.ping();
  } catch {
    return;
  }

  destroyButton();

  const selection = getSelection();
  if (!isValidSelection(selection)) {
    return;
  }

  await createButton(selection);
};

let createSelectionTimeout: ReturnType<typeof setTimeout> | null = null;

const onTextSelect = async () => {
  if (createSelectionTimeout) {
    clearTimeout(createSelectionTimeout);
    createSelectionTimeout = null;
  }

  createSelectionTimeout = setTimeout(onCreateSelectionTimeout, 500);
};

let selectionFixIntervalId: ReturnType<typeof setInterval> | null = null;

const enableSelectionChangeDetection = () => {
  if (!contentScriptConfiguration.displayMobileLookupButton) {
    return;
  }

  document.removeEventListener('selectionchange', onTextSelect, false);
  document.addEventListener('selectionchange', onTextSelect, false);

  if (selectionFixIntervalId) {
    clearInterval(selectionFixIntervalId);
  }

  // Resubscribe to selectionchange event because
  // the motherfucking iOS Safari is losing it.
  selectionFixIntervalId = setInterval(() => {
    document.removeEventListener('selectionchange', onTextSelect, false);
    document.addEventListener('selectionchange', onTextSelect, false);
  }, 1000);
};

const isInSelection = (element: HTMLElement, selection: TextSelection) => {
  if (!selection || selection.rangeCount === 0) {
    return false;
  }

  for (let i = 0; i < selection.rangeCount; i++) {
    const range = selection.getRangeAt(i);
    if (range.intersectsNode(element)) {
      return true;
    }
  }

  return false;
};

const isClickableElement = (element: HTMLElement): boolean => {
  if (
    ['A', 'BUTTON', 'INPUT', 'TEXTAREA', 'SELECT', 'VOCABLY-POPUP'].includes(
      element.tagName
    )
  ) {
    return true;
  }

  const root = element.getRootNode();
  const parent =
    element.parentElement ??
    (root instanceof ShadowRoot ? (root.host as HTMLElement) : null);

  if (parent) {
    return isClickableElement(parent);
  }

  return false;
};

// Events from inside a shadow root are retargeted to its host,
// so use the original target to recognize clickable elements there.
const getEventTarget = (event: Event): HTMLElement =>
  (event.composedPath()[0] ?? event.target) as HTMLElement;

const doubleClick$ = new Subject<void>();

const onMouseUp = async (event: MouseEvent) => {
  const selection = getSelection();

  if (!selection) {
    return;
  }

  if (
    isClickableElement(getEventTarget(event)) &&
    !isInSelection(getEventTarget(event), selection)
  ) {
    return;
  }

  try {
    await api.ping();
  } catch {
    return;
  }

  destroyButton();

  if (!isValidSelection(selection)) {
    return;
  }

  merge(doubleClick$.pipe(map(() => true)), timer(50).pipe(map(() => false)))
    .pipe(take(1))
    .subscribe(async (doubleClick) => {
      if (doubleClick) {
        return;
      }

      const settings = await api.getSettings();

      if (settings.showOnSelection) {
        await showPopup({
          isTouchscreen: false,
        });

        return;
      }

      // This is the attempt to make the "Double click" functionality
      // work in Lemur browser on Android.
      // The mouse event is not trusted in Lemur on Android.
      if (
        event.isTrusted === false &&
        browser.getOS().name === 'Android' &&
        settings.showOnDoubleClick
      ) {
        destroyAllOverlays();
        await showOnDbClick({ isTouchscreen: true })();
      }

      if (!settings.hideSelectionButton) {
        await createButton(selection, event);
      }
    });
};

type AutoShowOptions = {
  isTouchscreen: boolean;
  initiator?: string;
};

const showOnDbClick = (options: AutoShowOptions) => async () => {
  const settings = await api.getSettings();
  if (!settings.showOnDoubleClick) {
    return;
  }

  doubleClick$.next();

  await showPopup(options);
};

const showPopup = async (options: AutoShowOptions) => {
  const selection = getSelection();
  if (!isValidSelection(selection)) {
    return;
  }

  const text = getText(selection);

  if (popupAlreadyExists(text)) {
    return;
  }

  const detectedLanguage = await detectLanguage(selection);
  const context =
    detectedLanguage && contextLanguages.includes(detectedLanguage)
      ? getContext(selection)
      : undefined;

  await createPopup({
    detectedLanguage,
    text,
    context,
    globalRect: getGlobalRect(selection.getRangeAt(0).getBoundingClientRect()),
    isTouchscreen: options.isTouchscreen,
    initiator: options.initiator,
  });
};

const onMouseDown = async (event: MouseEvent) => {
  if (isClickableElement(getEventTarget(event))) {
    return;
  }

  try {
    await api.ping();
  } catch {
    return;
  }

  destroyButton();
};

// Any mousedown inside the popup starts a new interaction there,
// so the button left from a previous selection is no longer relevant.
const onPopupMouseDown = () => {
  destroyButton();
};

const isInsidePopup = (event: Event) =>
  event
    .composedPath()
    .some((node) => (node as Element).tagName === 'VOCABLY-POPUP');

const onPageEvent =
  (handler: (event: MouseEvent) => unknown) => (event: MouseEvent) => {
    if (!isInsidePopup(event)) {
      handler(event);
    }
  };

const onPopupEvent =
  (handler: (event: MouseEvent) => unknown) => (event: MouseEvent) => {
    if (isInsidePopup(event)) {
      handler(event);
    }
  };

let lastShiftPressed: number = 0;
const showOnHotKey = async (event: KeyboardEvent) => {
  if (event.key !== 'Shift') {
    return;
  }

  const settings = await api.getSettings();
  if (!settings.showOnHotKey) {
    return;
  }

  const now = new Date().getTime();
  if (now - lastShiftPressed <= 500) {
    await showPopup({
      isTouchscreen: false,
    });
    return;
  }

  lastShiftPressed = now;
};

export const registerContentScript = async (
  {
    api: apiOptions,
    youTube: youTubeOptions,
    contentScript,
  }: RegisterContentScriptOptions = {
    api: {},
    youTube: { ytHosts: ['www.youtube.com'] },
    contentScript: {
      askForRatingEnabled: false,
      displayMobileLookupButton: false,
      allowFirstTranslationCongratulation: false,
    },
  }
) => {
  configureApi(apiOptions);
  defineCustomElements();
  configureContentScript(contentScript);
  // Has to be the first one to listen to the mouse events, so it's able to keep
  // the events of its own clicks and drags from the listeners below.
  const wordSelection = initWordSelection({
    onStart: (word) => {
      destroyButton();
      if (isYouTubeText(word)) {
        // The text can't change while it's being selected.
        pauseYouTube();
      }
    },
    onSelect: async (range) => {
      if (!isYouTubeText(range)) {
        await showPopup({ isTouchscreen: false });
        return;
      }

      api.incrementYouTubeCounter('translated');
      await showPopup({ isTouchscreen: false, initiator: 'youtube' });
    },
  });
  initYoutube(youTubeOptions, { onSubtitleChange: wordSelection.refresh });

  document.addEventListener('mouseup', onPageEvent(onMouseUp));
  document.addEventListener('mousedown', onPageEvent(onMouseDown));
  // The popup overlay stops mouse events from propagating past the body,
  // so events inside the popup are caught on the way down instead.
  window.addEventListener('mouseup', onPopupEvent(onMouseUp), true);
  window.addEventListener('mousedown', onPopupEvent(onPopupMouseDown), true);
  document.addEventListener('keyup', showOnHotKey);

  document.addEventListener(
    'dblclick',
    showOnDbClick({ isTouchscreen: false })
  );

  // A web page that embeds the content script has no extension runtime.
  browserEnv?.runtime?.onMessage?.addListener((request) => {
    if (request && request.action === 'contextMenuTranslateClicked') {
      showPopup({ isTouchscreen: false });
    }
  });

  enableSelectionChangeDetection();
};
