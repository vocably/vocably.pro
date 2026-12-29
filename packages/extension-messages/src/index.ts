import { createExternalMessage, createMessage } from '@vocably/hermes';
import {
  AddCardPayload,
  AttachTagPayload,
  AudioPronunciationPayload,
  AudioPronunciationResponse,
  DeleteTagPayload,
  DetachTagPayload,
  DirectAnalyzePayload,
  ExplainPayload,
  Explanation,
  GoogleLanguage,
  LanguageDeck,
  LanguagePairs,
  QualityVotePayload,
  RateInteractionPayload,
  RemoveCardPayload,
  Result,
  ReverseAnalyzePayload,
  TranslationCards,
  UpdateCardPayload,
  UpdateTagPayload,
  Locale,
  CardsLimit,
  BatchUnitOfSpeechAnalyzePayload,
  BatchUnitOfSpeechAnalysis,
} from '@vocably/model';

const createScope =
  (scope: string): typeof createMessage =>
  (identifier: string) =>
    createMessage(`${scope}.${identifier}`);

const createScopedMessage = createScope('vocably');

export const [isLoggedIn, onIsLoggedInRequest] = createScopedMessage<
  void,
  boolean
>('isLoggedIn');

export type YouTubeSettings = {
  isEnabled: boolean;
  // The subtitles chosen last. The study language is used when it's null.
  subtitles: { trackId: string; languageCode: string } | null;
  showTranslation: boolean;
  // The language the user translates to is used when it's null.
  translationLanguage: GoogleLanguage | null;
  autoPause: boolean;
  showNavigation: boolean;
  showTranscript: boolean;
};

export const defaultYouTubeSettings: YouTubeSettings = {
  isEnabled: true,
  subtitles: null,
  showTranslation: true,
  translationLanguage: null,
  autoPause: false,
  showNavigation: true,
  showTranscript: false,
};

export type ExtensionSettings = {
  showOnDoubleClick: boolean;
  showOnSelection: boolean;
  autoPlay: boolean;
  hideSelectionButton: boolean;
  autodetectLanguage: boolean;
  showOnHotKey: boolean;
  locale: Locale;
  youTube: YouTubeSettings;
};

export const [getSettings, onGetSettingsRequest] = createScopedMessage<
  void,
  ExtensionSettings
>('getSettings');

export const [setSettings, onSetSettingsRequest] = createScopedMessage<
  Partial<ExtensionSettings>,
  ExtensionSettings
>('setSettings');

export const [getSettingsExternal, onGetSettingsExternalRequest] =
  createExternalMessage<void, ExtensionSettings>('vocably.getSettingsExternal');

export const [setSettingsExternal, onSetSettingsExternalRequest] =
  createExternalMessage<Partial<ExtensionSettings>, ExtensionSettings>(
    'vocably.setSettingsExternal'
  );

export const [isActive, onIsActiveRequest] = createScopedMessage<void, boolean>(
  'isActive'
);

export const [isEligibleForTrial, onIsEligibleForTrialRequest] =
  createScopedMessage<void, boolean>('isEligibleForTrial');

export const [getCardsLimit, onGetCardsLimitRequest] = createScopedMessage<
  void,
  CardsLimit
>('getCardsLimit');

export const [getUserEmail, onGetUserEmail] = createScopedMessage<
  void,
  Result<string>
>('getUserEmail');

type AnalyzePayload = (
  | (Omit<DirectAnalyzePayload, 'targetLanguage'> &
      Partial<DirectAnalyzePayload>)
  | ReverseAnalyzePayload
) & {
  initiator: string;
};

export const [analyze, onAnalyzeRequest] = createScopedMessage<
  AnalyzePayload,
  Result<TranslationCards>
>('analyze');

export const [explain, onExplainRequest] = createScopedMessage<
  ExplainPayload,
  Result<Explanation>
>('explain');

export const [removeCard, onRemoveCardRequest] = createScopedMessage<
  RemoveCardPayload,
  Result<TranslationCards>
>('removeCard');

export const [addCard, onAddCardRequest] = createScopedMessage<
  AddCardPayload,
  Result<TranslationCards>
>('addCard');

export const [listLanguages, onListLanguagesRequest] = createScopedMessage<
  void,
  Result<GoogleLanguage[]>
>('listLanguages');

export const [listTargetLanguages, onListTargetLanguagesRequest] =
  createScopedMessage<void, GoogleLanguage[]>('listTargetLanguages');

export const [getLocationLanguage, onGetLocationLanguageRequest] =
  createScopedMessage<string, GoogleLanguage | null>('getLocationLanguage');

export const [saveLocationLanguage, onSaveLocationLanguageRequest] =
  createScopedMessage<[string, GoogleLanguage], void>('saveLocationLanguage');

export const [getLanguagePairs, onGetLanguagePairs] = createScopedMessage<
  void,
  LanguagePairs
>('getLanguagePairs');

export const [getExternalLanguagePairs, onGetExternalLanguagePairs] =
  createExternalMessage<void, LanguagePairs>(
    'vocably.getExternalLanguagePairs'
  );

export const [setExternalLanguagePairs, onSetExternalLanguagePairs] =
  createExternalMessage<LanguagePairs, void>(
    'vocably.setExternalLanguagePairs'
  );

