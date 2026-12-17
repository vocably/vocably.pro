import { defineCustomElements } from '@vocably/extension-content-ui/loader';
import { SearchValues } from '@vocably/extension-content-ui/src/components/search-form/types';
import { FrequencyHoverPayload } from '@vocably/extension-content-ui/src/components/card-source/types';
import {
  AddCardPayload,
  Analysis,
  AnalyzePayload,
  GoogleLanguage,
  isGoogleLanguage,
  LanguageDeck,
  languageList,
  RelatedWordClickPayload,
  RemoveCardPayload,
  Result,
  TranslationCards,
} from '@vocably/model';
import { trimLanguage } from '@vocably/sulna';
import { isObject } from 'lodash-es';
import { track } from './analytics';
import { analyze as requestAnalyze } from './search/analyze';
import { playAudioPronunciation } from './search/playAudioPronunciation';
import { lookUpRelatedWordEvent, searchConfig } from './constants';

import posthog from 'posthog-js';
import { captureQualityVote, initPosthog } from './posthog';
import { analysisToTranslationCards } from '@vocably/model-operations';
import {
  addCard,
  attachTag,
  deleteTag,
  detachTag,
  getLocalDeck,
  removeCard,
  updateCard,
  updateTag,
} from './search/deck';
import { getDecksStore } from './search/decksStore';
import { getCardsLimit } from './search/cardsLimit';
import { configureDeckApi, isLoggedIn, onSignedIn } from './user';

initPosthog();

posthog.identify();

defineCustomElements();

// Force reload page on browser back
window.addEventListener('popstate', (event) => {
  window.location.reload();
});

/**
 * Puts the study language into the `.language-replacer` spans of the page:
 * `prepend` ones get it in front of their text ("dictionary" becomes "German
 * dictionary"), `replace` ones get their text replaced with it.
 *
 * The span's own text is kept in `data-original` so the language can change any
 * number of times. Prerendered SEO pages ship the attribute already filled in
 * (see `packages/seo-backend/src/renderSeoPage.ts`).
 */
const applyStudyLanguage = (language: string) => {
  const languageName = isGoogleLanguage(language)
    ? trimLanguage(languageList[language])
    : '';

  document
    .querySelectorAll<HTMLElement>('.language-replacer')
    .forEach((element) => {
      if (element.dataset.original === undefined) {
        element.dataset.original = element.textContent ?? '';
      }

      const original = element.dataset.original;

      if (!languageName) {
        element.textContent = original;
      } else if (element.classList.contains('replace')) {
        element.textContent = languageName;
      } else if (element.classList.contains('prepend')) {
        element.textContent = `${languageName} ${original}`;
      }
    });
};

const isSearchValues = (value: any): value is SearchValues => {
  return (
    isObject(value) &&
    'sourceLanguage' in value &&
    'targetLanguage' in value &&
    'text' in value &&
    'isReversed' in value
  );
};

const searchValuesToAnalyzePayload = (values: SearchValues): AnalyzePayload => {
  if (values.isReversed) {
    return {
      target: values.text,
      sourceLanguage: values.sourceLanguage as GoogleLanguage,
      targetLanguage: values.targetLanguage as GoogleLanguage,
    };
  } else {
    return {
      source: values.text,
      sourceLanguage: values.sourceLanguage as GoogleLanguage,
      targetLanguage: values.targetLanguage as GoogleLanguage,
    };
  }
};

const getInitialSearchValues = (): SearchValues => {
  const params = new URLSearchParams(window.location.search);
  return {
    sourceLanguage:
      params.get('sourceLanguage') ||
      localStorage.getItem(searchConfig.sourceLanguageLocalStorageKey) ||
      'de',
    targetLanguage:
      params.get('targetLanguage') ||
      localStorage.getItem(searchConfig.targetLanguageLocalStorageKey) ||
      'en',
    text: params.get('text') || '',
    isReversed: params.get('isReversed') === 'true',
  };
};

const saveSearchValues = (searchValues: SearchValues) => {
  const params = new URLSearchParams(window.location.search);
  params.set('sourceLanguage', searchValues.sourceLanguage);
  params.set('targetLanguage', searchValues.targetLanguage);
  params.set('text', searchValues.text);
  params.set('isReversed', searchValues.isReversed.toString());
  window.history.pushState({}, '', `search.html?${params.toString()}`);
  document.title = 'Vocably - Online Dictionary';
};

