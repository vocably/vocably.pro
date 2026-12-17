import { defineCustomElements } from '@vocably/extension-content-ui/loader';

import {
  languageList,
  Result,
  TagItem,
  TranslationCards,
} from '@vocably/model';
import { languageAliases } from '../src/components/filter-select/language-aliases';
import { FilterSelectGroup } from '../src/components/filter-select/types';

export { Components, JSX } from '../src/components';

defineCustomElements();

document.querySelectorAll('h1').forEach((h1) => {
  if (!h1 || !h1.textContent) {
    return;
  }

  const text = h1.textContent.trim();
  const id = text
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]/g, '');
  if (!h1.id) h1.id = id || 'h1-' + Math.random().toString(36).slice(2);
  const link = document.createElement('a');
  link.href = '#' + h1.id;
  link.textContent = text;
  h1.textContent = '';
  h1.appendChild(link);
});

// Components render asynchronously (often inside shadow DOM), shifting the
// layout after the browser's initial anchor jump. Keep the hash target pinned
// to the top until the user scrolls on their own.
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

let followHash = true;

const scrollToHash = () => {
  if (!followHash || !window.location.hash) return;
  const target = document.getElementById(
    decodeURIComponent(window.location.hash.slice(1))
  );
  target?.scrollIntoView({ block: 'start' });
};

['wheel', 'touchmove', 'keydown', 'mousedown'].forEach((event) =>
  window.addEventListener(event, () => (followHash = false), { passive: true })
);

window.addEventListener('hashchange', () => {
  followHash = true;
  scrollToHash();
});

new ResizeObserver(() => requestAnimationFrame(scrollToHash)).observe(
  document.body
);

const simpletonTranslationResult: Result<TranslationCards> = {
  success: true,
  value: {
    explanation: '',
    source: 'gemaakt',
    sourceLanguage: 'nl',
    targetLanguage: 'en',
    detectedInputType: 'word',
    aiThinksItIs: 'created',
    deck: {
      language: 'nl',
      cards: [
        {
          id: 'simpleton1',
          created: 1639827779683,
          data: {
            language: 'nl',
            source: 'gemaakt',
            ipa: "xə'mak",
            translation: 'created, done',
            definition:
              '(iets dat nog niet bestond) laten ontstaan\n(iets dat kapot is) zorgen dat het weer heel is',
            example: 'Bij een gemaakte glimlach lachen onze ogen niet mee.',
            partOfSpeech: 'verb',
            g: 'n',
            tense: 'present',
            presentTenses: 'maak, maakt',
            pastTenses: 'makte, gemaakt',
            tags: [],
            interval: 0,
            repetition: 0,
            eFactor: 2.5,
            dueDate: 0,
          },
        },
      ],
      tags: [],
    },
    items: [
      {
        source: 'gemaakt',
        ipa: "xə'mak",
        translation: 'created, done',
        definitions: [
          '(iets dat nog niet bestond) laten ontstaan',
          '(iets dat kapot is) zorgen dat het weer heel is',
        ],
        examples: ['Bij een gemaakte glimlach lachen onze ogen niet mee.'],
        partOfSpeech: 'verb',
        frequency: 8,
        g: 'n',
        tense: 'present',
        presentTenses: 'maak, maakt',
        pastTenses: 'makte, gemaakt',
        synonyms: ['vervaardigd', 'gecreëerd', 'gebouwd'],
      },
    ],
  },
};

const longCard = JSON.parse(
  JSON.stringify(simpletonTranslationResult.value.deck.cards[0])
);

