import { detectLocale } from '@vocably/browser-i18n';
import { setLocale } from '@vocably/extension-content-ui/src/i18n';
import {
  defaultYouTubeSettings,
  YouTubeSettings,
} from '@vocably/extension-messages';
import { GoogleLanguage } from '@vocably/model';
import { api } from './api';
import { browserEnv } from './browserEnv';
import { destroyButton } from './button';
import { destroyAllOverlays } from './popup';
import { isDirectSelection } from './wordSelection/directSelection';
import { createControls, mountControls } from './youtube/controls';
import { Cue, findDisplayedCue, findStartedCue } from './youtube/cues';
import { ignoreClick, isolateEvents } from './youtube/dom';
import { createLayer } from './youtube/layer';
import { loadSubtitles } from './youtube/loadSubtitles';
import {
  createAutoPause,
  getNavigationStep,
  getStepTime,
  NavigationStep,
} from './youtube/navigation';
import { createNavigationButtons } from './youtube/navigationButtons';
import { animateIn, animateOut, animateUnfold } from './youtube/animation';
import {
  CaptionTrack,
  PageRequest,
  PageState,
  requestEventName,
  stateEventName,
} from './youtube/protocol';
import {
  activeAttribute,
  setYouTubeStyles,
  youTubeClassNames,
} from './youtube/styles';
import { isSameLanguage, pickTrack, pickTranslation } from './youtube/tracks';
import {
  createTranscript,
  mountTranscript,
  Transcript,
} from './youtube/transcript';

export type InitYouTubeOptions = {
  ytHosts: string[];
};

type YouTubeCallbacks = {
  // The text under the cursor may be different now.
  onSubtitleChange: () => void;
};

type Session = {
  videoId: string;
  page: PageState | null;
  track: CaptionTrack | null;
  // What is displayed or being loaded at the moment.
  cuesKey: string | null;
  translationKey: string | null;
  cues: Cue[];
  translation: Cue[];
  hasLoadingFailed: boolean;
  hasTranslationFailed: boolean;
};

const watchInterval = 500;

const createSession = (videoId: string): Session => ({
  videoId,
  page: null,
  track: null,
  cuesKey: null,
  translationKey: null,
  cues: [],
  translation: [],
  hasLoadingFailed: false,
  hasTranslationFailed: false,
});

const getVideoId = (): string | null =>
  window.location.pathname === '/watch'
    ? new URLSearchParams(window.location.search).get('v')
    : null;

const getPlayer = (): HTMLElement | null =>
  document.querySelector<HTMLElement>('#movie_player');

// A click there plays or pauses the video.
const isVideoSurface = (target: EventTarget | null): boolean =>
  target instanceof Element &&
  (getPlayer()?.contains(target) ?? false) &&
  !target.closest(
    `button, a, .ytp-chrome-top, .ytp-chrome-bottom, .${youTubeClassNames.layer}`
  );

const getVideo = (): HTMLVideoElement | null =>
  getPlayer()?.querySelector('video') ?? null;

export const isYouTubeText = (range: Range | null): boolean =>
  isDirectSelection(range?.startContainer ?? null);

export const pauseYouTube = () => {
  getVideo()?.pause();
};

