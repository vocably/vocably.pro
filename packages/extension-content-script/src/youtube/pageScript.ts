import {
  CaptionTrack,
  PageRequest,
  PageState,
  probeAttribute,
  requestEventName,
  stateEventName,
} from './protocol';

type Player = HTMLElement & {
  getPlayerResponse?: () => any;
  isSubtitlesOn?: () => boolean;
  toggleSubtitles?: () => void;
  toggleSubtitlesOn?: () => void;
};

const tokenParams = ['pot', 'potc', 'c'];
const probeInterval = 500;
const probeTimeout = 4000;
const maxProbes = 3;

const tokens = new Map<string, Record<string, string>>();

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const getPlayer = (): Player | null =>
  document.querySelector<Player>('#movie_player');

const getCurrentVideoId = (): string | null =>
  new URLSearchParams(window.location.search).get('v');

/**
 * Remembers the parameters of the player's request for captions. YouTube
 * doesn't require `pot` from everybody. Without it the parameters are only good
 * after the player has got the captions: the response is empty when `pot` is
 * required.
 */
const observeUrl = (rawUrl: unknown, isAnswered: boolean) => {
  try {
    const url = new URL(String(rawUrl), window.location.href);
    const videoId = url.searchParams.get('v');
    if (!isCaptionsUrl(rawUrl) || !videoId) {
      return;
    }

    const hasPot = !!url.searchParams.get('pot');
    if (!hasPot && (!isAnswered || tokens.has(videoId))) {
      return;
    }

    const token: Record<string, string> = {};
    tokenParams.forEach((name) => {
      const value = url.searchParams.get(name);
      if (value) {
        token[name] = value;
      }
    });

    tokens.set(videoId, token);
    sendState(videoId);
  } catch {
    // The page must never notice that its requests are observed.
  }
};

const isCaptionsUrl = (rawUrl: unknown): boolean => {
  try {
    return new URL(String(rawUrl), window.location.href).pathname.endsWith(
      '/api/timedtext'
    );
  } catch {
    return false;
  }
};

const hasContent = (request: XMLHttpRequest): boolean => {
  if (request.status !== 200) {
    return false;
  }
  const { response } = request;
  return response instanceof ArrayBuffer
    ? response.byteLength > 0
    : response instanceof Blob
      ? response.size > 0
      : !!response;
};

const observeRequests = () => {
  const { open } = XMLHttpRequest.prototype;
  XMLHttpRequest.prototype.open = function (
    this: XMLHttpRequest,
    ...args: any[]
  ) {
    const url = args[1];
    if (isCaptionsUrl(url)) {
      observeUrl(url, false);
      this.addEventListener(
        'load',
        () => {
          if (hasContent(this)) {
            observeUrl(url, true);
          }
        },
        { once: true }
      );
    }
    return (open as Function).apply(this, args);
  } as typeof open;

  const { fetch } = window;
  window.fetch = function (this: unknown, ...args: any[]) {
    const url = args[0] instanceof Request ? args[0].url : args[0];
    const response: Promise<Response> = (fetch as Function).apply(
      this ?? window,
      args
    );
    if (isCaptionsUrl(url)) {
      observeUrl(url, false);
      response
        .then(async (result) => {
          if (result.ok && (await result.clone().text())) {
            observeUrl(url, true);
          }
        })
        .catch(() => {});
    }
    return response;
  } as typeof fetch;
};

const getText = (text: any): string =>
  text?.simpleText ??
  (text?.runs ?? []).map((run: any) => run?.text ?? '').join('');

const getState = (videoId: string): PageState | null => {
  const response = getPlayer()?.getPlayerResponse?.();
  // The player still has the previous video right after the navigation.
  if (response?.videoDetails?.videoId !== videoId) {
    return null;
  }

  const captions = response.captions?.playerCaptionsTracklistRenderer;
  const captionTracks: any[] = captions?.captionTracks ?? [];
  const audioTrack =
    captions?.audioTracks?.[captions.defaultAudioTrackIndex ?? 0];
  const defaultTrack =
    captionTracks[
      audioTrack?.defaultCaptionTrackIndex ??
        audioTrack?.captionTrackIndices?.[0] ??
        0
    ] ?? captionTracks[0];

  return {
    videoId,
    isLive: response.videoDetails.isLive === true,
    tracks: captionTracks.map(
      (track): CaptionTrack => ({
        id: track.vssId,
        url: new URL(track.baseUrl, window.location.href).toString(),
        name: getText(track.name),
        languageCode: track.languageCode,
        isGenerated: track.kind === 'asr',
        isTranslatable: track.isTranslatable === true,
      })
    ),
    defaultTrackId: defaultTrack?.vssId ?? null,
    translationLanguages: (captions?.translationLanguages ?? []).map(
      (language: any) => language.languageCode
    ),
    token: tokens.get(videoId) ?? null,
  };
};

const sendState = (videoId: string) => {
  const state = getState(videoId);
  if (state) {
    document.dispatchEvent(
      new CustomEvent(stateEventName, { detail: JSON.stringify(state) })
    );
  }
};

const isReadyForProbe = (player: Player): boolean => {
  const video = player.querySelector('video');
  return (
    video !== null &&
    video.currentTime > 0 &&
    video.readyState >= 2 &&
    !player.classList.contains('ad-showing')
  );
};

let probedVideoId: string | null = null;

/**
 * The token is only known after the player has loaded captions itself. When
 * they are off, they get turned on for a moment, and then off again.
 */
const probeToken = async (videoId: string) => {
  if (probedVideoId === videoId) {
    return;
  }
  probedVideoId = videoId;

  const isNeeded = () =>
    getCurrentVideoId() === videoId && !tokens.has(videoId);
  let probes = 0;

  try {
    while (isNeeded() && probes < maxProbes) {
      await wait(probeInterval);

      const player = getPlayer();
      if (
        !player?.toggleSubtitles ||
        !player.toggleSubtitlesOn ||
        !player.isSubtitlesOn ||
        !isReadyForProbe(player) ||
        !isNeeded()
      ) {
        continue;
      }

      probes++;
      const wasOn = player.isSubtitlesOn();
      player.setAttribute(probeAttribute, '');

      try {
        if (wasOn) {
          player.toggleSubtitles();
          await wait(100);
        }
        player.toggleSubtitlesOn();

        const deadline = Date.now() + probeTimeout;
        while (isNeeded() && Date.now() < deadline) {
          await wait(50);
        }
      } finally {
        if (player.isSubtitlesOn() !== wasOn) {
          player.toggleSubtitles();
        }
        player.removeAttribute(probeAttribute);
      }
    }
  } finally {
    if (probedVideoId === videoId) {
      probedVideoId = null;
    }
  }
};

export const registerYouTubePageScript = () => {
  observeRequests();

  document.addEventListener(requestEventName, (event) => {
    let request: PageRequest;
    try {
      request = JSON.parse((event as CustomEvent<string>).detail);
    } catch {
      return;
    }

    if (request.videoId !== getCurrentVideoId()) {
      return;
    }

    sendState(request.videoId);

    if (request.isTokenNeeded && !tokens.has(request.videoId)) {
      probeToken(request.videoId);
    }
  });
};