longCard.data.source =
  'Zo verdeeld als de reacties op zijn uitspraken waren tijdens\n' +
  '                zijn leven, zo uiteenlopend zijn ook de reacties op de\n' +
  '                gewelddadige dood van de Amerikaanse politiek activist en\n' +
  '                invloedrijk mediapersoonlijkheid Charlie Kirk. Naast de\n' +
  '                gebruikelijke oproepen tot kalmte, verdraagzaamheid en gebed,\n' +
  '                zijn er ook mensen die zich afvragen of Kirk het er niet naar\n' +
  '                gemaakt heeft. En er zijn aansporingen af te rekenen met zijn\n' +
  '                politieke vijanden, allemaal nog voordat er ook maar een dader\n' +
  '                is gearresteerd of een motief bekend is. ';

console.log(longCard);

// @ts-ignore
document.getElementById('congrats').card = longCard;

// @ts-ignore
document.getElementById('congrats-short').card =
  simpletonTranslationResult.value.deck.cards[0];

['congrats-ios', 'congrats-android'].forEach((id) => {
  // @ts-ignore
  document.getElementById(id).card =
    simpletonTranslationResult.value.deck.cards[0];
});

const successfulTranslationResult: Result<TranslationCards> = {
  success: true,
  value: {
    explanation: '',
    source: 'gemaakt',
    sourceLanguage: 'nl',
    targetLanguage: 'en',
    detectedInputType: 'word',
    aiThinksItIs: 'created',
    deck: {
      language: 'nl',
      cards: [
        {
          id: 'NYS4L',
          created: 1639827779683,
          data: {
            language: 'nl',
            source: 'maken',
            ipa: "'makə(n)",
            example:
              '* winst maken [make a profit]\n* De klok is weer gemaakt.',
            definition:
              '(iets dat nog niet bestond) laten ontstaan\n(iets dat kapot is) zorgen dat het weer heel is',
            translation: 'to make',
            partOfSpeech: 'verb',
            tense: 'present',
            presentTenses: 'maak, maakt, maken',
            pastTenses: 'maakte, heeft gemaakt',
            tags: [
              { id: '1', data: { title: 'Lesson 1' }, created: 123 },
              { id: '2', data: { title: 'Lesson 2' }, created: 234 },
            ],
            interval: 0,
            repetition: 0,
            eFactor: 2.5,
            dueDate: 0,
          },
        },
      ],
      tags: [
        { id: '1', data: { title: 'Lesson 1' }, created: 123 },
        { id: '2', data: { title: 'Lesson 2' }, created: 234 },
        { id: '3', data: { title: 'Lesson 3' }, created: 345 },
      ],
    },
    items: [
      {
        source: 'maken',
        ipa: "'makə(n)",
        translation: 'to make',
        definitions: [
          '(iets dat nog niet bestond) laten ontstaan',
          '(iets dat kapot is) zorgen dat het weer heel is',
        ],
        examples: [
          '* winst maken [make a profit]',
          '* De klok is weer gemaakt.',
        ],
        partOfSpeech: 'verb',
        frequency: 10,
        tense: 'present',
        presentTenses: 'maak, maakt, maken',
        pastTenses: 'maakte, heeft gemaakt',
        synonyms: ['creëren', 'vervaardigen', 'produceren', 'bouwen'],
      },
      {
        source: 'gemaakt',
        ipa: "xə'mak",
        translation: 'created, done',
        definitions: [
          'als iets niet natuurlijk is of gebeurt [if something is not natural or does not happen]',
        ],
        examples: [
          "Bij een gemaakte glimlach lachen onze ogen niet mee. [When we fake a smile, our eyes don't smile along with us.]",
        ],
        partOfSpeech: 'adjective',
        frequency: 5,
        tense: 'present',
        synonyms: ['gekunsteld', 'geforceerd', 'onecht'],
      },
    ],
  },
};

