/**
 * The messages between the content script and the script that runs in the world
 * of the YouTube page. They are sent as JSON strings, because objects don't
 * cross the border between the worlds in every browser.
 */
export const requestEventName = 'vocably-youtube-request';
export const stateEventName = 'vocably-youtube-state';

// Set on the player while its own captions are on only to get the token.
export const probeAttribute = 'data-vocably-captions-probe';

export type PageRequest = {
  videoId: string;
  // The player has to be asked for the token when it isn't known yet.
  isTokenNeeded: boolean;
};

export type CaptionTrack = {
  id: string;
  url: string;
  name: string;
  languageCode: string;
  isGenerated: boolean;
  isTranslatable: boolean;
};

export type PageState = {
  videoId: string;
  isLive: boolean;
  tracks: CaptionTrack[];
  defaultTrackId: string | null;
  translationLanguages: string[];
  // The parameters YouTube requires to download the subtitles. Null until the
  // player has downloaded captions itself.
  token: Record<string, string> | null;
};
