import { KeyValueStorageInterface } from '@aws-amplify/core';
import { Amplify } from 'aws-amplify';
import { cognitoUserPoolsTokenProvider } from 'aws-amplify/auth/cognito';
import { fetchUserAttributes, getCurrentUser } from 'aws-amplify/auth';
import {
  analyze,
  configureApi,
  explain,
  postOnboardingAction,
  publicAnalyze,
  publicAnalyzeUnitsOfSpeech,
  publicExplain,
  tts,
} from '@vocably/api';
import { isItem } from '@vocably/crud';
import {
  onAddCardRequest,
  onAnalyzeRequest,
  onAskForRating,
  onAttachTag,
  onCanPlayOffScreen,
  onDeleteTag,
  onDetachTag,
  onExplainRequest,
  onGetAudioPronunciation,
  onGetInternalProxyLanuage,
  onGetInternalSourceLanguage,
  onGetLanguagePairs,
  onGetLocationLanguageRequest,
  onGetCardsLimitRequest,
  onGetProxyLanguage,
  onGetSettingsExternalRequest,
  onGetSettingsRequest,
  onGetSourceLanguage,
  onGetUserEmail,
  onIsActiveRequest,
  onIsEligibleForTrialRequest,
  onIsLoggedInRequest,
  onIsUserKnowsHowToAdd,
  onListLanguagesRequest,
  onListTargetLanguagesRequest,
  onPing,
  onPingExternal,
  onPlayAudioPronunciation,
  onRemoveCardRequest,
  onSaveAskForRatingResponse,
  onSaveLocationLanguageRequest,
  onSetInternalProxyLanguage,
  onSetInternalSourceLanguage,
  onSetExternalLanguagePairs,
  onGetExternalLanguagePairs,
  onSetProxyLanguage,
  onSetSettingsExternalRequest,
  onSetSettingsRequest,
  onSetSourceLanguage,
  onSetUserKnowsHowToAdd,
  onUpdateCard,
  onUpdateTag,
  playAudioPronunciationOffscreen,
  onAnalyzeUnitsOfSpeech,
  onLoadLanguageDeck,
  onAnalyticsCapture,
  onIncrementYouTubeCounter,
  onQualityVote,
} from '@vocably/extension-messages';
import {
  Analysis,
  AnalyzePayload,
  CardItem,
  Facility,
  isCardItem,
  isEligibleForTrial,
  LanguageDeck,
  mapUserAttributes,
  Platform,
  Result,
  TagItem,
  TranslationCards,
} from '@vocably/model';
import {
  analysisToTranslationCards,
  buildTagMap,
  updateDetachedCard,
} from '@vocably/model-operations';
import { createSrsItem } from '@vocably/srs';
import { uniq } from 'lodash-es';
import posthog from 'posthog-js/dist/module.no-external';
import { distinctUntilChanged, Observable, switchMap, timer } from 'rxjs';
import {
  getAskForRatingCounter,
  resetAskForRatingCounter,
  storeAskForRatingCounter,
} from './askForRatingCounter';
import { browserEnv, hasOffscreen } from './browserEnv';
import { getCardsLimit } from './getCardsLimit';
import { getUserAttributes } from './getUserAttributes';
import { incrementYouTubeCounter, updateUninstallUrl } from './youtubeCounters';
import {
  getLocalDeck,
  getStoreWithDeck,
  refreshLanguage,
  syncDecks,
} from './decksStore';
import { addLanguage, getUserLanguages } from './languageList';
import { getLastUsedTagsIds, saveLastUsedTagsIds } from './lastUsedTagsIds';
import { getLocationLanguage, storeLocationLanguage } from './locationLanguage';
import {
  getLanguagePair,
  languagePairs,
  setLanguagePairs,
} from './selectedLanguage/languagePairs';
import {
  getProxyLanguage,
  setProxyLanguage,
} from './selectedLanguage/proxyLanguage';
import {
  getSourceLanguage,
  setSourceLanguage,
} from './selectedLanguage/sourceLanguage';
import { isInPaidGroup, isSignedIn } from './session';
import { getSettings, setSettings } from './settings';
import { getRateResponse, saveRateResponse } from './rateResponse';
import { invalidateUserMetadata } from './userMetadata';
import { createIndexedDbStorage } from '@vocably/decks';