const englishTranslationResult: Result<TranslationCards> = {
  success: true,
  value: {
    explanation: '',
    source: 'bringing',
    sourceLanguage: 'en',
    targetLanguage: 'en',
    detectedInputType: 'word',
    aiThinksItIs: 'bringing',
    deck: {
      language: 'en',
      cards: [
        {
          id: 'ifu0J',
          created: 1651656677053,
          data: {
            language: 'en',
            source: 'bring',
            example:
              '* Bring your swimsuit.\n* March usually brings rain.\n* We added another ten, bringing the number to 104.',
            definition:
              'to have something or somebody with you when you come\nto make sth come to a place\nto result in a new total of',
            translation: '',
            partOfSpeech: 'verb',
            tense: 'present',
            presentTenses: 'bring, brings',
            pastTenses: 'brought',
            interval: 0,
            repetition: 0,
            eFactor: 2.5,
            dueDate: 1651622400000,
            tags: [],
          },
        },
      ],
      tags: [],
    },
    items: [
      {
        source: 'bring',
        translation: '',
        definitions: [
          'to have something or somebody with you when you come',
          'to make sth come to a place',
          'to result in a new total of',
        ],
        examples: [
          '* Bring your swimsuit.',
          '* March usually brings rain.',
          '* We added another ten, bringing the number to 104.',
        ],
        partOfSpeech: 'verb',
        frequency: 10,
        tense: 'present',
        presentTenses: 'bring, brings',
        pastTenses: 'brought',
        synonyms: ['carry', 'take', 'fetch', 'deliver'],
      },
    ],
  },
};

const editTagForm = document.getElementById(
  'editTagForm'
) as HTMLVocablyTagFormElement;
editTagForm.tagItem = {
  id: '1',
  data: {
    title: 'Luke Skywalker',
  },
  created: 123,
};

// ----

const translationWithTagMenu = document.getElementById(
  'translationWithTagMenu'
) as HTMLVocablyTranslationElement;

translationWithTagMenu.result = successfulTranslationResult;

// ----

const extra: Result<TranslationCards> = {
  success: true,
  value: {
    explanation: '',
    source: 'gemaakt',
    sourceLanguage: 'nl',
    targetLanguage: 'en',
    detectedInputType: 'word',
    aiThinksItIs: 'created',
    deck: {
      language: 'nl',
      cards: [
        {
          id: 'NYS4L',
          created: 1639827779683,
          data: {
            language: 'nl',
            source: 'maken',
            ipa: "'makə(n)",
            example:
              '* winst maken [make a profit]\n* De klok is weer gemaakt.',
            definition:
              '(iets dat nog niet bestond) laten ontstaan\n(iets dat kapot is) zorgen dat het weer heel is',
            translation: 'to make',
            partOfSpeech: 'verb',
            tense: 'present',
            presentTenses: 'maak, maakt, maken',
            pastTenses: 'maakte, heeft gemaakt',
            tags: [
              { id: '1', data: { title: 'Lesson 1' }, created: 123 },
              { id: '2', data: { title: 'Lesson 2' }, created: 234 },
            ],
            interval: 0,
            repetition: 0,
            eFactor: 2.5,
            dueDate: 0,
          },
        },
      ],
      tags: [
        { id: '1', data: { title: 'Lesson 1' }, created: 123 },
        { id: '2', data: { title: 'Lesson 2' }, created: 234 },
        { id: '3', data: { title: 'Lesson 3' }, created: 345 },
      ],
    },
    items: [
      {
        source: 'maken',
        ipa: "'makə(n)",
        translation: 'to make',
        definitions: [
          '(iets dat nog niet bestond) laten ontstaan',
          '(iets dat kapot is) zorgen dat het weer heel is',
        ],
        examples: [
          '* winst maken [make a profit]',
          '* De klok is weer gemaakt.',
        ],
        partOfSpeech: 'verb',
        frequency: 10,
        tense: 'present',
        pastTenses: 'maakte, heeft gemaakt',
        synonyms: ['creëren', 'vervaardigen', 'produceren', 'bouwen'],
      },
    ],
    extraItems: [
      {
        source: 'gemaakt',
        ipa: "xə'mak",
        translation: 'created, done',
        definitions: [
          'als iets niet natuurlijk is of gebeurt [if something is not natural or does not happen]',
        ],
        examples: [
          "Bij een gemaakte glimlach lachen onze ogen niet mee. [When we fake a smile, our eyes don't smile along with us.]",
        ],
        partOfSpeech: 'adjective',
        frequency: 5,
        tense: 'present',
        synonyms: ['gekunsteld', 'geforceerd', 'onecht'],
      },
    ],
  },
};