const searchContainer = document.getElementById('search');

// Prerendered by the SSR step of the build (see ssr-web-components-plugin.js),
// or by packages/seo-backend on the SEO pages.
const searchForm = searchContainer.querySelector<HTMLVocablySearchFormElement>(
  'vocably-search-form'
);

// A prerendered SEO page (e.g. `/de-en/exercise-in-german.html`) ships the
// values of its word in the form's `values` attribute.
const isSeoPage = searchForm.hasAttribute('values');

const applyValuesToDom = (values: SearchValues) => {
  searchForm.values = values;

  applyStudyLanguage(values.sourceLanguage);

  document
    .querySelectorAll('.social-share-btn')
    .forEach((el: HTMLLinkElement) => {
      el.href = el.href.replace(
        /search.html.*/,
        encodeURIComponent(
          `search.html?sourceLanguage=${values.sourceLanguage}&targetLanguage=${values.targetLanguage}`
        )
      );
    });
};

/**
 * A prerendered SEO page (e.g. `/de-en/exercise-in-german.html`) ships its
 * languages in the search form's `values` attribute. They become the visitor's
 * search languages, but only where none have been picked yet.
 */
const rememberPrerenderedLanguages = (form: Element) => {
  let values: unknown;
  try {
    values = JSON.parse(form.getAttribute('values') ?? '');
  } catch {
    return;
  }

  if (!isObject(values)) {
    return;
  }

  const { sourceLanguage, targetLanguage } = values as Partial<SearchValues>;

  if (
    sourceLanguage &&
    isGoogleLanguage(sourceLanguage) &&
    !localStorage.getItem(searchConfig.sourceLanguageLocalStorageKey)
  ) {
    localStorage.setItem(
      searchConfig.sourceLanguageLocalStorageKey,
      sourceLanguage
    );
  }

  if (
    targetLanguage &&
    isGoogleLanguage(targetLanguage) &&
    !localStorage.getItem(searchConfig.targetLanguageLocalStorageKey)
  ) {
    localStorage.setItem(
      searchConfig.targetLanguageLocalStorageKey,
      targetLanguage
    );
  }
};

if (isSeoPage) {
  rememberPrerenderedLanguages(searchForm);
} else {
  applyValuesToDom(getInitialSearchValues());

  // Reveals the form, hidden until the component renders the values above
  // instead of the prerendered defaults. componentOnReady() called before the
  // element is defined never resolves.
  customElements
    .whenDefined('vocably-search-form')
    .then(() => searchForm.componentOnReady())
    .then(() => {
      searchContainer.classList.remove('pending');
    });
}

// Part of the page, like the form, so that it doesn't shift the layout.
const resultsContainer = searchContainer.querySelector('.results-container');

const signInUrl = '/app/hands-free';

/**
 * The congratulation shown after the very first added card is a one time thing,
 * so a flag in the local storage remembers that the visitor has already been
 * through it.
 */
const knowsHowToAdd = (): boolean =>
  localStorage.getItem(searchConfig.knowsHowToAddLocalStorageKey) !== null;

const rememberKnowsHowToAdd = () => {
  localStorage.setItem(searchConfig.knowsHowToAddLocalStorageKey, 'true');
};

/**
 * Turns a `vocably-translation` element into a real deck client: the tag
 * callbacks, the add and remove handlers, and the signed in state the component
 * uses to decide between adding a card and offering to sign in.
 *
 * Shared by the element created after a live search and the prerendered one the
 * SEO pages ship with.
 */