/**
 * Keeps the flat shape the extension entry points build from their Terraform
 * generated env vars; mapped onto Amplify v6's config below.
 */
export type ServiceWorkerAuthOptions = {
  userPoolId: string;
  userPoolWebClientId: string;
  storage: KeyValueStorageInterface;
};

type RegisterServiceWorkerOptions = {
  auth: ServiceWorkerAuthOptions;
  api: Parameters<typeof configureApi>[0];
  facility: 'chrome-or-safari' | 'ios-safari';
  unlimitedMaxCards?: boolean;
  // The page opened when the extension is uninstalled. The YouTube usage
  // counters are appended to it as GET params.
  uninstallUrl?: string;
};

export { getIdToken, isInPaidGroup, isSignedIn } from './session';

export const isLoggedIn$: Observable<boolean> = timer(0, 2000).pipe(
  switchMap(() => isSignedIn()),
  distinctUntilChanged()
);

export const registerServiceWorker = (
  registerServiceWorkerOptions: RegisterServiceWorkerOptions
) => {
  posthog.init('phc_zSkRhQ7tE4RDFRdxIVXzWwJ66ACL9QAHnyrRpRknyHj', {
    api_host: 'https://api-e.vocably.pro',
    person_profiles: 'identified_only',
    persistence: 'memory',
    disable_external_dependency_loading: true,
    capture_pageview: false,
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
    mask_personal_data_properties: true,
    before_send: (event) => {
      if (event && event.properties) {
        // 1. Remove standard device metadata properties that can aid fingerprinting
        delete event.properties['$device_id'];
        delete event.properties['$device_name'];
        delete event.properties['$device_model'];
        delete event.properties['$device_manufacturer'];
        delete event.properties['$os_version'];
        delete event.properties['$os_name'];

        // 2. Clear out explicit network or location keys to guarantee anonymity
        delete event.properties['$ip'];
        delete event.properties['$geoip_city_name'];
        delete event.properties['$geoip_country_code'];
        delete event.properties['$geoip_country_name'];
      }

      // Return the sanitized event back to the pipeline
      return event;
    },
  });

  posthog.identify();

  Amplify.configure({
    Auth: {
      Cognito: {
        userPoolId: registerServiceWorkerOptions.auth.userPoolId,
        userPoolClientId: registerServiceWorkerOptions.auth.userPoolWebClientId,
      },
    },
  });
  // Must follow `Amplify.configure`, which installs the default token storage.
  cognitoUserPoolsTokenProvider.setKeyValueStorage(
    registerServiceWorkerOptions.auth.storage
  );

  configureApi({
    ...registerServiceWorkerOptions.api,
    // Safari's service worker may lack IndexedDB: `@vocably/api` then keeps
    // the cache in memory.
    cacheStorage:
      registerServiceWorkerOptions.api.cacheStorage ??
      (typeof indexedDB !== 'undefined'
        ? createIndexedDbStorage({ dbName: 'vocably-api-cache' })
        : undefined),
  });

  isLoggedIn$.subscribe(async (isLoggedIn) => {
    if (!isLoggedIn) {
      return;
    }

    // Runs on every start of the worker: pushes the changes a stopped worker
    // left in the queue.
    syncDecks().catch((error) => {
      console.error('Syncing the decks failed', error);
      posthog.capture('extension-decks-sync-error', { error: String(error) });
    });

    const facility: Facility =
      registerServiceWorkerOptions.facility === 'ios-safari'
        ? 'ios-safari-extension'
        : browserEnv.runtime.getURL('/').startsWith('chrome-extension:')
          ? 'chrome-extension'
          : 'safari-extension';

    postOnboardingAction({
      name: 'userLoggedIn',
      payload: {
        facility,
      },
    }).then();
  });

  onIsLoggedInRequest(async (sendResponse) => {
    const isLoggedIn = await isSignedIn();

    if (!posthog._isIdentified()) {
      posthog.identify();
    }

    return sendResponse(isLoggedIn);
  });

  onIsActiveRequest(async (sendResponse) => {
    return sendResponse(await isInPaidGroup());
  });

  onIsEligibleForTrialRequest(async (sendResponse) => {
    const user = await getCurrentUser().catch(() => null);

    if (user === null) {
      return sendResponse(false);
    }

    const attributes = await fetchUserAttributes();

    const userData = mapUserAttributes({
      username: user.username,
      attributes,
    });
    return sendResponse(isEligibleForTrial(userData));
  });

  onGetCardsLimitRequest(async (sendResponse) => {
    if (registerServiceWorkerOptions.unlimitedMaxCards) {
      return sendResponse('unlimited');
    }
    return sendResponse(await getCardsLimit());
  });

  onGetUserEmail(async (sendResponse) => {
    const userAttributes = await getUserAttributes();

    if (userAttributes.success === false) {
      return sendResponse(userAttributes);
    }

    return sendResponse({
      success: true,
      value: userAttributes.value.email,
    });
  });

  const getAnalysisAndCards = async (
    analyzePayload: AnalyzePayload
  ): Promise<[Result<Analysis>, Result<LanguageDeck>]> => {
    if (analyzePayload.sourceLanguage) {
      return Promise.all([
        analyze({
          ...analyzePayload,
        }),
        refreshLanguage(analyzePayload.sourceLanguage),
      ]);
    }

    const analysisResult = await analyze(analyzePayload);
    if (analysisResult.success === false) {
      return [
        analysisResult,
        {
          success: false,
          errorCode: 'LANGUAGE_DECK_LOAD_ERROR',
          reason: `The language deck can't be loaded because the source language is not specified and can't be detected.`,
        },
      ];
    }

    return [
      analysisResult,
      await refreshLanguage(analysisResult.value.sourceLanguage),
    ];
  };

  onExplainRequest(async (sendResponse, payload) => {
    // Signed out users get the very same explanation from the public API.
    const explainResult = (await isSignedIn())
      ? await explain(payload)
      : await publicExplain(payload);
    return sendResponse(explainResult);
  });

  onAnalyzeRequest(async (sendResponse, payload) => {
    if (payload.sourceLanguage) {
      await setSourceLanguage(payload.sourceLanguage);
    }

    if (payload.targetLanguage) {
      await setProxyLanguage(payload.targetLanguage);
    }

    const analyzePayload = {
      ...payload,
      sourceLanguage:
        payload.sourceLanguage ?? (await getSourceLanguage()) ?? 'en',
      targetLanguage:
        payload.targetLanguage ?? (await getProxyLanguage()) ?? 'en',
    };

    posthog.capture('analyze_requested', analyzePayload);

    // A signed out user can translate as well. They have no collection yet, so
    // every card comes out as addable, and adding one asks them to sign in.
    if (!(await isSignedIn())) {
      const analysisResult = await publicAnalyze(analyzePayload);

      if (analysisResult.success === false) {
        return sendResponse(analysisResult);
      }

      return sendResponse({
        success: true,
        value: analysisToTranslationCards(analysisResult.value),
      });
    }

    try {
      const [analysisResult, loadLanguageDeckResult] =
        await getAnalysisAndCards(analyzePayload);

      if (analysisResult.success === false) {
        analysisResult.extra &&
          analysisResult.extra.body &&
          console.info(
            'Backend error body',
            analysisResult.extra.body.toString()
          );
        return sendResponse(analysisResult);
      }

      if (loadLanguageDeckResult.success === false) {
        return sendResponse(loadLanguageDeckResult);
      }

      const languageDeck = loadLanguageDeckResult.value;

      const value = analysisToTranslationCards(
        analysisResult.value,
        languageDeck
      );

      addLanguage(value.sourceLanguage);

      return sendResponse({
        success: true,
        value,
      });
    } catch (e) {
      console.error('Cards creation error', e);

      return sendResponse({
        success: false,
        errorCode: 'EXTENSION_SERVICE_WORKER_ERROR_CREATING_CARDS',
        reason: `An unexpected error has occurred during the cards creation in service worker.`,
        extra: e,
      });
    }
  });

  const notSignedIn: Result<never> = {
    success: false,
    errorCode: 'AUTH_UNABLE_TO_GET_USER_SESSION',
    reason: 'The collection can only be changed by a signed in user.',
  };

  const tagOperationError = (reason: string, payload: unknown) => ({
    success: false as const,
    errorCode: 'EXTENSION_UNABLE_TO_COMPLETE_TAG_OPERATION',
    reason,
    extra: { payload },
  });

  // Answers a card or tag change with the local deck, which already has it.
  // The store pushes the change to the server in the background.
  const withDeck = async (
    translationCards: TranslationCards,
    result: Result<unknown>
  ): Promise<Result<TranslationCards>> => {
    if (result.success === false) {
      return result;
    }

    return {
      success: true,
      value: {
        ...translationCards,
        deck: await getLocalDeck(translationCards.sourceLanguage),
      },
    };
  };

  const findCard = (
    store: Awaited<ReturnType<typeof getStoreWithDeck>>,
    language: string,
    cardId: string
  ): CardItem | undefined =>
    store
      .getSnapshot()
      .decks[language]?.deck.cards.find((card) => card.id === cardId);

  onRemoveCardRequest(async (sendResponse, payload) => {
    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.removeCard(language, payload.card.id)
      )
    );
  });

  onAddCardRequest(async (sendResponse, payload) => {
    posthog.capture('addCard', {
      ...payload.card.data,
    });

    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    const tagMap = buildTagMap((await getLocalDeck(language)).tags);
    const lastUsedTagsIds = await getLastUsedTagsIds();

    const tags = uniq(lastUsedTagsIds)
      .filter((tagId) => tagMap[tagId])
      .map((tagId) => tagMap[tagId]);

    await saveLastUsedTagsIds(tags.map((t) => t.id));

    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.addCard(language, {
          ...createSrsItem(),
          ...payload.card.data,
          tags,
        })
      )
    );
  });

  onListLanguagesRequest(async (sendResponse) => {
    // Nothing to list without a collection.
    if (!(await isSignedIn())) {
      return sendResponse({ success: true, value: [] });
    }

    return sendResponse(await getUserLanguages());
  });

  onLoadLanguageDeck(async (sendResponse, language) =>
    sendResponse(await refreshLanguage(language))
  );

  onAnalyticsCapture(async (sendResponse, { event, properties }) => {
    posthog.capture(event, properties);
    return sendResponse();
  });

  const { uninstallUrl } = registerServiceWorkerOptions;

  if (uninstallUrl) {
    updateUninstallUrl(uninstallUrl);
  }

  onIncrementYouTubeCounter(async (sendResponse, kind) => {
    await incrementYouTubeCounter(kind);

    if (uninstallUrl) {
      await updateUninstallUrl(uninstallUrl);
    }

    return sendResponse();
  });

  // The same event and properties as the mobile app sends.
  onQualityVote(async (sendResponse, payload) => {
    posthog.capture('cardQualityVoted', payload);
    return sendResponse();
  });

  onListTargetLanguagesRequest(async (sendResponse) => {
    const sourceLanguage = await getSourceLanguage();

    if (!sourceLanguage) {
      return sendResponse([]);
    }

    const languagePair = getLanguagePair(sourceLanguage);
    return sendResponse(
      languagePair ? languagePair.possibleTargetLanguages : []
    );
  });

  onPing((sendResponse) => {
    return sendResponse('pong');
  });

  onPingExternal((sendResponse) => {
    return sendResponse('pong');
  });

  onGetInternalProxyLanuage(async (sendResponse) => {
    return sendResponse(await getProxyLanguage());
  });

  onSetInternalProxyLanguage(async (sendResponse, language) => {
    await setProxyLanguage(language);
    return sendResponse();
  });

  onGetInternalSourceLanguage(async (sendResponse) => {
    return sendResponse(await getSourceLanguage());
  });

  onSetInternalSourceLanguage(async (sendResponse, language) => {
    await setSourceLanguage(language);
    return sendResponse();
  });

  onGetProxyLanguage(async (sendResponse) => {
    return sendResponse(await getProxyLanguage());
  });

  onSetProxyLanguage(async (sendResponse, language) => {
    await setProxyLanguage(language);
    return sendResponse();
  });

  onGetSourceLanguage(async (sendResponse) => {
    return sendResponse(await getSourceLanguage());
  });

  onSetSourceLanguage(async (sendResponse, language) => {
    await setSourceLanguage(language);
    return sendResponse();
  });

  onIsUserKnowsHowToAdd(async (sendResponse) => {
    const { userKnowsHowToAdd } = await browserEnv.storage.sync.get([
      'userKnowsHowToAdd',
    ]);
    return sendResponse(userKnowsHowToAdd ?? false);
  });

  onSetUserKnowsHowToAdd(async (sendResponse, value) => {
    await browserEnv.storage.sync.set({
      userKnowsHowToAdd: value,
    });
    return sendResponse();
  });

  onGetAudioPronunciation(async (sendResponse, payload) => {
    const ttsResult = await tts(registerServiceWorkerOptions.api.baseUrl, {
      text: payload.text,
      language: payload.language,
    });

    if (ttsResult.success === false) {
      return sendResponse(ttsResult);
    }

    return sendResponse({
      success: true,
      value: {
        url: 'data:audio/mpeg;base64,' + ttsResult.value.audioContent,
      },
    });
  });

  onAskForRating(async (sendResponse, payload) => {
    if (payload.translationResult.success === false) {
      return sendResponse(false);
    }

    const platform: Platform =
      payload.extensionPlatform === 'iosSafariExtension'
        ? 'safariExtension'
        : payload.extensionPlatform;

    const rateResponse = await getRateResponse(platform);

    if (
      rateResponse !== undefined &&
      (rateResponse.response === 'never' || rateResponse.response === 'review')
    ) {
      return sendResponse(false);
    }

    const counter = await getAskForRatingCounter(
      payload.translationResult.value.sourceLanguage
    );

    await storeAskForRatingCounter(counter + 1);

    if (counter === 0) {
      return sendResponse(false);
    }

    const shouldAskForRating =
      rateResponse && rateResponse.response === 'feedback'
        ? counter % 30 === 0
        : counter % 10 === 0;

    if (shouldAskForRating) {
      posthog.capture('extensionAskForRatingShown', {
        counter,
      });
    }

    return sendResponse(shouldAskForRating);
  });

  onSaveAskForRatingResponse(async (sendResponse, payload) => {
    posthog.capture('extensionAskForRatingResponse', {
      response: payload.rateInteraction,
    });

    const platform: Platform =
      payload.extensionPlatform === 'iosSafariExtension'
        ? 'safariExtension'
        : payload.extensionPlatform;

    invalidateUserMetadata();
    await saveRateResponse(platform, {
      response: payload.rateInteraction,
      isoDate: new Date().toISOString(),
    });

    await resetAskForRatingCounter();
    return sendResponse();
  });

  onGetLocationLanguageRequest(async (sendResponse, url) => {
    return sendResponse(getLocationLanguage(url));
  });

  onSaveLocationLanguageRequest(async (sendResponse, [url, language]) => {
    await storeLocationLanguage(url, language);
    return sendResponse();
  });

  onGetSettingsRequest(async (sendResponse) => {
    return sendResponse(await getSettings());
  });

  onSetSettingsRequest(async (sendResponse, partialSettings) => {
    return sendResponse(await setSettings(partialSettings));
  });

  onGetSettingsExternalRequest(async (sendResponse) => {
    return sendResponse(await getSettings());
  });

  onSetSettingsExternalRequest(async (sendResponse, partialSettings) => {
    return sendResponse(await setSettings(partialSettings));
  });

  onCanPlayOffScreen(async (sendResponse) => {
    return sendResponse(hasOffscreen(browserEnv));
  });

  onPlayAudioPronunciation(async (sendResponse, payload) => {
    if (!hasOffscreen(browserEnv)) {
      return sendResponse({
        success: false,
        errorCode: 'EXTENSION_OFFSCREEN_DOES_NOT_EXIST',
        reason:
          'The extension is trying to use browser.offscreen to play the audio pronunciation',
      });
    }

    if (!(await browserEnv.offscreen.hasDocument())) {
      await browserEnv.offscreen.createDocument({
        url: 'play-audio.html',
        reasons: [browserEnv.offscreen.Reason.AUDIO_PLAYBACK],
        justification: 'Play the audio pronunciation',
      });
    }

    return sendResponse(await playAudioPronunciationOffscreen(payload));
  });

  onUpdateCard(async (sendResponse, payload) => {
    if (payload.data.translation) {
      posthog.capture('cardTranslationUpdated', {
        sourceLanguage: payload.translationCards.sourceLanguage,
        targetLanguage: payload.translationCards.targetLanguage,
        source: payload.translationCards.source,
        originalTranslation: payload.card.data.translation,
        newTranslation: payload.data.translation,
      });
    }

    if (!isCardItem(payload.card)) {
      return sendResponse(
        updateDetachedCard({
          ...payload,
          card: payload.card,
        })
      );
    }

    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.updateCard(language, payload.card.id, payload.data)
      )
    );
  });

  onAttachTag(async (sendResponse, payload) => {
    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    const card = findCard(store, language, payload.cardId);
    if (card === undefined) {
      return sendResponse(
        tagOperationError(
          `Unable to find card with ID ${payload.cardId}`,
          payload
        )
      );
    }

    const tagCandidate = payload.tag;
    let tagItem: TagItem | undefined;

    if (isItem(tagCandidate)) {
      tagItem = (await getLocalDeck(language)).tags.find(
        (t) => t.id === tagCandidate.id
      );
    } else {
      const addTagResult = await store.addTag(language, tagCandidate.data);
      if (addTagResult.success === false) {
        return sendResponse(addTagResult);
      }
      tagItem = addTagResult.value;
    }

    if (tagItem === undefined) {
      return sendResponse(
        tagOperationError('Unable to find tag in the collection', payload)
      );
    }

    // The card is read again: adding the tag has replaced the deck.
    const tags = findCard(store, language, payload.cardId)?.data.tags ?? [];
    const newTags = tags.some((t) => t.id === tagItem!.id)
      ? tags
      : [...tags, tagItem];

    await saveLastUsedTagsIds(newTags.map((t) => t.id));

    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.updateCard(language, payload.cardId, { tags: newTags })
      )
    );
  });

  onDetachTag(async (sendResponse, payload) => {
    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    const card = findCard(store, language, payload.cardId);
    if (card === undefined) {
      return sendResponse(
        tagOperationError(
          `Unable to find card with ID ${payload.cardId}`,
          payload
        )
      );
    }

    const tags = card.data.tags.filter((t) => t.id !== payload.tag.id);

    await saveLastUsedTagsIds(tags.map((t) => t.id));

    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.updateCard(language, payload.cardId, { tags })
      )
    );
  });

  onUpdateTag(async (sendResponse, payload) => {
    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    // The tag copies on the cards are updated along with it.
    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.updateTag(language, payload.tag.id, payload.tag.data)
      )
    );
  });

  onDeleteTag(async (sendResponse, payload) => {
    if (!(await isSignedIn())) {
      return sendResponse(notSignedIn);
    }

    const language = payload.translationCards.sourceLanguage;
    const store = await getStoreWithDeck(language);

    if (
      !(await getLocalDeck(language)).tags.some((t) => t.id === payload.tag.id)
    ) {
      return sendResponse(
        tagOperationError('Unable to find tag in the collection', payload)
      );
    }

    // The tag is removed from the cards as well.
    return sendResponse(
      await withDeck(
        payload.translationCards,
        await store.removeTag(language, payload.tag.id)
      )
    );
  });

  onGetLanguagePairs(async (sendResponse) => {
    return sendResponse(languagePairs);
  });

  onGetExternalLanguagePairs(async (sendResponse) => {
    return sendResponse(languagePairs);
  });

  onSetExternalLanguagePairs(async (sendResponse, newLanguagePairs) => {
    await setLanguagePairs(newLanguagePairs);
    return sendResponse();
  });

  onAnalyzeUnitsOfSpeech(async (sendResponse, payload) => {
    return sendResponse(await publicAnalyzeUnitsOfSpeech(payload));
  });
};