const translationWithExtraLoading = document.getElementById(
  'extra-loading'
) as HTMLVocablyTranslationElement;
translationWithExtraLoading.result = extra;
translationWithExtraLoading.isLoadingExtraWords = true;
translationWithExtraLoading.explanation = {
  state: 'loaded',
  value:
    '* **"Vocably"**: Это название приложения или метода. Не пытайтесь перевести его, это имя собственное.\n* **"designed to help you use a new language in everyday life"**: Основная цель – помочь вам применять новый язык в повседневной жизни. Это ключевой момент.\n* **"because everyday use is the best and most natural way to learn"**: Это объяснение, почему именно повседневное использование является лучшим методом. Подчеркивает естественность и эффективность такого подхода.',
};

console.log(translationWithExtraLoading);

// ----

const menu = document.getElementById('menu') as HTMLVocablyTagsMenuElement;
menu.existingItems = [
  { id: '1', data: { title: 'Luke Skywalker' }, created: 123 },
  { id: '2', data: { title: 'Darth Vader' }, created: 123 },
  { id: '3', data: { title: 'Leia Organa' }, created: 123 },
  { id: '4', data: { title: 'Han Solo' }, created: 123 },
  { id: '5', data: { title: 'Yoda' }, created: 123 },
  { id: '6', data: { title: 'Obi-Wan Kenobi' }, created: 123 },
  { id: '7', data: { title: 'Palpatine' }, created: 123 },
  { id: '8', data: { title: 'Chewbacca' }, created: 123 },
  { id: '9', data: { title: 'Boba Fett' }, created: 123 },
  { id: '10', data: { title: 'Padmé Amidala' }, created: 123 },
  { id: '11', data: { title: 'Anakin Skywalker' }, created: 123 },
  { id: '12', data: { title: 'Mace Windu' }, created: 123 },
];
menu.selectedItems = ['2', '3', '4'];

menu.addEventListener('tagClick', (event) => {
  // @ts-ignore
  const tag = event.detail as TagItem;
  if (menu.selectedItems.includes(tag.id)) {
    menu.selectedItems = menu.selectedItems.filter(
      (itemId) => itemId !== tag.id
    );
  } else {
    menu.selectedItems = [tag.id, ...menu.selectedItems];
  }
});

// ----

const popup = document.getElementById('popup');
const closed = document.getElementById('closed');

popup &&
  popup.addEventListener('close', () => {
    closed && closed.classList.remove('d-none');
    setTimeout(() => {
      closed && closed.classList.add('d-none');
    }, 2000);
  });

// ---

const simpletonTranslation = document.getElementById(
  'simpletonTranslation'
) as HTMLVocablyTranslationElement;
simpletonTranslation.existingSourceLanguages = ['en', 'nl'];
simpletonTranslation.result = simpletonTranslationResult;
simpletonTranslation.canCongratulate = true;
simpletonTranslation.askForRating = true;
simpletonTranslation.explanation = { state: 'loading' };
simpletonTranslation.extensionPlatform = {
  name: 'Chrome Web Store',
  url: 'https://chrome.google.com/webstore/detail/vocably/baocigmmhhdemijfjnjdidbkfgpgogmb',
  platform: 'chromeExtension',
  paymentLink: 'web',
};

// --