export const [ping, onPing] = createScopedMessage<void, string>('ping');

export const [getInternalProxyLanguage, onGetInternalProxyLanuage] =
  createScopedMessage<void, GoogleLanguage | null>('getInternalProxyLanguage');

export const [setInternalProxyLanguage, onSetInternalProxyLanguage] =
  createScopedMessage<GoogleLanguage, void>('setInternalProxyLanguage');

export const [getInternalSourceLanguage, onGetInternalSourceLanguage] =
  createScopedMessage<void, GoogleLanguage | null>('getInternalSourceLanguage');

export const [setInternalSourceLanguage, onSetInternalSourceLanguage] =
  createScopedMessage<GoogleLanguage, void>('setInternalSourceLanguage');

export const [isUserKnowsHowToAdd, onIsUserKnowsHowToAdd] = createScopedMessage<
  void,
  boolean
>('isUserKnowsHowToAdd');

export const [setUserKnowsHowToAdd, onSetUserKnowsHowToAdd] =
  createScopedMessage<boolean, void>('setUserKnowsHowToAdd');

export const [pingExternal, onPingExternal] = createExternalMessage<
  void,
  string
>('vocably.ping-external');

export const [setProxyLanguage, onSetProxyLanguage] = createExternalMessage<
  GoogleLanguage,
  void
>('vocably.setProxyLanguage');

export const [getProxyLanguage, onGetProxyLanguage] = createExternalMessage<
  void,
  GoogleLanguage | null
>('vocably.getProxyLanguage');

export const [setSourceLanguage, onSetSourceLanguage] = createExternalMessage<
  GoogleLanguage,
  void
>('vocably.setSourceLanguage');

export const [getSourceLanguage, onGetSourceLanguage] = createExternalMessage<
  void,
  GoogleLanguage | null
>('vocably.getSourceLanguage');

export const [getAudioPronunciation, onGetAudioPronunciation] =
  createScopedMessage<
    AudioPronunciationPayload,
    Result<AudioPronunciationResponse>
  >('getAudioPronunciation');

export const [askForRating, onAskForRating] = createScopedMessage<
  {
    translationResult: Result<TranslationCards>;
    extensionPlatform:
      | 'chromeExtension'
      | 'edgeExtension'
      | 'safariExtension'
      | 'iosSafariExtension';
  },
  boolean
>('askForRating');

export const [saveAskForRatingResponse, onSaveAskForRatingResponse] =
  createScopedMessage<
    {
      extensionPlatform:
        | 'chromeExtension'
        | 'edgeExtension'
        | 'safariExtension'
        | 'iosSafariExtension';
      rateInteraction: RateInteractionPayload;
    },
    void
  >('askForRatingResponse');

export const [playAudioPronunciation, onPlayAudioPronunciation] =
  createScopedMessage<AudioPronunciationPayload, Result<true>>(
    'playAudioPronunciation'
  );

export const [
  playAudioPronunciationOffscreen,
  onPlayAudioPronunciationOffscreen,
] = createScopedMessage<AudioPronunciationPayload, Result<true>>(
  'playAudioPronunciationOffscreen'
);

export const [canPlayOffScreen, onCanPlayOffScreen] = createScopedMessage<
  void,
  boolean
>('canPlayOffScreen');

export const [updateCard, onUpdateCard] = createScopedMessage<
  UpdateCardPayload,
  Result<TranslationCards>
>('updateCard');

export const [attachTag, onAttachTag] = createScopedMessage<
  AttachTagPayload,
  Result<TranslationCards>
>('attachTag');

export const [detachTag, onDetachTag] = createScopedMessage<
  DetachTagPayload,
  Result<TranslationCards>
>('detachTag');

export const [updateTag, onUpdateTag] = createScopedMessage<
  UpdateTagPayload,
  Result<TranslationCards>
>('updateTag');

export const [deleteTag, onDeleteTag] = createScopedMessage<
  DeleteTagPayload,
  Result<TranslationCards>
>('deleteTag');

export const [analyzeUnitsOfSpeech, onAnalyzeUnitsOfSpeech] =
  createScopedMessage<
    BatchUnitOfSpeechAnalyzePayload,
    Result<BatchUnitOfSpeechAnalysis>
  >('analyzeUnitsOfSpeech');

export const [loadLanguageDeck, onLoadLanguageDeck] = createScopedMessage<
  GoogleLanguage,
  Result<LanguageDeck>
>('loadLanguageDeck');

export const [qualityVote, onQualityVote] = createScopedMessage<
  QualityVotePayload,
  void
>('qualityVote');

export type AnalyticsCapturePayload = {
  event: string;
  properties?: Record<string, unknown>;
};

const [sendAnalyticsCapture, onAnalyticsCapture] = createScopedMessage<
  AnalyticsCapturePayload,
  void
>('analyticsCapture');

export const analyticsCapture = (
  event: string,
  properties?: Record<string, unknown>
) => sendAnalyticsCapture({ event, properties });

export { onAnalyticsCapture };

export type YouTubeCounterKind = 'opened' | 'translated';

export const [incrementYouTubeCounter, onIncrementYouTubeCounter] =
  createScopedMessage<YouTubeCounterKind, void>('incrementYouTubeCounter');