const wireTranslation = (translation: HTMLVocablyTranslationElement) => {
  // These hand back the updated deck, which the component applies to itself.
  translation.updateCard = updateCard;
  translation.attachTag = attachTag;
  translation.detachTag = detachTag;
  translation.updateTag = updateTag;
  translation.deleteTag = deleteTag;
  translation.qualityVote = captureQualityVote;

  translation.paymentLink = '/app/subscribe';

  // A related word of a card opens the popup of the website content script,
  // loaded by the main bundle. Until it has loaded, the word becomes a new
  // search instead.
  translation.relatedWordsClickable = true;
  // @ts-ignore
  translation.addEventListener(
    'relatedWordClick',
    ({ detail }: CustomEvent<RelatedWordClickPayload>) => {
      posthog.capture('search-related-word-clicked', {
        word: detail.word,
        sourceLanguage: detail.sourceLanguage,
        targetLanguage: detail.targetLanguage,
      });

      const handled = !window.dispatchEvent(
        new CustomEvent(lookUpRelatedWordEvent, {
          detail,
          cancelable: true,
        })
      );

      if (handled) {
        return;
      }

      const values: SearchValues = {
        sourceLanguage: detail.sourceLanguage,
        targetLanguage: detail.targetLanguage,
        text: detail.word,
        isReversed: false,
      };

      applyValuesToDom(values);
      search(values).then();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  );

  translation.canCongratulate = !knowsHowToAdd();

  // Which cards are already in the collection is only known once the deck has
  // been loaded, so the add and remove buttons stay hidden until then. Without
  // it a card the visitor already has flashes a Learn button first.
  translation.hideActions = true;

  // Adding and removing are events rather than callbacks, so the result has to
  // be put back onto the element here.
  // @ts-ignore
  translation.addEventListener(
    'addCard',
    async ({ detail: payload }: CustomEvent<AddCardPayload>) => {
      posthog.capture('search-add', {
        ...payload.card.data,
      });

      translation.isUpdating = payload.card;
      const result = await addCard(payload);
      translation.result = result;
      translation.isUpdating = null;

      // The congratulation is rendered by this very element, so the flag only
      // keeps the next lookup from congratulating again.
      if (result.success === true) {
        rememberKnowsHowToAdd();
      }
    }
  );

  translation.addEventListener(
    'frequencyHover',
    ({ detail }: CustomEvent<FrequencyHoverPayload>) => {
      posthog.capture('search-frequency-hovered', detail);
    }
  );

  translation.addEventListener(
    'addCardIntent',
    ({ detail: payload }: CustomEvent<AddCardPayload>) => {
      posthog.capture('search-learn-clicked', {
        ...payload.card.data,
      });
    }
  );

  // @ts-ignore
  translation.addEventListener(
    'removeCard',
    async ({ detail: payload }: CustomEvent<RemoveCardPayload>) => {
      translation.isUpdating = payload.card;
      translation.result = await removeCard(payload);
      translation.isUpdating = null;
    }
  );

  // Emitted by `vocably-sign-in` inside the sign in cover. Signing in happens
  // in the app, so this page keeps the looked up word on screen and picks the
  // session up when the visitor returns to the tab.
  translation.addEventListener('confirm', () => {
    posthog.capture('search-sign-in-clicked');
    window.open(signInUrl, '_blank')?.focus();
  });

  // On a prerendered page this element is wired long before its implementation
  // chunk has loaded. Stencil replays the properties set on it while it was
  // still a plain element, but the component's own `connectedCallback` then
  // re-reads `result`, `isLightweight`, `showLanguages` and `hideActions` from
  // the attributes the page was rendered with and overwrites them. So anything
  // that has to survive is applied only once the component is up - waiting for
  // the tag to be defined is not enough, the definition lands before the chunk.
  const componentReady = customElements
    .whenDefined('vocably-translation')
    .then(() => translation.componentOnReady());

  // Reveals the add and remove buttons the wiring above hid. Deferred for the
  // same reason: the prerendered element carries `hideActions="true"`, which
  // `connectedCallback` would otherwise apply on top of this.
  const showActions = async () => {
    await componentReady;
    translation.hideActions = false;
  };

  // A new search may have replaced the result while the deck was loading.
  const applyDeck = (deck: LanguageDeck) => {
    const currentResult = translation.result;

    if (
      !currentResult ||
      currentResult.success === false ||
      currentResult.value.sourceLanguage !== deck.language
    ) {
      return;
    }

    translation.result = {
      success: true,
      value: {
        ...currentResult.value,
        deck,
      },
    };
  };

  /**
   * Syncs the collection of the searched language, and only that one, with
   * the server on every search. The copy kept on the device is shown first,
   * so the buttons don't wait for the network when it is there.
   */
  const loadDeck = async () => {
    await configureDeckApi();

    // On a prerendered page the analysis arrives in the element's `result`
    // attribute, which the component parses in its own `connectedCallback`, so
    // reading it any earlier would find nothing: no deck would be fetched and
    // every card would look addable.
    await componentReady;

    const result = translation.result;

    if (!result || result.success === false) {
      return;
    }

    const language = result.value.sourceLanguage;
    const store = await getDecksStore();

    // Pushes the changes still queued on the device, then loads the deck.
    const refreshing = store.refreshLanguage(language).catch(
      (error): Result<LanguageDeck> => ({
        success: false,
        reason: 'Unable to refresh the deck.',
        extra: error,
      })
    );
    const cardsLimit = await getCardsLimit();
    translation.cardsLimit = cardsLimit;

    const localDeck = getLocalDeck(store, language);

    if (localDeck) {
      applyDeck(localDeck);
      await showActions();
    }

    const deckResult = await refreshing;

    if (deckResult.success === false) {
      return;
    }

    applyDeck(deckResult.value);
  };

  isLoggedIn().then(async (result) => {
    const loggedIn = result.success && result.value;
    translation.isLoggedInUser = loggedIn;

    if (loggedIn) {
      // `loadDeck` gives up quietly on a failed deck request, so the buttons
      // are revealed either way - the visitor still gets to add a card.
      await loadDeck();
      await showActions();
      return;
    }

    // A signed out visitor has no deck to wait for. The Learn button offers to
    // sign in instead of adding.
    await showActions();

    // The session is picked up when the visitor comes back to this tab.
    onSignedIn(async () => {
      posthog.capture('search-user-signed-in');

      translation.isLoggedInUser = true;

      try {
        await loadDeck();
      } finally {
        // If they hit Learn before signing in, the component has kept that card
        // and has been waiting for their collection to tell whether it still
        // needs adding. It is asked on every way out of the load: a deck that
        // failed to arrive is not going to arrive later, and leaving the card
        // waiting forever would be worse than adding it against an empty
        // collection - `addCard` reloads the deck on the server side anyway.
        await translation.addRememberedCard();
      }
    });
  });
};

const existingTranslation = searchContainer.querySelector(
  'vocably-translation'
);

if (existingTranslation) {
  posthog.capture('search-seo-page-opened');
  existingTranslation.playAudioPronunciation = playAudioPronunciation;
  wireTranslation(existingTranslation);
}

searchForm.addEventListener('valuesChange', (e: CustomEvent<SearchValues>) => {
  if (isSearchValues(e.detail)) {
    applyValuesToDom(e.detail);
  }
});

const createTranslationCards = (
  analyzeResult: Result<Analysis>
): Result<TranslationCards> => {
  if (analyzeResult.success === false) {
    return analyzeResult;
  }

  return {
    success: true,
    value: analysisToTranslationCards(analyzeResult.value),
  };
};

const analyze = async (searchValues: SearchValues) => {
  track('Search', searchValues);
  posthog.capture('search-analyze', {
    ...searchValues,
  });

  applyStudyLanguage(searchValues.sourceLanguage);

  resultsContainer.innerHTML = `<vocably-skeleton-loader></vocably-skeleton-loader>`;

  localStorage.setItem(
    searchConfig.sourceLanguageLocalStorageKey,
    searchValues.sourceLanguage
  );
  localStorage.setItem(
    searchConfig.targetLanguageLocalStorageKey,
    searchValues.targetLanguage
  );

  const analyzeResult = await requestAnalyze({
    ...searchValuesToAnalyzePayload(searchValues),
  });

  const translation = document.createElement(
    'vocably-translation'
  ) as HTMLVocablyTranslationElement;
  translation.isLightweight = true;
  translation.showLanguages = false;
  translation.hideChatGpt = true;
  translation.result = createTranslationCards(analyzeResult);
  translation.loading = false;
  translation.playAudioPronunciation = playAudioPronunciation;

  resultsContainer.innerHTML = '';
  resultsContainer.appendChild(translation);

  // Must follow the append: `componentOnReady()` only resolves once the
  // element is in the document.
  wireTranslation(translation);

  translation.addEventListener('retry', () => {
    if (isSearchValues(searchForm.values)) {
      analyze(searchForm.values).then();
    }
  });
};

const search = async (values: SearchValues) => {
  if (isSearchValues(values)) {
    // The heading and the paragraph of the prerendered SEO page describe
    // its own word only.
    document.getElementById('seo-heading')?.remove();
    document.getElementById('explanation')?.remove();
    saveSearchValues(values);
  }

  await analyze(values);
};

searchForm.addEventListener(
  'formSubmit',
  async (e: CustomEvent<SearchValues>) => {
    await search(e.detail);
  }
);

if (!isSeoPage && searchForm.values.text.length) {
  analyze(searchForm.values).then();
}