const nonLoggedInTranslationResult: Result<TranslationCards> = {
  success: true,
  value: {
    explanation: '',
    source: 'gemaakt',
    sourceLanguage: 'nl',
    targetLanguage: 'en',
    detectedInputType: 'word',
    aiThinksItIs: 'created',
    deck: {
      language: 'nl',
      cards: [],
      tags: [],
    },
    items: [
      {
        source: 'gemaakt',
        ipa: "xə'mak",
        translation: 'created, done',
        definitions: [
          '(iets dat nog niet bestond) laten ontstaan',
          '(iets dat kapot is) zorgen dat het weer heel is',
        ],
        examples: ['Bij een gemaakte glimlach lachen onze ogen niet mee.'],
        partOfSpeech: 'verb',
        frequency: 2,
        g: 'n',
        tense: 'present',
        presentTenses: 'maak, maakt',
        pastTenses: 'makte, gemaakt',
        synonyms: ['vervaardigd', 'gecreëerd', 'gebouwd'],
      },
    ],
  },
};

const nonLoggedIn = document.getElementById(
  'nonLoggedIn'
) as HTMLVocablyTranslationElement;
nonLoggedIn.existingSourceLanguages = ['en', 'nl'];
nonLoggedIn.result = nonLoggedInTranslationResult;
nonLoggedIn.canCongratulate = true;
nonLoggedIn.askForRating = true;
nonLoggedIn.explanation = { state: 'loading' };
nonLoggedIn.extensionPlatform = {
  name: 'Chrome Web Store',
  url: 'https://chrome.google.com/webstore/detail/vocably/baocigmmhhdemijfjnjdidbkfgpgogmb',
  platform: 'chromeExtension',
  paymentLink: 'web',
};

// ---

const paywallTranslation = document.getElementById(
  'paywallTranslation'
) as HTMLVocablyTranslationElement;
paywallTranslation.existingSourceLanguages = ['en', 'nl'];
paywallTranslation.result = simpletonTranslationResult;
paywallTranslation.canCongratulate = true;
paywallTranslation.askForRating = true;
paywallTranslation.explanation = { state: 'loading' };
paywallTranslation.extensionPlatform = {
  name: 'Chrome Web Store',
  url: 'https://chrome.google.com/webstore/detail/vocably/baocigmmhhdemijfjnjdidbkfgpgogmb',
  platform: 'chromeExtension',
  paymentLink: 'web',
};
paywallTranslation.paymentLink = 'https://app.vocably.pro/subscribe';
paywallTranslation.cardsLimit = {
  maxCards: 50,
  cardsPerDay: 1,
};

// ---

(
  document.getElementById(
    'translationEnglishSuccess'
  ) as HTMLVocablyTranslationElement
).result = englishTranslationResult;

// ----

const translationReload = document.getElementById(
  'translationReload'
) as HTMLVocablyTranslationElement;

translationReload.result = successfulTranslationResult;
translationReload.loading = true;

// ---

const translationError = document.getElementById(
  'translationError'
) as HTMLVocablyTranslationElement;

translationError.result = {
  success: false,
  errorCode: 'LANGUAGE_DECK_LOAD_ERROR',
  reason: 'Unable to fetch cards',
  extra: { a: 'b' },
};

// ----

const waitingCheckbox = document.getElementById(
  'languageWaiting'
) as HTMLInputElement;
const languageForm = document.getElementById(
  'languageForm'
) as HTMLVocablyLanguageElement;

waitingCheckbox.addEventListener('change', () => {
  languageForm.waiting = waitingCheckbox.checked;
});

// ---

const translationAskForRating = document.getElementById(
  'translationAskForRating'
) as HTMLVocablyTranslationElement;

translationAskForRating.result = successfulTranslationResult;
translationAskForRating.askForRating = true;
translationAskForRating.extensionPlatform = {
  name: 'Chrome Web Store',
  url: 'https://chrome.google.com/webstore/detail/vocably/baocigmmhhdemijfjnjdidbkfgpgogmb',
  platform: 'chromeExtension',
  paymentLink: 'web',
};

// ----

const translationSuccess = document.getElementById(
  'translationSuccess'
) as HTMLVocablyTranslationElement;
translationSuccess.existingSourceLanguages = ['en', 'nl'];
translationSuccess.result = successfulTranslationResult;
translationSuccess.canCongratulate = true;

