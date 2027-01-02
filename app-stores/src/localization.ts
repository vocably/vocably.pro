import type { Language } from './languages';
import type { AnalysisItem, GoogleLanguage } from '@vocably/model';

// A headline and the line under it. *Words between asterisks* are shown in
// the primary color.
type Heading = [string, string];

type ChromeWebStore = {
  // The headings of the screenshots, in store order.
  save: Heading;
  youtube: Heading;
  calls: Heading;
  // The phone and the browser together.
  study: Heading;
  // The highlights listed on the study screenshot.
  phoneFeatures: [string, string, string];
  everywhere: Heading;
  // The small line above the store name on the App Store and Google Play
  // badges.
  appStoreBadge: string;
  googlePlayBadge: string;
  // The headline of the small promo tile, one phrase per line.
  promoTile: string;
  // The line under the headline of the marquee promo tile.
  marqueeSub: string;
};

type Translations = {
  // The headline of the first screenshot.
  title: string;
  // The headline of the App Store header.
  iosHeaderTitle: string;
  // The headline of the Play feature graphic.
  featureGraphicTitle: string;
  // Shown under the flags of the first screenshot.
  languageCount: string;
  // The search field text of the second screenshot.
  search: string;
  sourceLanguage: GoogleLanguage;
  // The first item /analyze returns for `search`.
  searchItem: AnalysisItem;
  // All the items /analyze returns for `search`, shown on the phone of the
  // last Chrome Web Store screenshot.
  phoneSearchItems: AnalysisItem[];
  // Wrong answers for `searchItem` in the multi-choice study screenshot.
  incorrectTranslations: [string, string, string];
  // The grade buttons of the flashcard study screenshot, as the mobile app
  // words them (study.swipeGrade): not yet, almost, got it.
  grades: [string, string, string];
  // The hint above the grade buttons of the flashcard study screenshot.
  revealHint: string;
  // The add button and the examples label of the analysis item, as the
  // extension words them.
  learnButton: string;
  example: string;
  // The headline of the second screenshot and the line under it.
  translate: string;
  translateSub: string;
  // The headline of the third screenshot and the line under it.
  learn: string;
  learnSub: string;
  // The headline of the Safari extension screenshot and the line under it.
  extension: string;
  extensionSub: string;
  // The Chrome Web Store screenshots.
  cws: ChromeWebStore;
  // The web page text of the first Chrome Web Store screenshot, in
  // `sourceLanguage`: before, the selected `searchItem.source`, after.
  article: [string, string, string];
  // The YouTube subtitle of the Chrome Web Store screenshot, split the same
  // way.
  subtitle: [string, string, string];
  // The second line of the dual subtitles: `subtitle` in the interface
  // language.
  subtitleTranslation: string;
  // The web page text of the Safari extension screenshot, in
  // `sourceLanguage`: before, the selected `searchItem.source`, after.
  pageText: [string, string, string];
  // The headline of the Android text selection screenshot and the line
  // under it. It shows `pageText` too.
  androidExtension: string;
  androidExtensionSub: string;
  // The Android text selection menu item that searches the selected text.
  webSearch: string;
  // The headline of the Android e-book screenshot, which shows `pageText` too.
  ebook: string;
  // The button that closes the app's share sheet, `common.done` in the app.
  done: string;
  // The headline of the desktop browser extension screenshot and the line
  // under it.
  desktopExtension: string;
  desktopExtensionSub: string;
  // The headline of the custom card lists screenshot, the line under it, the
  // chat message that asks for the list, and the generated cards: a verb in
  // `sourceLanguage` and its translation.
  customLists: string;
  customListsSub: string;
  customListsPrompt: string;
  customListsCards: [string, string][];
};

// The verbs the custom card lists screenshot generates for English sources.
const englishVerbs = [
  'achieve',
  'decide',
  'improve',
  'explain',
  'notice',
  'avoid',
  'convince',
  'borrow',
  'forgive',
  'suggest',
];

const withTranslations = (translations: string[]): [string, string][] =>
  englishVerbs.map((verb, index) => [verb, translations[index]]);

// The page the Safari extension screenshot shows for English sources.
const reliablePage: [string, string, string] = [
  'they built a ',
  'reliable',
  ' engine that',
];

// The Chrome Web Store screenshots' web page and YouTube subtitle for German
// and for English sources.
const magicArticle: [string, string, string] = [
  'Der alte Zauberer lebte am Rande des Dorfes. Mit seiner ',
  'Magie',
  ' ließ er jeden Abend kleine Lichter über dem Marktplatz tanzen. Niemand wusste, woher seine Kunst kam, doch alle kamen, um ihn zu sehen.',
];
const magicSubtitle: [string, string, string] = [
  'Das ist die ',
  'Magie',
  ' des Augenblicks.',
];
const reliableArticle: [string, string, string] = [
  'After years of testing in the harshest conditions, it was a ',
  'reliable',
  ' engine that could run for weeks without a single failure. Engineers from all over the world came to see it work.',
];
const reliableSubtitle: [string, string, string] = [
  'It is the most ',
  'reliable',
  ' way to get there.',
];