export const initYoutube = async (
  options: InitYouTubeOptions,
  { onSubtitleChange }: YouTubeCallbacks
) => {
  // YouTube's own iframes run the content script as well.
  if (
    !options.ytHosts.includes(window.location.host) ||
    window.top !== window
  ) {
    return;
  }

  api.incrementYouTubeCounter('opened');

  let settings: YouTubeSettings = defaultYouTubeSettings;
  let studyLanguage: GoogleLanguage | null = null;
  let targetLanguage: GoogleLanguage = 'en';

  const loadLanguages = async () => {
    const [{ locale: storedLocale }, source, target] = await Promise.all([
      api.getSettings(),
      api.getInternalSourceLanguage(),
      api.getInternalProxyLanguage(),
    ]);
    const locale = storedLocale ?? detectLocale();
    setLocale(locale);
    studyLanguage = source;
    targetLanguage = target ?? locale;
  };

  const [storedSettings] = await Promise.all([
    api.getSettings(),
    loadLanguages(),
  ]);
  settings = { ...defaultYouTubeSettings, ...storedSettings.youTube };
  setYouTubeStyles();

  let session: Session | null = null;
  let transcript: Transcript | null = null;
  let settingsPopup: HTMLVocablyYoutubeSettingsElement | null = null;
  let playedVideo: HTMLVideoElement | null = null;
  let displayedCue = -1;
  let frame = 0;
  let shouldPause = createAutoPause();

  const navigationButtons = createNavigationButtons((step) => goToStep(step));
  const layer = createLayer(navigationButtons.element);
  const controls = createControls({
    onToggle: () => changeSettings({ isEnabled: !settings.isEnabled }),
    onSettings: () => (settingsPopup ? closeSettings() : openSettings()),
  });

  const getTranslationLanguage = (): GoogleLanguage =>
    settings.translationLanguage ?? targetLanguage;

  const isAvailable = (): boolean =>
    !session?.page || (!session.page.isLive && session.page.tracks.length > 0);

  const isActive = (): boolean =>
    settings.isEnabled && session !== null && session.cues.length > 0;

  const isAdShowing = (): boolean =>
    getPlayer()?.classList.contains('ad-showing') ?? false;

  const requestState = (current: Session) => {
    const request: PageRequest = {
      videoId: current.videoId,
      isTokenNeeded: settings.isEnabled,
    };
    document.dispatchEvent(
      new CustomEvent(requestEventName, { detail: JSON.stringify(request) })
    );
  };

  const loadTranslation = async (current: Session) => {
    const { page, track } = current;
    if (!page?.token || !track) {
      return;
    }

    const language = getTranslationLanguage();
    const isNeeded =
      settings.showTranslation && !isSameLanguage(language, track.languageCode);
    const key = isNeeded ? `${track.id}>${language}` : null;
    if (current.translationKey === key) {
      return;
    }

    const show = (cues: Cue[], hasFailed: boolean) => {
      // Something else was requested while it was loading.
      if (current !== session || current.translationKey !== key) {
        return;
      }
      current.translation = cues;
      current.hasTranslationFailed = hasFailed;
      transcript?.setTranslation(cues);
      render();
    };

    current.translationKey = key;
    show([], false);
    if (!isNeeded) {
      return;
    }

    const source = pickTranslation(
      page.tracks,
      track,
      language,
      page.translationLanguages
    );
    if (!source) {
      show([], true);
      return;
    }

    try {
      show(
        await loadSubtitles(
          current.videoId,
          source.track,
          page.token,
          source.translateTo
        ),
        false
      );
    } catch {
      show([], true);
    }
  };

  const loadCues = async (current: Session) => {
    const { page } = current;
    if (!page || !settings.isEnabled || !isAvailable()) {
      return;
    }

    const track = pickTrack(
      page.tracks,
      settings.subtitles,
      studyLanguage,
      page.defaultTrackId
    );
    current.track = track;
    if (!track || !page.token) {
      return;
    }

    if (current.cuesKey === track.id) {
      await loadTranslation(current);
      return;
    }

    const show = (cues: Cue[], hasFailed: boolean) => {
      if (current !== session || current.cuesKey !== track.id) {
        return;
      }
      current.cues = cues;
      current.hasLoadingFailed = hasFailed;
      shouldPause = createAutoPause();
      layer.setLanguage(track.languageCode);
      transcript?.setCues(cues, track.languageCode);
      displayedCue = -1;
      render();
    };

    current.cuesKey = track.id;
    show([], false);
    loadTranslation(current);

    try {
      show(await loadSubtitles(current.videoId, track, page.token), false);
      transcript?.setTranslation(current.translation);
    } catch {
      show([], true);
    }
  };

  const updateSettingsPopup = () => {
    if (!settingsPopup) {
      return;
    }

    settingsPopup.settings = settings;
    settingsPopup.tracks = isAvailable() ? (session?.page?.tracks ?? []) : [];
    settingsPopup.trackId = session?.track?.id ?? null;
    settingsPopup.translationLanguage = getTranslationLanguage();
    settingsPopup.hasLoadingFailed = session?.hasLoadingFailed ?? false;
    settingsPopup.hasTranslationFailed = session?.hasTranslationFailed ?? false;
  };

  // The transcript of the previous video gives way to the next one in place.
  const isTranscriptLoading = (): boolean =>
    transcript !== null &&
    settings.isEnabled &&
    session !== null &&
    isAvailable() &&
    !session.hasLoadingFailed;

  const updateTranscript = () => {
    if (!isActive() && !isTranscriptLoading()) {
      transcript?.element.remove();
      transcript = null;
      return;
    }

    if (!transcript) {
      transcript = createTranscript({
        onSeek: (time) => seek(time + 0.01),
        onToggle: () =>
          changeSettings({ showTranscript: !settings.showTranscript }),
      });
      transcript.setCues(session!.cues, session!.track?.languageCode ?? '');
      transcript.setTranslation(session!.translation);
      displayedCue = -1;
    }
    // Before it's on the page, where the change would be animated.
    transcript.setExpanded(settings.showTranscript);
    const isNew = !transcript.element.isConnected;
    mountTranscript(transcript.element);
    if (isNew && transcript.element.isConnected) {
      animateUnfold(transcript.element);
    }
  };

  const renderSubtitle = () => {
    const video = getVideo();
    if (!isActive() || !session || !video) {
      return;
    }

    const { cues, translation } = session;
    const index = findDisplayedCue(cues, video.currentTime);
    const translationIndex = findDisplayedCue(translation, video.currentTime);
    const hasChanged = layer.render(
      cues[index]?.text ?? '',
      translation[translationIndex]?.text ?? ''
    );

    if (index !== displayedCue) {
      displayedCue = index;
      transcript?.setCurrent(index);
    }

    if (hasChanged) {
      onSubtitleChange();
    }
  };

  // Brings everything on the page in line with the state.
  const render = () => {
    const player = getPlayer();
    if (!player) {
      return;
    }

    controls.update({
      isEnabled: settings.isEnabled,
      isAvailable: isAvailable(),
    });

    if (session) {
      mountControls(player, controls.element);
    } else {
      controls.element.remove();
    }

    navigationButtons.update(settings.showNavigation);
    player.toggleAttribute(activeAttribute, isActive());
    if (isActive()) {
      if (layer.element.parentElement !== player) {
        player.append(layer.element);
      }
    } else {
      layer.element.remove();
    }

    updateTranscript();
    updateSettingsPopup();
    renderSubtitle();
  };

  const onFrame = () => {
    frame = requestAnimationFrame(onFrame);
    const video = getVideo();
    if (!isActive() || !session || !video || isAdShowing()) {
      return;
    }

    if (
      settings.autoPause &&
      !video.paused &&
      shouldPause(session.cues, video.currentTime)
    ) {
      video.pause();
      // The subtitle that has just ended stays on the screen.
      return;
    }

    if (!settings.autoPause || !video.paused || video.seeking) {
      renderSubtitle();
    }
  };

  const seek = (time: number) => {
    const video = getVideo();
    if (video) {
      video.currentTime = time;
    }
  };

  // Returns whether there is a subtitle to go to.
  const goToStep = (step: NavigationStep): boolean => {
    const video = getVideo();
    if (!video || !session || !isActive() || isAdShowing()) {
      return false;
    }

    // Auto-pause stops so close to the next subtitle that it counts as the
    // current one, while the one that has just ended is still displayed.
    const heldCue =
      settings.autoPause && video.paused
        ? session.cues[displayedCue]
        : undefined;
    const time = getStepTime(
      session.cues,
      heldCue?.start ?? video.currentTime,
      step
    );
    if (time === null) {
      return false;
    }

    seek(time);
    video.play().catch(() => {});
    return true;
  };

  const changeSettings = async (change: Partial<YouTubeSettings>) => {
    settings = { ...settings, ...change };
    if (!settings.isEnabled) {
      // The button that opens them is about to disappear.
      closeSettings();
    }
    render();
    if (session) {
      requestState(session);
      loadCues(session);
    }
    await api.setSettings({ youTube: settings });
  };

  const onOutsideClick = (event: Event) => {
    const path = event.composedPath();
    if (
      settingsPopup &&
      !path.includes(settingsPopup) &&
      !path.includes(controls.element)
    ) {
      closeSettings();
      if (isVideoSurface(event.target)) {
        ignoreClick();
      }
    }
  };

  const onSettingsKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.stopImmediatePropagation();
      closeSettings();
    }
  };

  const closeSettings = () => {
    if (settingsPopup) {
      animateOut(settingsPopup);
    }
    settingsPopup = null;
    window.removeEventListener('pointerdown', onOutsideClick, true);
    window.removeEventListener('keydown', onSettingsKeyDown, true);
  };

  const openSettings = () => {
    const player = getPlayer();
    if (!player) {
      return;
    }

    settingsPopup = document.createElement('vocably-youtube-settings');
    settingsPopup.classList.add(youTubeClassNames.settings);
    isolateEvents(settingsPopup, [
      'mousedown',
      'mouseup',
      'click',
      'dblclick',
      'contextmenu',
      'keydown',
      'keyup',
      'wheel',
    ]);
    settingsPopup.addEventListener('settingsChange', (event) =>
      changeSettings((event as CustomEvent<Partial<YouTubeSettings>>).detail)
    );
    settingsPopup.addEventListener('trackChange', (event) => {
      const trackId = (event as CustomEvent<string>).detail;
      const track = session?.page?.tracks.find(({ id }) => id === trackId);
      if (track) {
        changeSettings({
          subtitles: { trackId, languageCode: track.languageCode },
        });
      }
    });
    settingsPopup.addEventListener('close', closeSettings);
    updateSettingsPopup();
    refreshLanguages();
    player.append(settingsPopup);
    animateIn(settingsPopup);
    window.addEventListener('pointerdown', onOutsideClick, true);
    window.addEventListener('keydown', onSettingsKeyDown, true);
  };

  const onPageState = (event: Event) => {
    let page: PageState;
    try {
      page = JSON.parse((event as CustomEvent<string>).detail);
    } catch {
      return;
    }

    if (!session || page.videoId !== session.videoId) {
      return;
    }

    session.page = page;
    loadCues(session);
    render();
  };

  const refreshLanguages = async () => {
    try {
      await loadLanguages();
    } catch {
      // The extension was updated, see `watch`.
      return;
    }
    if (session) {
      loadCues(session);
    }
    updateSettingsPopup();
  };

  const onPlay = () => {
    window.getSelection()?.removeAllRanges();
    destroyAllOverlays();
    destroyButton();
    // They may have been changed in the popup that was open.
    refreshLanguages();
  };

  // The player, its shortcuts and the navigation buttons all end up here.
  const onSeeking = () => {
    const video = getVideo();
    if (!isActive() || !session || !video || isAdShowing()) {
      return;
    }

    renderSubtitle();
    transcript?.goTo(findStartedCue(session.cues, video.currentTime));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const step = getNavigationStep(event);
    if (
      step === null ||
      document.querySelector('vocably-popup') ||
      // These keys look around in 360° videos.
      getPlayer()?.querySelector('.ytp-webgl-spherical') ||
      !goToStep(step)
    ) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
  };

  const destroy = () => {
    clearInterval(watcher);
    cancelAnimationFrame(frame);
    document.removeEventListener(stateEventName, onPageState);
    window.removeEventListener('keydown', onKeyDown, true);
    playedVideo?.removeEventListener('play', onPlay);
    playedVideo?.removeEventListener('seeking', onSeeking);
    closeSettings();
    session = null;
    render();
  };

  // YouTube changes videos and rebuilds the player without reloading the page.
  const watch = () => {
    // An updated extension leaves the old content script on the page.
    if (!browserEnv?.runtime?.id) {
      destroy();
      return;
    }

    const videoId = getPlayer() ? getVideoId() : null;
    if (videoId !== (session?.videoId ?? null)) {
      closeSettings();
      session = videoId ? createSession(videoId) : null;
      transcript?.setCues([], '');
      displayedCue = -1;
    }

    const video = session ? getVideo() : null;
    if (video !== playedVideo) {
      playedVideo?.removeEventListener('play', onPlay);
      playedVideo?.removeEventListener('seeking', onSeeking);
      video?.addEventListener('play', onPlay);
      video?.addEventListener('seeking', onSeeking);
      playedVideo = video;
    }

    if (
      session &&
      (!session.page || (settings.isEnabled && !session.page.token))
    ) {
      requestState(session);
    }

    render();
  };

  document.addEventListener(stateEventName, onPageState);
  window.addEventListener('keydown', onKeyDown, true);
  const watcher = setInterval(watch, watchInterval);
  onFrame();
  watch();
};