// ----

// ---- Filter select

const languageOption = (code: string) => ({
  value: code,
  label: (languageList as Record<string, string>)[code],
  aliases: languageAliases(code),
});
const preferredLanguages = ['de', 'nl', 'en'];
const languageGroups: FilterSelectGroup[] = [
  {
    label: 'Preferred Languages',
    options: preferredLanguages.map(languageOption),
  },
  {
    label: 'Available Languages',
    options: Object.keys(languageList)
      .filter((code) => !preferredLanguages.includes(code))
      .map(languageOption),
  },
];

const filterSelectLanguages = document.getElementById(
  'filterSelectLanguages'
) as HTMLVocablyFilterSelectElement;
filterSelectLanguages.optionGroups = languageGroups;
filterSelectLanguages.value = 'de';
filterSelectLanguages.addEventListener('choose', ((
  event: CustomEvent<string>
) => {
  document.getElementById('filterSelectLanguagesValue')!.textContent =
    event.detail;
}) as EventListener);

const filterSelectFruits = document.getElementById(
  'filterSelectFruits'
) as HTMLVocablyFilterSelectElement;
filterSelectFruits.optionGroups = [
  {
    label: '',
    options: [
      { value: 'apple', label: 'Apple', aliases: ['manzana', 'pome'] },
      { value: 'banana', label: 'Banana', aliases: ['plátano'] },
      { value: 'lemon', label: 'Lemon', aliases: ['citrus', 'limón'] },
      { value: 'orange', label: 'Orange', aliases: ['citrus', 'naranja'] },
      { value: 'strawberry', label: 'Strawberry', aliases: ['berry', 'fresa'] },
      { value: 'blueberry', label: 'Blueberry', aliases: ['berry'] },
    ],
  },
];
filterSelectFruits.value = 'banana';

const hintSelector = document.getElementById(
  'hintSelector'
) as HTMLVocablyHintSelectorElement;
hintSelector.optionGroups = [
  [
    '',
    Object.entries(languageList).map(
      ([code, name]) => [code, name, languageAliases(code)] as any
    ),
  ],
];
hintSelector.value = 'nl';
hintSelector.addEventListener('choose', ((event: CustomEvent<string>) => {
  hintSelector.value = event.detail;
}) as EventListener);

const filterSelectPlain = document.getElementById(
  'filterSelectPlain'
) as HTMLVocablyFilterSelectElement;
filterSelectPlain.optionGroups = languageGroups;
filterSelectPlain.value = 'fr';
filterSelectPlain.addEventListener('choose', ((event: CustomEvent<string>) => {
  document.getElementById('filterSelectPlainLabel')!.textContent =
    event.detail.slice(0, 2);
}) as EventListener);

const filterSelectDisabled = document.getElementById(
  'filterSelectDisabled'
) as HTMLVocablyFilterSelectElement;
filterSelectDisabled.optionGroups = filterSelectFruits.optionGroups;
filterSelectDisabled.value = 'apple';

const filterSelectClipped = document.getElementById(
  'filterSelectClipped'
) as HTMLVocablyFilterSelectElement;
filterSelectClipped.optionGroups = languageGroups;
filterSelectClipped.value = 'en';

// ----

// Quality votes are only logged here.
document
  .querySelectorAll<HTMLVocablyTranslationElement>('vocably-translation')
  .forEach((translation) => {
    translation.qualityVote = async (payload) => {
      console.log('Quality vote', payload);
    };
  });

// ---- Related words

// Clicking a related word asks for a new popup, which the content script opens.
document
  .querySelectorAll<HTMLVocablyTranslationElement>('vocably-translation')
  .forEach((translation) => {
    translation.relatedWordsClickable = true;
    translation.addEventListener('relatedWordClick', (event) => {
      console.log('relatedWordClick', (event as CustomEvent).detail);
    });
  });