// The copy shown on the assets, per interface language.
export const localization: Record<Language, Translations> = {
  en: {
    title: 'A language-\nlearning tool.',
    iosHeaderTitle: 'Translate and learn.',
    featureGraphicTitle:
      'A fine combination of a *dictionary* and a *learning system*.',
    languageCount: '100+ languages.',
    search: 'magic',
    sourceLanguage: 'de',
    searchItem: {
      source: 'die Magie',
      translation: 'magic',
      definitions: [
        'Die Kunst, übernatürliche Kräfte zu beeinflussen oder zu nutzen.',
        'Eine geheimnisvolle, faszinierende Wirkung oder Ausstrahlung.',
      ],
      examples: [
        'Schwarze Magie.',
        'Die Magie des Augenblicks.',
        'Er glaubt an Magie.',
      ],
      partOfSpeech: 'noun',
      ipa: 'maˈɡiː',
      g: 'feminine',
      number: 'singular',
      pluralForm: 'die Magien',
    },
    phoneSearchItems: [
      {
        source: 'die Magie',
        translation: 'magic, charm',
        definitions: [
          'Die Kunst, übernatürliche Kräfte zu beeinflussen oder zu nutzen.',
          'Eine geheimnisvolle, faszinierende Wirkung oder Ausstrahlung.',
        ],
        examples: [
          'Schwarze Magie.',
          'Die Magie des Augenblicks.',
          'Er glaubt an Magie.',
        ],
        partOfSpeech: 'noun',
        ipa: 'maˈɡiː',
        g: 'feminine',
        number: 'singular',
        pluralForm: 'die Magien',
        frequency: 5,
      },
      {
        source: 'der Zauber',
        translation: 'magic, spell, charm',
        definitions: [
          'Anwendung übernatürlicher Kräfte',
          'Faszinierende, unwiderstehliche Wirkung oder Ausstrahlung',
          'Ein Zauberspruch oder eine magische Handlung',
        ],
        examples: [
          'Der Zauber wirkte sofort.',
          'Sie erlag seinem Zauber.',
          'Ein Hauch von Zauber lag in der Luft.',
        ],
        partOfSpeech: 'noun',
        ipa: 'ˈt͡saʊ̯bɐ',
        g: 'masculine',
        number: 'singular',
        pluralForm: 'die Zauber',
        frequency: 5,
      },
      {
        source: 'magisch',
        translation: 'magical, magic',
        definitions: ['durch Magie hervorgerufen', 'zauberhaft, wundersam'],
        examples: ['ein magischer Moment', 'magische Kräfte'],
        partOfSpeech: 'adjective',
        ipa: 'ˈmaːɡɪʃ',
        number: 'singular',
        frequency: 4,
      },
    ],
    incorrectTranslations: ['luck', 'mystery', 'dream'],
    learnButton: 'Learn',
    grades: ['Not yet', 'Almost', 'Got it!'],
    revealHint: 'Tap to see the translation',
    example: 'Example:',
    translate: 'Translate',
    translateSub: 'any words or phrases.',
    learn: 'Learn',
    learnSub: 'with interactive practice.',
    extension: 'Translate and save',
    extensionSub: 'with a single click\nusing the iOS Safari Extension.',
    cws: {
      save: [
        'Save *translated* words',
        'An AI dictionary that lets you save new words and phrases.',
      ],
      youtube: [
        'Dual *YouTube* subtitles',
        'See the original and its translation at the same time. Click any word to translate and learn it.',
      ],
      calls: [
        '*Translate* and *save* during video calls',
        'Perfect for anyone taking lessons with an online tutor.',
      ],
      study: [
        '*Study* them *everywhere*',
        'Review saved words with spaced repetition on your phone or in your browser.',
      ],
      phoneFeatures: [
        'Synced across devices',
        'High-quality mobile app',
        'A dictionary that is always with you',
      ],
      everywhere: [
        '*Translate* no matter what you are doing',
        'Vocably is an ecosystem built for people who actively use a foreign language.',
      ],
      appStoreBadge: 'Download on the',
      googlePlayBadge: 'GET IT ON',
      promoTile: 'Select,\n*translate*,\nand *learn*',
      marqueeSub:
        'Translate any word or phrase instantly and learn it on your phone.',
    },
    article: magicArticle,
    subtitle: magicSubtitle,
    subtitleTranslation: 'This is the magic of the moment.',
    pageText: ['mit seiner ', 'Magie', ' und ließ'],
    androidExtension: 'Select, translate,\nand save',
    androidExtensionSub: 'words while surfing the web\nin any mobile browser.',
    webSearch: 'Web search',
    ebook: 'Integrates with most Android e-\u2060book readers.',
    done: 'Done',
    desktopExtension: 'Browse the web\nand watch YouTube',
    desktopExtensionSub: 'on your computer with the Vocably extension.',
    customLists: 'Generate card lists',
    customListsSub: 'by prompting the AI.',
    customListsPrompt: 'popular verbs',
    customListsCards: [
      ['entscheiden', 'to decide'],
      ['erreichen', 'to achieve, to reach'],
      ['verbessern', 'to improve'],
      ['erklären', 'to explain'],
      ['bemerken', 'to notice'],
      ['vermeiden', 'to avoid'],
      ['überzeugen', 'to convince'],
      ['ausleihen', 'to borrow'],
      ['verzeihen', 'to forgive'],
      ['vorschlagen', 'to suggest'],
    ],
  },
  es: {
    title: 'Una herramienta para aprender idiomas.',
    iosHeaderTitle: 'Traduce y aprende.',
    featureGraphicTitle:
      'Una combinación bastante buena de *diccionario* y *sistema de aprendizaje*.',
    languageCount: 'Más de 100 idiomas.',
    search: 'confiable',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'fiable, confiable',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'fiable, confiable',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'trustworthy',
        translation: 'fiable, de confianza',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'dependable',
        translation: 'fiable, confiable',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
    ],
    incorrectTranslations: ['rápido, veloz', 'caro, costoso', 'frágil, débil'],
    learnButton: 'Aprender',
    grades: ['Aún no', 'Casi', '¡Lo tengo!'],
    revealHint: 'Toca para ver la traducción',
    example: 'Ejemplo:',
    translate: 'Traduce',
    translateSub: 'cualquier palabra o frase.',
    learn: 'Aprende',
    learnSub: 'con cuestionarios y preguntas interactivas.',
    extension: 'Traduce y guarda',
    extensionSub: 'con un solo clic usando la extensión de Safari para iOS.',
    cws: {
      save: [
        'Guarda las palabras *traducidas*',
        'Un diccionario con IA para guardar palabras y frases nuevas.',
      ],
      youtube: [
        'Subtítulos dobles en *YouTube*',
        'Ve el original y su traducción al mismo tiempo. Haz clic en cualquier palabra para traducirla y aprenderla.',
      ],
      calls: [
        '*Traduce* y *guarda* durante videollamadas',
        'Ideal para quienes toman clases con un profesor en línea.',
      ],
      study: [
        '*Estúdialas* en *cualquier lugar*',
        'Repasa las palabras guardadas con repetición espaciada en el móvil o en el navegador.',
      ],
      phoneFeatures: [
        'Sincronizado entre dispositivos',
        'Aplicación móvil de alta calidad',
        'Un diccionario que siempre está contigo',
      ],
      everywhere: [
        '*Traduce* hagas lo que hagas',
        'Vocably es un ecosistema creado para quienes usan activamente un idioma extranjero.',
      ],
      appStoreBadge: 'Descárgalo en el',
      googlePlayBadge: 'DISPONIBLE EN',
      promoTile: 'Selecciona,\n*traduce*\ny *aprende*',
      marqueeSub:
        'Traduce cualquier palabra o frase al instante y apréndela en tu teléfono.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Es la forma más confiable de llegar allí.',
    pageText: reliablePage,
    androidExtension: 'Selecciona, traduce y guarda',
    androidExtensionSub:
      'palabras mientras navegas por la web en cualquier navegador móvil.',
    webSearch: 'Búsqueda web',
    ebook: 'Se integra con la mayoría de lectores de e-\u2060books de Android.',
    done: 'Listo',
    desktopExtension: 'Navega por la web y mira YouTube',
    desktopExtensionSub: 'en tu computadora con la extensión de Vocably.',
    customLists: 'Genera listas de tarjetas',
    customListsSub: 'pidiéndoselo a la IA.',
    customListsPrompt: 'verbos populares',
    customListsCards: withTranslations([
      'lograr',
      'decidir',
      'mejorar',
      'explicar',
      'notar',
      'evitar',
      'convencer',
      'pedir prestado',
      'perdonar',
      'sugerir',
    ]),
  },
  pt: {
    title: 'Uma ferramenta para aprender idiomas.',
    iosHeaderTitle: 'Traduza e aprenda.',
    featureGraphicTitle:
      'Uma combinação bem boa de *dicionário* e *sistema de aprendizado*.',
    languageCount: 'Mais de 100 idiomas.',
    search: 'confiável',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'confiável, fidedigno',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'confiável, fidedigno',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'trustworthy',
        translation: 'confiável, fidedigno',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'dependable',
        translation: 'confiável, seguro',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
    ],
    incorrectTranslations: ['rápido, veloz', 'caro, custoso', 'frágil, fraco'],
    learnButton: 'Aprender',
    grades: ['Ainda não', 'Quase', 'Acertei!'],
    revealHint: 'Toque para ver a tradução',
    example: 'Exemplo:',
    translate: 'Traduza',
    translateSub: 'quaisquer palavras ou frases.',
    learn: 'Aprenda',
    learnSub: 'com testes e perguntas interativas.',
    extension: 'Traduza e salve',
    extensionSub: 'com um único clique usando a extensão do Safari para iOS.',
    cws: {
      save: [
        'Salve as palavras *traduzidas*',
        'Um dicionário com IA para salvar novas palavras e frases.',
      ],
      youtube: [
        'Legendas duplas no *YouTube*',
        'Veja o original e a tradução ao mesmo tempo. Clique em qualquer palavra para traduzi-la e aprendê-la.',
      ],
      calls: [
        '*Traduza* e *salve* durante videochamadas',
        'Perfeito para quem tem aulas com um professor on-line.',
      ],
      study: [
        '*Estude-as* em *qualquer lugar*',
        'Revise as palavras salvas com repetição espaçada no celular ou no navegador.',
      ],
      phoneFeatures: [
        'Sincronizado entre dispositivos',
        'Aplicativo móvel de alta qualidade',
        'Um dicionário que está sempre com você',
      ],
      everywhere: [
        '*Traduza* não importa o que esteja fazendo',
        'O Vocably é um ecossistema criado para quem usa ativamente um idioma estrangeiro.',
      ],
      appStoreBadge: 'Baixar na',
      googlePlayBadge: 'DISPONÍVEL NO',
      promoTile: 'Selecione,\n*traduza*\ne *aprenda*',
      marqueeSub:
        'Traduza qualquer palavra ou frase na hora e aprenda no seu celular.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'É a maneira mais confiável de chegar lá.',
    pageText: reliablePage,
    androidExtension: 'Selecione, traduza e salve',
    androidExtensionSub:
      'palavras enquanto navega na web em qualquer navegador móvel.',
    webSearch: 'Pesquisa na web',
    ebook:
      'Integra-\u2060se à maioria dos leitores de e-\u2060books para Android.',
    done: 'Concluído',
    desktopExtension: 'Navegue na web e assista ao YouTube',
    desktopExtensionSub: 'no seu computador com a extensão do Vocably.',
    customLists: 'Gere listas de cartões',
    customListsSub: 'pedindo à IA.',
    customListsPrompt: 'verbos populares',
    customListsCards: withTranslations([
      'alcançar',
      'decidir',
      'melhorar',
      'explicar',
      'notar',
      'evitar',
      'convencer',
      'pedir emprestado',
      'perdoar',
      'sugerir',
    ]),
  },
  ru: {
    title: 'Инструмент для изучения языков.',
    iosHeaderTitle: 'Переводите и учите.',
    featureGraphicTitle:
      'Довольно качественная комбинация *словаря* и *системы обучения*.',
    languageCount: 'Более 100 языков.',
    search: 'надёжный',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'надежный, достоверный',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'надежный, достоверный',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: 'надежный, достоверный',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: 'надежный, достоверный, заслуживающий доверия',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
    ],
    incorrectTranslations: [
      'быстрый, скорый',
      'дорогой, ценный',
      'хрупкий, слабый',
    ],
    learnButton: 'Учить',
    grades: ['Ещё нет', 'Почти', 'Знаю!'],
    revealHint: 'Нажмите для перевода',
    example: 'Пример:',
    translate: 'Переводите',
    translateSub: 'любые слова и фразы.',
    learn: 'Учите',
    learnSub: 'при помощи интерактивных вопросов.',
    extension: 'Переводите и сохраняйте',
    extensionSub: 'в один клик с помощью расширения Safari для iOS.',
    cws: {
      save: [
        'Сохраняйте *переведенные* слова',
        'ИИ-словарь, в котором можно сохранять новые слова и фразы.',
      ],
      youtube: [
        'Двойные субтитры на *YouTube*',
        'Смотрите оригинал и перевод одновременно. Нажмите на любое слово, чтобы перевести и выучить его.',
      ],
      calls: [
        '*Переводите* и *сохраняйте* во время видеозвонков',
        'Идеально для тех, кто занимается с онлайн-репетитором.',
      ],
      study: [
        '*Учите* их *где угодно*',
        'Повторяйте сохраненные слова по методу интервальных повторений на телефоне или в браузере.',
      ],
      phoneFeatures: [
        'Синхронизация между устройствами',
        'Качественное мобильное приложение',
        'Словарь, который всегда с вами',
      ],
      everywhere: [
        '*Переводите*, чем бы вы ни занимались',
        'Vocably — это экосистема для тех, кто активно пользуется иностранным языком.',
      ],
      appStoreBadge: 'Загрузите в',
      googlePlayBadge: 'ДОСТУПНО В',
      promoTile: 'Выделяйте,\n*переводите*\nи *учите*',
      marqueeSub:
        'Мгновенно переводите любые слова и фразы и учите их на телефоне.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Это самый надежный способ туда добраться.',
    pageText: reliablePage,
    androidExtension: 'Выделяйте, переводите и сохраняйте',
    androidExtensionSub:
      'слова, просматривая сайты в любом мобильном браузере.',
    webSearch: 'Веб-поиск',
    ebook: 'Интегрируется с\u00a0большинством читалок для\u00a0Android.',
    done: 'Готово',
    desktopExtension: 'Читайте сайты и смотрите YouTube',
    desktopExtensionSub: 'с\u00a0расширением Vocably на\u00a0компьютере.',
    customLists: 'Создавайте списки карточек',
    customListsSub: 'запросом к ИИ.',
    customListsPrompt: 'популярные глаголы',
    customListsCards: withTranslations([
      'достигать',
      'решать',
      'улучшать',
      'объяснять',
      'замечать',
      'избегать',
      'убеждать',
      'одалживать',
      'прощать',
      'предлагать',
    ]),
  },
  uk: {
    title: 'Інструмент для вивчення мов.',
    iosHeaderTitle: 'Перекладайте та вчіть.',
    featureGraphicTitle:
      'Досить якісне поєднання *словника* та *системи навчання*.',
    languageCount: 'Понад 100 мов.',
    search: 'надійний',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'надійний, достовірний',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'надійний, достовірний',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: 'надійний, безвідмовний',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: 'надійний, довірливий',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'secure',
        translation: 'безпечний, надійний',
        definitions: ['free from danger or threat', 'firmly fixed or fastened'],
        examples: ['a secure area', 'secure finances'],
        partOfSpeech: 'adjective',
        ipa: 'sɪˈkjʊr',
        number: 'singular',
        frequency: 7,
      },
    ],
    incorrectTranslations: [
      'швидкий, скорий',
      'дорогий, цінний',
      'крихкий, слабкий',
    ],
    learnButton: 'Вчити',
    grades: ['Ще ні', 'Майже', 'Знаю!'],
    revealHint: 'Натисніть для перекладу',
    example: 'Приклад:',
    translate: 'Перекладайте',
    translateSub: 'будь-які слова та фрази.',
    learn: 'Вчіть',
    learnSub: 'за допомогою інтерактивних запитань.',
    extension: 'Перекладайте та зберігайте',
    extensionSub: 'в один клік за допомогою розширення Safari для iOS.',
    cws: {
      save: [
        'Зберігайте *перекладені* слова',
        'ШІ-словник, у якому можна зберігати нові слова та фрази.',
      ],
      youtube: [
        'Подвійні субтитри на *YouTube*',
        'Дивіться оригінал і переклад одночасно. Натисніть на будь-яке слово, щоб перекласти й вивчити його.',
      ],
      calls: [
        '*Перекладайте* та *зберігайте* під час відеодзвінків',
        'Ідеально для тих, хто займається з онлайн-репетитором.',
      ],
      study: [
        '*Вчіть* їх *будь-де*',
        'Повторюйте збережені слова за методом інтервальних повторень на телефоні або в браузері.',
      ],
      phoneFeatures: [
        'Синхронізація між пристроями',
        'Якісний мобільний застосунок',
        'Словник, який завжди з вами',
      ],
      everywhere: [
        '*Перекладайте*, хоч би чим ви займалися',
        'Vocably — це екосистема для тих, хто активно користується іноземною мовою.',
      ],
      appStoreBadge: 'Завантажте в',
      googlePlayBadge: 'ДОСТУПНО В',
      promoTile: 'Виділяйте,\n*перекладайте*\nй *вивчайте*',
      marqueeSub:
        'Миттєво перекладайте будь-які слова й фрази та вивчайте їх на телефоні.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Це найнадійніший спосіб туди дістатися.',
    pageText: reliablePage,
    androidExtension: 'Виділяйте, перекладайте та зберігайте',
    androidExtensionSub:
      'слова, переглядаючи сайти в будь-якому мобільному браузері.',
    webSearch: 'Пошук в Інтернеті',
    ebook: 'Інтегрується з\u00a0більшістю читалок для\u00a0Android.',
    done: 'Готово',
    desktopExtension: 'Читайте сайти та дивіться YouTube',
    desktopExtensionSub: 'з\u00a0розширенням Vocably на\u00a0комп’ютері.',
    customLists: 'Створюйте списки карток',
    customListsSub: 'запитом до ШІ.',
    customListsPrompt: 'популярні дієслова',
    customListsCards: withTranslations([
      'досягати',
      'вирішувати',
      'покращувати',
      'пояснювати',
      'помічати',
      'уникати',
      'переконувати',
      'позичати',
      'прощати',
      'пропонувати',
    ]),
  },
  tr: {
    title: 'Bir dil öğrenme aracı.',
    iosHeaderTitle: 'Çevirin ve öğrenin.',
    featureGraphicTitle:
      '*Sözlük* ve *öğrenme sisteminin* oldukça kaliteli bir birleşimi.',
    languageCount: '100+ dil.',
    search: 'güvenilir',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'güvenilir, sağlam',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'güvenilir, sağlam',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'trustworthy',
        translation: 'güvenilir, emin, sağlam',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'dependable',
        translation: 'güvenilir, sağlam',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'credible',
        translation: 'güvenilir, inandırıcı',
        definitions: [
          'believable or trustworthy',
          'capable of being believed; plausible',
        ],
        examples: ['a credible witness', 'credible evidence'],
        partOfSpeech: 'adjective',
        ipa: 'ˈkrɛdɪbəl',
        number: 'singular',
        frequency: 6,
      },
    ],
    incorrectTranslations: [
      'hızlı, çabuk',
      'pahalı, değerli',
      'kırılgan, zayıf',
    ],
    learnButton: 'Öğren',
    grades: ['Henüz değil', 'Neredeyse', 'Biliyorum!'],
    revealHint: 'Çeviriyi görmek için dokun',
    example: 'Örnek:',
    translate: 'Çevirin',
    translateSub: 'her türlü kelime ve ifadeyi.',
    learn: 'Öğrenin',
    learnSub: 'testler ve etkileşimli sorularla.',
    extension: 'Çevirin ve kaydedin',
    extensionSub: 'iOS Safari Uzantısı ile tek tıkla.',
    cws: {
      save: [
        '*Çevrilen* kelimeleri kaydedin',
        'Yeni kelime ve ifadeleri kaydetmenizi sağlayan yapay zekâ destekli bir sözlük.',
      ],
      youtube: [
        '*YouTube* için çift altyazı',
        'Orijinal altyazıyı ve\nçevirisini aynı anda görün.\nÇevirmek ve öğrenmek için\nbir kelimeye tıklayın.',
      ],
      calls: [
        'Görüntülü görüşmelerde *çevirin* ve *kaydedin*',
        'Çevrim içi bir öğretmenle ders alan herkes için ideal.',
      ],
      study: [
        'Onları *her yerde* *çalışın*',
        'Kaydettiğiniz kelimeleri telefonunuzda veya tarayıcınızda aralıklı tekrarla gözden geçirin.',
      ],
      phoneFeatures: [
        'Cihazlar arasında senkronize',
        'Yüksek kaliteli mobil uygulama',
        'Her zaman yanınızda olan bir sözlük',
      ],
      everywhere: [
        'Ne yaparsanız yapın *çevirin*',
        'Vocably, yabancı bir dili aktif olarak kullananlar için tasarlanmış bir ekosistemdir.',
      ],
      appStoreBadge: 'Şimdi indirin',
      googlePlayBadge: 'ŞİMDİ EDİNİN',
      promoTile: 'Seç,\n*çevir*\nve *öğren*',
      marqueeSub:
        'Herhangi bir kelimeyi veya ifadeyi anında çevir ve telefonunda öğren.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Oraya ulaşmanın en güvenilir yolu bu.',
    pageText: reliablePage,
    androidExtension: 'Kelimeleri seçin, çevirin ve kaydedin',
    androidExtensionSub: "herhangi bir mobil tarayıcıda web'de gezinirken.",
    webSearch: "Web'de ara",
    ebook: 'Çoğu Android e-\u2060kitap okuyucusuyla entegre olur.',
    done: 'Tamam',
    desktopExtension: "Web'de gezinin ve YouTube izleyin",
    desktopExtensionSub: 'bilgisayarınızda Vocably uzantısıyla.',
    customLists: 'Kart listeleri oluşturun',
    customListsSub: 'yapay zekâya istem yazarak.',
    customListsPrompt: 'popüler fiiller',
    customListsCards: withTranslations([
      'başarmak',
      'karar vermek',
      'geliştirmek',
      'açıklamak',
      'fark etmek',
      'kaçınmak',
      'ikna etmek',
      'ödünç almak',
      'affetmek',
      'önermek',
    ]),
  },
  vi: {
    title: 'Công cụ học ngoại ngữ.',
    iosHeaderTitle: 'Dịch và học.',
    featureGraphicTitle:
      'Sự kết hợp khá chất lượng giữa *từ điển* và *hệ thống học tập*.',
    languageCount: 'Hơn 100 ngôn ngữ.',
    search: 'đáng tin cậy',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'đáng tin cậy, tin cậy',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'đáng tin cậy, tin cậy',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'trustworthy',
        translation: 'đáng tin cậy, tin cậy, đáng tin',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'dependable',
        translation: 'đáng tin cậy, đáng tin',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
    ],
    incorrectTranslations: [
      'nhanh, nhanh chóng',
      'đắt, đắt tiền',
      'mong manh, yếu ớt',
    ],
    learnButton: 'Học',
    grades: ['Chưa biết', 'Gần đúng', 'Đã nhớ!'],
    revealHint: 'Chạm để xem bản dịch',
    example: 'Ví dụ:',
    translate: 'Dịch',
    translateSub: 'bất kỳ từ hoặc cụm từ nào.',
    learn: 'Học',
    learnSub: 'qua các bài kiểm tra và câu hỏi tương tác.',
    extension: 'Dịch và lưu',
    extensionSub: 'chỉ với một cú nhấp bằng Tiện ích mở rộng Safari trên iOS.',
    cws: {
      save: [
        'Lưu các từ *đã dịch*',
        'Từ điển AI giúp bạn lưu từ và cụm từ mới.',
      ],
      youtube: [
        'Phụ đề song ngữ trên *YouTube*',
        'Xem phụ đề gốc và bản dịch cùng lúc. Nhấp vào bất kỳ từ nào để dịch và ghi nhớ.',
      ],
      calls: [
        '*Dịch* và *lưu* trong khi gọi video',
        'Lý tưởng cho những ai học cùng gia sư trực tuyến.',
      ],
      study: [
        '*Học* chúng ở *mọi nơi*',
        'Ôn lại các từ đã lưu bằng phương pháp lặp lại ngắt quãng trên điện thoại hoặc trình duyệt.',
      ],
      phoneFeatures: [
        'Đồng bộ giữa các thiết bị',
        'Ứng dụng di động chất lượng cao',
        'Một cuốn từ điển luôn ở bên bạn',
      ],
      everywhere: [
        '*Dịch* dù bạn đang làm gì',
        'Vocably là hệ sinh thái dành cho những ai thường xuyên sử dụng ngoại ngữ.',
      ],
      appStoreBadge: 'Tải về trên',
      googlePlayBadge: 'TẢI NỘI DUNG TRÊN',
      promoTile: 'Chọn,\n*dịch*\nvà *học*',
      marqueeSub:
        'Dịch tức thì bất kỳ từ hay cụm từ nào và học chúng trên điện thoại.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Đó là cách đáng tin cậy nhất để đến đó.',
    pageText: reliablePage,
    androidExtension: 'Chọn, dịch và lưu',
    androidExtensionSub: 'từ khi lướt web trên bất kỳ trình duyệt di động nào.',
    webSearch: 'Tìm kiếm trên web',
    ebook: 'Tích hợp với hầu hết trình đọc sách điện\u00a0tử Android.',
    done: 'Xong',
    desktopExtension: 'Duyệt web và xem YouTube',
    desktopExtensionSub:
      'trên máy tính với tiện\u00a0ích mở\u00a0rộng Vocably.',
    customLists: 'Tạo danh sách thẻ',
    customListsSub: 'bằng cách gửi yêu cầu cho AI.',
    customListsPrompt: 'động từ phổ biến',
    customListsCards: withTranslations([
      'đạt được',
      'quyết định',
      'cải thiện',
      'giải thích',
      'nhận thấy',
      'tránh',
      'thuyết phục',
      'mượn',
      'tha thứ',
      'gợi ý',
    ]),
  },
  zh: {
    title: '一款语言学习工具。',
    iosHeaderTitle: '翻译并学习。',
    featureGraphicTitle: '*词典*与*学习系统*的出色结合。',
    languageCount: '支持 100 多种语言。',
    search: '可靠',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: '可靠的，值得信赖的',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: '可靠的, 可信赖的',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: '可靠的, 值得信赖的',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: '值得信赖, 可靠',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'credible',
        translation: '可信的, 可靠的',
        definitions: [
          'believable or trustworthy',
          'capable of being believed; plausible',
        ],
        examples: ['a credible witness', 'credible evidence'],
        partOfSpeech: 'adjective',
        ipa: 'ˈkrɛdɪbəl',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'reliable',
        translation: '可靠的',
        ipa: '',
        definitions: [],
        examples: [],
      },
    ],
    incorrectTranslations: [
      '快速的，迅速的',
      '昂贵的，贵重的',
      '易碎的，脆弱的',
    ],
    learnButton: '学习',
    grades: ['还不会', '快会了', '会了！'],
    revealHint: '轻触查看翻译',
    example: '例句：',
    translate: '翻译',
    translateSub: '任何单词或短语。',
    learn: '学习',
    learnSub: '通过测验和互动问题。',
    extension: '翻译并保存',
    extensionSub: '只需一键，借助 iOS Safari 扩展程序即可完成。',
    cws: {
      save: ['保存*翻译过*的单词', '一款 AI 词典，\n帮你保存新单词和短语。'],
      youtube: [
        '*YouTube*\n双语字幕',
        '同时显示原文和译文。\n点击任意单词，\n即可翻译并记住它。',
      ],
      calls: [
        '视频通话时\n也能*翻译*和*保存*',
        '非常适合跟着在线老师上课的人。',
      ],
      study: ['随时随地*学习*', '在手机或浏览器上\n用间隔重复复习保存的单词。'],
      phoneFeatures: ['多设备同步', '高品质移动应用', '随身携带的词典'],
      everywhere: [
        '无论做什么，\n都能随时*翻译*',
        'Vocably 是专为\n积极使用外语的人\n打造的生态系统。',
      ],
      appStoreBadge: '下载于',
      googlePlayBadge: '立即获取',
      promoTile: '选中，\n*翻译*\n并*学习*',
      marqueeSub: '即时翻译任何单词或短语，\n并在手机上学习。',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: '这是到达那里最可靠的方式。',
    pageText: reliablePage,
    androidExtension: '选择、翻译并保存单词',
    androidExtensionSub: '在任意移动浏览器中\n浏览网页时即可使用。',
    webSearch: '网页搜索',
    ebook: '支持大多数\nAndroid\n电子书阅读器。',
    done: '完成',
    desktopExtension: '浏览网页、\n观看 YouTube',
    desktopExtensionSub: '在电脑上使用 Vocably 扩展程序。',
    customLists: '生成单词卡列表',
    customListsSub: '只需向 AI 发出请求。',
    customListsPrompt: '常用动词',
    customListsCards: withTranslations([
      '实现',
      '决定',
      '改进',
      '解释',
      '注意到',
      '避免',
      '说服',
      '借',
      '原谅',
      '建议',
    ]),
  },
  'zh-TW': {
    title: '一款語言學習工具。',
    iosHeaderTitle: '翻譯並學習。',
    featureGraphicTitle: '*字典*與*學習系統*的絕佳結合。',
    languageCount: '支援 100 多種語言。',
    search: '可靠',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: '可靠的，值得信賴的',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: '可靠, 可信賴',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: '可靠的, 值得信賴的',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: '值得信賴, 可靠',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
    ],
    incorrectTranslations: [
      '快速的，迅速的',
      '昂貴的，貴重的',
      '易碎的，脆弱的',
    ],
    learnButton: '學習',
    grades: ['還不會', '快會了', '會了！'],
    revealHint: '輕觸查看翻譯',
    example: '例句：',
    translate: '翻譯',
    translateSub: '任何單字或片語。',
    learn: '學習',
    learnSub: '透過測驗和互動式問題。',
    extension: '翻譯並儲存',
    extensionSub: '只要一鍵，透過 iOS Safari 擴充功能即可完成。',
    cws: {
      save: ['儲存*翻譯過*的單字', '一款 AI 字典，\n幫你儲存新單字和片語。'],
      youtube: [
        '*YouTube*\n雙語字幕',
        '同時顯示原文和譯文。\n點擊任何單字，\n即可翻譯並記住它。',
      ],
      calls: [
        '視訊通話時\n也能*翻譯*和*儲存*',
        '非常適合跟著線上老師上課的人。',
      ],
      study: ['隨時隨地*學習*', '在手機或瀏覽器上\n用間隔重複複習儲存的單字。'],
      phoneFeatures: ['跨裝置同步', '高品質行動應用程式', '隨身攜帶的字典'],
      everywhere: [
        '無論做什麼，\n都能隨時*翻譯*',
        'Vocably 是專為\n積極使用外語的人\n打造的生態系統。',
      ],
      appStoreBadge: '下載於',
      googlePlayBadge: '立即取得',
      promoTile: '選取，\n*翻譯*\n並*學習*',
      marqueeSub: '即時翻譯任何單字或片語，\n並在手機上學習。',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: '這是到達那裡最可靠的方式。',
    pageText: reliablePage,
    androidExtension: '選取、翻譯並儲存單字',
    androidExtensionSub: '在任何行動瀏覽器中\n瀏覽網頁時即可使用。',
    webSearch: '網頁搜尋',
    ebook: '支援大多數\nAndroid\n電子書閱讀器。',
    done: '完成',
    desktopExtension: '瀏覽網頁、\n觀看 YouTube',
    desktopExtensionSub: '在電腦上使用 Vocably 擴充功能。',
    customLists: '產生單字卡清單',
    customListsSub: '只需向 AI 提出要求。',
    customListsPrompt: '常用動詞',
    customListsCards: withTranslations([
      '實現',
      '決定',
      '改善',
      '解釋',
      '注意到',
      '避免',
      '說服',
      '借',
      '原諒',
      '建議',
    ]),
  },
  pl: {
    title: 'Narzędzie do nauki języków.',
    iosHeaderTitle: 'Tłumacz i ucz się.',
    featureGraphicTitle: 'Udane połączenie *słownika* i *systemu nauki*.',
    languageCount: 'Ponad 100 języków.',
    search: 'niezawodny',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'niezawodny, wiarygodny',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'niezawodny, wiarygodny',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: 'niezawodny, solidny',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: 'godny zaufania, wiarygodny',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'secure',
        translation: 'bezpieczny, pewny',
        definitions: ['free from danger or threat', 'firmly fixed or fastened'],
        examples: ['a secure area', 'secure finances'],
        partOfSpeech: 'adjective',
        ipa: 'sɪˈkjʊr',
        number: 'singular',
        frequency: 7,
      },
    ],
    incorrectTranslations: ['szybki, prędki', 'drogi, cenny', 'kruchy, słaby'],
    learnButton: 'Ucz się',
    grades: ['Jeszcze nie', 'Prawie', 'Mam to!'],
    revealHint: 'Dotknij, aby zobaczyć tłumaczenie',
    example: 'Przykład:',
    translate: 'Tłumacz',
    translateSub: 'dowolne słowa i frazy.',
    learn: 'Ucz się',
    learnSub: 'dzięki interaktywnym pytaniom.',
    extension: 'Tłumacz i zapisuj',
    extensionSub: 'jednym dotknięciem dzięki rozszerzeniu Safari na iOS.',
    cws: {
      save: [
        'Zapisuj *przetłumaczone* słowa',
        'Słownik z AI, w którym zapiszesz nowe słowa i frazy.',
      ],
      youtube: [
        'Podwójne napisy na *YouTube*',
        'Oglądaj oryginał i tłumaczenie jednocześnie. Kliknij dowolne słowo, aby je przetłumaczyć i zapamiętać.',
      ],
      calls: [
        '*Tłumacz* i *zapisuj* podczas rozmów wideo',
        'Idealne dla osób, które uczą się z lektorem online.',
      ],
      study: [
        '*Ucz się* ich *wszędzie*',
        'Powtarzaj zapisane słowa metodą powtórek w odstępach na telefonie lub w przeglądarce.',
      ],
      phoneFeatures: [
        'Synchronizacja między urządzeniami',
        'Dopracowana aplikacja mobilna',
        'Słownik zawsze pod ręką',
      ],
      everywhere: [
        '*Tłumacz*, cokolwiek robisz',
        'Vocably to ekosystem dla osób, które na co dzień korzystają z języka obcego.',
      ],
      appStoreBadge: 'Pobierz z',
      googlePlayBadge: 'POBIERZ Z',
      promoTile: 'Zaznaczaj,\n*tłumacz*\ni *ucz się*',
      marqueeSub:
        'Błyskawicznie tłumacz dowolne słowa i frazy, a potem ucz się ich na telefonie.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'To najbardziej niezawodny sposób, żeby tam dotrzeć.',
    pageText: reliablePage,
    androidExtension: 'Zaznaczaj, tłumacz i zapisuj',
    androidExtensionSub:
      'słowa podczas przeglądania stron w dowolnej przeglądarce mobilnej.',
    webSearch: 'Wyszukaj w internecie',
    ebook: 'Działa z\u00a0większością czytników e-booków na\u00a0Androida.',
    done: 'Gotowe',
    desktopExtension: 'Czytaj strony i oglądaj YouTube',
    desktopExtensionSub: 'z\u00a0rozszerzeniem Vocably na\u00a0komputerze.',
    customLists: 'Twórz listy fiszek',
    customListsSub: 'jednym poleceniem dla AI.',
    customListsPrompt: 'popularne czasowniki',
    customListsCards: withTranslations([
      'osiągać',
      'decydować',
      'ulepszać',
      'wyjaśniać',
      'zauważać',
      'unikać',
      'przekonywać',
      'pożyczać',
      'wybaczać',
      'proponować',
    ]),
  },
  sk: {
    title: 'Nástroj na učenie jazykov.',
    iosHeaderTitle: 'Prekladajte a učte sa.',
    featureGraphicTitle: 'Vydarené spojenie *slovníka* a *systému učenia*.',
    languageCount: 'Viac ako 100 jazykov.',
    search: 'spoľahlivý',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'spoľahlivý, dôveryhodný',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'spoľahlivý, dôveryhodný',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: 'spoľahlivý, solídny',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: 'dôveryhodný, spoľahlivý',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'secure',
        translation: 'bezpečný, istý',
        definitions: ['free from danger or threat', 'firmly fixed or fastened'],
        examples: ['a secure area', 'secure finances'],
        partOfSpeech: 'adjective',
        ipa: 'sɪˈkjʊr',
        number: 'singular',
        frequency: 7,
      },
    ],
    incorrectTranslations: ['rýchly, svižný', 'drahý, cenný', 'krehký, slabý'],
    learnButton: 'Učiť sa',
    grades: ['Ešte nie', 'Skoro', 'Mám to!'],
    revealHint: 'Ťuknutím zobrazíte preklad',
    example: 'Príklad:',
    translate: 'Prekladajte',
    translateSub: 'akékoľvek slová a frázy.',
    learn: 'Učte sa',
    learnSub: 'pomocou interaktívnych otázok.',
    extension: 'Prekladajte a ukladajte',
    extensionSub: 'jedným ťuknutím s rozšírením Safari pre iOS.',
    cws: {
      save: [
        'Ukladajte *preložené* slová',
        'Slovník s AI, do ktorého si uložíte nové slová a frázy.',
      ],
      youtube: [
        'Dvojité titulky na *YouTube*',
        'Sledujte originál a preklad naraz. Kliknite na ktorékoľvek slovo, preložte si ho a naučte sa ho.',
      ],
      calls: [
        '*Prekladajte* a *ukladajte* počas videohovorov',
        'Ideálne pre tých, ktorí sa učia s online lektorom.',
      ],
      study: [
        '*Učte sa* ich *kdekoľvek*',
        'Opakujte uložené slová metódou rozloženého opakovania v telefóne alebo v prehliadači.',
      ],
      phoneFeatures: [
        'Synchronizácia medzi zariadeniami',
        'Kvalitná mobilná aplikácia',
        'Slovník, ktorý máte vždy pri sebe',
      ],
      everywhere: [
        '*Prekladajte*, nech robíte čokoľvek',
        'Vocably je ekosystém pre tých, ktorí cudzí jazyk aktívne používajú.',
      ],
      appStoreBadge: 'Stiahnuť z',
      googlePlayBadge: 'TERAZ NA',
      promoTile: 'Označte,\n*preložte*\na *naučte sa*',
      marqueeSub:
        'Okamžite prekladajte akékoľvek slová a frázy a učte sa ich v telefóne.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Je to najspoľahlivejší spôsob, ako sa tam dostať.',
    pageText: reliablePage,
    androidExtension: 'Označte, preložte a uložte',
    androidExtensionSub:
      'slová pri prehliadaní webu v akomkoľvek mobilnom prehliadači.',
    webSearch: 'Hľadať na webe',
    ebook: 'Funguje s\u00a0väčšinou čítačiek e-kníh pre\u00a0Android.',
    done: 'Hotovo',
    desktopExtension: 'Čítajte weby a pozerajte YouTube',
    desktopExtensionSub: 's\u00a0rozšírením Vocably v\u00a0počítači.',
    customLists: 'Vytvárajte zoznamy kartičiek',
    customListsSub: 'jednou požiadavkou na AI.',
    customListsPrompt: 'bežné slovesá',
    customListsCards: withTranslations([
      'dosiahnuť',
      'rozhodnúť',
      'zlepšiť',
      'vysvetliť',
      'všimnúť si',
      'vyhnúť sa',
      'presvedčiť',
      'požičať si',
      'odpustiť',
      'navrhnúť',
    ]),
  },
  cs: {
    title: 'Nástroj pro učení jazyků.',
    iosHeaderTitle: 'Překládejte a učte se.',
    featureGraphicTitle: 'Povedené spojení *slovníku* a *systému učení*.',
    languageCount: 'Přes 100 jazyků.',
    search: 'spolehlivý',
    sourceLanguage: 'en',
    searchItem: {
      source: 'reliable',
      translation: 'spolehlivý, důvěryhodný',
      definitions: [
        'consistently good in quality or performance',
        'able to be trusted',
      ],
      examples: ['a reliable car', 'trustworthy analysis'],
      partOfSpeech: 'adjective',
      ipa: 'rɪˈlaɪəbl',
      number: 'singular',
    },
    phoneSearchItems: [
      {
        source: 'reliable',
        translation: 'spolehlivý, důvěryhodný',
        definitions: [
          'consistently good in quality or performance',
          'able to be trusted',
        ],
        examples: ['a reliable car', 'trustworthy analysis'],
        partOfSpeech: 'adjective',
        ipa: 'rɪˈlaɪəbl',
        number: 'singular',
        frequency: 7,
      },
      {
        source: 'dependable',
        translation: 'spolehlivý, solidní',
        definitions: ['capable of being relied on; trustworthy'],
        examples: ['a dependable friend', 'a dependable source'],
        partOfSpeech: 'adjective',
        ipa: 'dɪˈpɛndəbl',
        number: 'singular',
        frequency: 5,
      },
      {
        source: 'trustworthy',
        translation: 'důvěryhodný, spolehlivý',
        definitions: [
          'deserving of trust or confidence; dependable and reliable',
        ],
        examples: [
          'She is a trustworthy friend.',
          'A trustworthy source for information.',
        ],
        partOfSpeech: 'adjective',
        ipa: 'ˈtrʌstˌwɜːrði',
        number: 'singular',
        frequency: 6,
      },
      {
        source: 'secure',
        translation: 'bezpečný, jistý',
        definitions: ['free from danger or threat', 'firmly fixed or fastened'],
        examples: ['a secure area', 'secure finances'],
        partOfSpeech: 'adjective',
        ipa: 'sɪˈkjʊr',
        number: 'singular',
        frequency: 7,
      },
    ],
    incorrectTranslations: ['rychlý, hbitý', 'drahý, cenný', 'křehký, slabý'],
    learnButton: 'Učit se',
    grades: ['Ještě ne', 'Skoro', 'Mám to!'],
    revealHint: 'Klepnutím zobrazíte překlad',
    example: 'Příklad:',
    translate: 'Překládejte',
    translateSub: 'jakákoli slova a fráze.',
    learn: 'Učte se',
    learnSub: 'pomocí interaktivních otázek.',
    extension: 'Překládejte a ukládejte',
    extensionSub: 'jedním klepnutím s rozšířením Safari pro iOS.',
    cws: {
      save: [
        'Ukládejte *přeložená* slova',
        'Slovník s AI, do kterého si uložíte nová slova a fráze.',
      ],
      youtube: [
        'Dvojité titulky na *YouTube*',
        'Sledujte originál a překlad najednou. Klikněte na kterékoli slovo, přeložte si ho a naučte se ho.',
      ],
      calls: [
        '*Překládejte* a *ukládejte* při videohovorech',
        'Ideální pro ty, kdo se učí s online lektorem.',
      ],
      study: [
        '*Učte se* je *kdekoli*',
        'Opakujte uložená slova metodou rozloženého opakování v telefonu nebo v prohlížeči.',
      ],
      phoneFeatures: [
        'Synchronizace mezi zařízeními',
        'Kvalitní mobilní aplikace',
        'Slovník, který máte vždy u sebe',
      ],
      everywhere: [
        '*Překládejte*, ať děláte cokoli',
        'Vocably je ekosystém pro ty, kdo cizí jazyk aktivně používají.',
      ],
      appStoreBadge: 'Stáhnout z',
      googlePlayBadge: 'NYNÍ NA',
      promoTile: 'Označte,\n*přeložte*\na *naučte se*',
      marqueeSub:
        'Okamžitě překládejte jakákoli slova a fráze a učte se je v telefonu.',
    },
    article: reliableArticle,
    subtitle: reliableSubtitle,
    subtitleTranslation: 'Je to nejspolehlivější způsob, jak se tam dostat.',
    pageText: reliablePage,
    androidExtension: 'Označte, přeložte a uložte',
    androidExtensionSub:
      'slova při procházení webu v jakémkoli mobilním prohlížeči.',
    webSearch: 'Hledat na webu',
    ebook: 'Funguje s\u00a0většinou čteček e-knih pro\u00a0Android.',
    done: 'Hotovo',
    desktopExtension: 'Čtěte weby a sledujte YouTube',
    desktopExtensionSub: 's\u00a0rozšířením Vocably v\u00a0počítači.',
    customLists: 'Vytvářejte seznamy kartiček',
    customListsSub: 'jedním požadavkem na AI.',
    customListsPrompt: 'běžná slovesa',
    customListsCards: withTranslations([
      'dosáhnout',
      'rozhodnout',
      'zlepšit',
      'vysvětlit',
      'všimnout si',
      'vyhnout se',
      'přesvědčit',
      'půjčit si',
      'odpustit',
      'navrhnout',
    ]),
  },
};
