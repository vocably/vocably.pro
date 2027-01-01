import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Obnoviť',
    cancel: 'Zrušiť',
    delete: 'Odstrániť',
    save: 'Uložiť',
    done: 'Hotovo',
    close: 'Zavrieť',
    back: 'Späť',
    ok: 'OK',
    yes: 'Áno',
    no: 'Nie',
    error: 'Chyba',
    goBack: 'Späť',
    operationFailed: 'Operáciu sa nepodarilo vykonať.',
    signIn: 'Prihlásiť sa',
    presentTenses: '(prítomný čas: {{value}})',
    pastTenses: '(minulý čas: {{value}})',
    plural: '(množné číslo: {{value}})',
    frequency_1: 'Zriedkavé slovo',
    frequency_2: 'Pomerne bežné slovo',
    frequency_3: 'Bežné slovo',
    examples: 'Príklady',
    lookUpWithVocably: 'Vyhľadať vo Vocably',
  },
  appLanguagePicker: {
    title: 'Jazyk aplikácie',
  },
  nav: {
    myCards: 'Moje kartičky',
    lookUp: 'Slovník',
    tools: 'Nástroje',
    settings: 'Nastavenia',
    studySettings: 'Nastavenia učenia',
    editCard: 'Upraviť kartičku',
    chatWithCard: 'Chat o kartičke',
    cardGenerator: 'Generátor kartičiek',
    feedback: 'Spätná väzba',
    createAccount: 'Vytvoriť účet',
    previewStudyStep: 'Ukážka kroku učenia',
    exportDeck: 'Export kartičiek',
  },
  settings: {
    notRegistered: 'Zatiaľ nie ste zaregistrovaní.',
    streak: {
      current: 'Aktuálna séria',
      longest: 'Najdlhšia séria',
      studiedToday: 'Dnešné učenie je splnené',
      notStudiedToday: 'Dnes ešte bez učenia',
      studiedTodayHint: 'Vráťte sa zajtra a predĺžte svoju sériu.',
      keepStreakHint: 'Učte sa dnes, aby sa vaša séria neprerušila.',
      startStreakHint: 'Učte sa dnes a začnite novú sériu.',
      days_one: '{{count}} deň',
      days_few: '{{count}} dni',
      days_many: '{{count}} dňa',
      days_other: '{{count}} dní',
    },
    createAccount: 'Vytvoriť účet',
    appLanguage: 'Jazyk aplikácie: {{label}}',
    studySettings: 'Nastavenia učenia',
    studyReminders: {
      title: 'Pripomienky učenia',
      body: 'Pripomienky učenia prichádzajú raz denne, aby vám pripomenuli opakovať vaše <bold>{{languageName}}</bold> kartičky.',
      perLanguageHint:
        'Každý jazyk má vlastné nastavenia pripomienok, ktoré nájdete na obrazovke „Upraviť jazyk“.',
      unregisteredHint:
        'Pripomienky učenia nie sú dostupné pre neregistrovaných používateľov.',
    },
    feedback: {
      title: 'Poslať spätnú väzbu',
      body: 'Chýba vám nejaká dôležitá funkcia alebo sa so mnou chcete podeliť o svoj názor na Vocably? Vaša správa ma poteší.',
    },
    signOut: 'Odhlásiť sa',
    deleteAccount: {
      menuItem: 'Odstrániť môj účet',
      title: 'Odstrániť váš účet?',
      message: 'Túto operáciu nie je možné vrátiť späť.',
    },
    deleteData: {
      menuItem: 'Odstrániť moje údaje',
      title: 'Odstrániť vaše údaje?',
      message: 'Túto operáciu nie je možné vrátiť späť.',
    },
    version: 'Verzia: {{version}}',
  },
  feedback: {
    thanksTitle: 'Ďakujem za vašu spätnú väzbu.',
    thanksFollowUp: 'Čoskoro vám odpoviem e-mailom.',
    sendFailed:
      'Niečo sa pokazilo. Vaša spätná väzba nebola odoslaná. Skúste to znova alebo mi napíšte na d@vocably.pro.',
    noEmailTitle: 'Chýba e-mail',
    noEmailMessage:
      'Uveďte e-mailovú adresu priamo v správe, aby sa k vám mohla dostať odpoveď.',
    send: 'Odoslať',
    intro: 'Máte otázky alebo návrhy na nové funkcie? Napíšte kedykoľvek.',
    personalReply:
      'Vašu správu si osobne prečítam a do niekoľkých dní vám odpoviem e-mailom.',
    willReplyTo: 'Odpoviem vám na e-mailovú adresu <bold>{{email}}</bold>.',
    privateRelayNote:
      'Zdá sa, že pri registrácii bol použitý súkromný e-mail Apple, ale nemajte obavy — malo by to fungovať bez problémov.',
    provideEmail:
      'Uveďte svoju e-mailovú adresu, aby ste dostali osobnú odpoveď na svoju spätnú väzbu.',
    messagePlaceholder: 'Sem napíšte svoju správu',
  },
  error: {
    clearData: {
      title: 'Vymazať údaje aplikácie?',
      message:
        'Vymazaním údajov aplikácie natrvalo odstránite všetok pokrok neregistrovaných používateľov. Pokračovať?',
    },
    tryAgain: 'Skúsiť znova',
    tryHarder: 'Snažte sa viac!',
    clearAndSignOut: 'Vymazať údaje aplikácie a odhlásiť sa',
  },
  howToGroupCards: {
    intro: 'Kartičky je možné zoskupovať pomocou štítkov.',
    swipeLeft:
      'Potiahnite ľubovoľnú existujúcu kartičku doľava a stlačte tlačidlo <tagPlusIcon />.',
    tapOnNew:
      'Alebo stlačte tlačidlo <tagPlusIcon /> na novo pridanej kartičke.',
    studyByTag:
      'Keď vytvoríte aspoň jeden štítok, stlačte ikonu <tagIcon /> na tlačidle Učiť sa a učte sa vybraný štítok alebo skupinu vybraných štítkov.',
  },
  subscription: {
    loadingCustomerStatus: 'Načítavam stav zákazníka',
    goPremium: 'Prejsť na Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Ďalšia platba: {{date}}',
    validUntil: 'Platné do: {{date}}',
    manageSubscription: 'Spravovať predplatné',
    refreshHint: 'Kým sa zmeny prejavia v aplikácii, môže to trvať pár minút.',
    refresh: 'Obnoviť',
  },
  paidAccount: {
    youArePremium: 'Máte účet Premium',
    why: 'Prečo?',
    iDontKnow: 'Neviem.',
    possibleReasons: 'Možné dôvody:',
    reasonEarlyUser: 'Patríte medzi prvých aktívnych používateľov Vocably',
    reasonILikeYou: 'Páčite sa mi',
    enjoyPremium: 'Každopádne si Premium užite.',
    wantToHelp:
      'Chcete tejto aplikácii pomôcť? <rate>Ohodnoťte ju v {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Ladiace menu',
    languageTransformations: 'Transformácie jazykov',
    studyStreak: 'Séria učenia',
    studyStreakTransformations: 'Transformácie série učenia',
    clearStorage: 'Vymazať uložené údaje',
  },
  studySettings: {
    maxCardsPerSession: 'Maximálny počet kartičiek na jedno učenie',
    maxNewPerDay: 'Maximálny počet nových kartičiek za deň',
    pronounceExample: 'Vysloviť ukážkovú vetu',
    pronounceExampleHint:
      'Vďaka tejto možnosti aplikácia počas učenia vo vhodnej chvíli prehrá náhodnú ukážkovú vetu. Musí byť zapnutá možnosť <icon /> — nájdete ju v pravom hornom rohu obrazovky učenia.',
    randomize: 'Vyberať kartičky na učenie náhodne',
    randomizeHint:
      '<warningIcon /> Zapnúť túto možnosť je zvyčajne <bold>zlý nápad</bold>. Vypína inteligentný algoritmus učenia. Ľudia, ktorí ho vypnú, napokon strácajú chuť, keď vidia svoj pokrok.',
    srsLink:
      'Prečítajte si, ako Vocably používa inteligentný algoritmus učenia, aby vám pomohol naučiť sa viac slov za kratší čas.',
  },
  studyFlow: {
    mf: 'Vyberte správny preklad (otázka s výberom odpovede)',
    sf: 'Spomeňte si na správny preklad',
    mb: 'Vyberte správne slovo alebo frázu (otázka s výberom odpovede)',
    ab: 'Poskladajte správne slovo alebo frázu z písmen',
    sb: 'Spomeňte si na správne slovo alebo frázu',
    default: 'Nový krok',
    preview: 'Ukážka',
    premiumOnly: 'Dostupné pre používateľov Premium',
    upgradeToPremium: 'Prejsť na Premium',
    previewedTitle: 'Ukážka dokončená',
    previewedText: 'Takto tento krok funguje počas učenia.',
    previewedPremiumText:
      'Prejdite na Premium a pridajte si tento krok do učenia.',
    previewTryAgain: 'Skúsiť znova',
    previewClose: 'Zavrieť',
    heading: 'Kroky učenia pre každú kartičku',
    rearrangeHintBefore: 'Pomocou ',
    rearrangeHintAfter: ' zmeníte poradie krokov.',
  },
  cardsLimit: {
    openVocablySettings: 'Otvorte Vocably → Nastavenia a prejdite na Premium.',
    upgradeToPremium: 'Prejsť na Premium',
    collectionHas_one:
      'Vaša zbierka má <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičku denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHas_few:
      'Vaša zbierka má <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičky denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHas_many:
      'Vaša zbierka má <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičky denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHas_other:
      'Vaša zbierka má <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičiek denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHasMoreThan_one:
      'Vaša zbierka má viac ako <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičku denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHasMoreThan_few:
      'Vaša zbierka má viac ako <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičky denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHasMoreThan_many:
      'Vaša zbierka má viac ako <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičky denne.</bold> Používatelia Premium tento limit nemajú.',
    collectionHasMoreThan_other:
      'Vaša zbierka má viac ako <bold>{{maxCards}}</bold> kartičiek. Teraz môžete uložiť <bold>{{count}} kartičiek denne.</bold> Používatelia Premium tento limit nemajú.',
  },
  chat: {
    thinking: 'Premýšľam...',
    errorOccurred: 'Vyskytla sa chyba. Skúste to znova.',
    explain: 'Vysvetliť',
    examples: 'Príklady',
    remember: 'Zapamätať',
    explainMessage: 'Vysvetli',
    examplesMessage: 'Uveď niekoľko ukážkových viet',
    rememberMessage: 'Pomôž mi zapamätať si túto kartičku',
    inputDisabled: 'Toto pole je teraz vypnuté.',
    inputPlaceholder: 'Sem napíšte svoju správu...',
    initialMessage:
      'Opýtajte sa na čokoľvek o <bold>{{source}}</bold> alebo použite jednu z pripravených možností:',
    initialMessageWithPartOfSpeech:
      'Opýtajte sa na čokoľvek o <bold>{{source}}</bold> ({{partOfSpeech}}) alebo použite jednu z pripravených možností:',
  },
  dashboard: {
    loadingCards: 'Načítavam kartičky...',
    study: 'Učiť sa',
    studySelectedTags: 'Učiť sa vybrané štítky',
    tagsLabel: 'Štítky:',
    cardsWithNoTags: 'Kartičky bez štítkov',
    deleteCardFailedTitle: 'Chyba: Kartičku sa nepodarilo odstrániť',
    deleteCardFailedMessage:
      'Ups! Pri odstraňovaní kartičky sa niečo pokazilo. Skúste to neskôr.',
    searchPlaceholder: 'Hľadať v zbierke...',
    section: {
      today: 'Naplánované na dnes',
      expired: 'Na dobehnutie',
      notStarted: 'Nové',
      tomorrow: 'Zajtra',
      future: 'Naplánované',
    },
    empty: {
      title: 'Vaša zbierka je pripravená na prvé slová',
      subtitle:
        'Každé slovo, ktoré sem uložíte, sa zmení na kartičku na každodenné precvičovanie. Vyberte, ako začať:',
      lookUpTitle: 'Vyhľadať slovo',
      lookUpDescription:
        'Nájdite akékoľvek slovo alebo frázu v slovníku s AI a uložte ich jedným ťuknutím.',
      generatorTitle: 'Vygenerovať kartičky pomocou AI',
      generatorDescription:
        'Vyberte tému a získajte hotový zoznam slov na učenie.',
      stepFind: 'Nájdite slovo',
      stepSave: 'Uložte ho ako kartičku',
      stepRemember: 'Zopakujte si ho skôr, ako ho zabudnete',
      noCardsForSearch:
        'Pre <bold>{{searchText}}</bold> sa nenašli žiadne kartičky.',
      noCardsForTag:
        'Nemáte žiadne kartičky so štítkom <bold>{{tagTitle}}</bold>.',
      noCardsForTags: 'Pre vybrané štítky sa nenašli žiadne kartičky.',
      curious: 'Zvedavosť je to, čo sa mi na vás páči.',
    },
    fewCards: {
      title_one: 'Zatiaľ len {{count}} kartička',
      title_few: 'Zatiaľ len {{count}} kartičky',
      title_many: 'Zatiaľ len {{count}} kartičky',
      title_other: 'Zatiaľ len {{count}} kartičiek',
      message:
        'S tak málo kartičkami nemá Vocably s čím pracovať a rozdiel takmer nepocítite. Rozložené opakovanie ukáže svoju silu, keď vaša zbierka stále rastie.',
      habit:
        'Urobte z toho zvyk: každé nové slovo, ktoré stretnete, putuje rovno do Vocably.',
      lookUpTitle: 'Nové slovo? Vyhľadajte ho',
      lookUpDescription:
        'Otvorte slovník zakaždým, keď objavíte slovo, a uložte ho jedným ťuknutím.',
      generatorTitle: 'Vygenerovať sadu kartičiek',
      generatorDescription:
        'Vyberte tému a pridajte naraz tucet užitočných slov.',
      iosTranslatorTitle: 'Nastavte si Vocably ako predvolený prekladač',
      iosTranslatorDescription:
        'Prekladajte akýkoľvek text označený na obrazovke a ukladajte ho ako kartičku.',
      safariTitle: 'Prekladajte priamo v Safari',
      safariDescription:
        'Zapnite rozšírenie Vocably a ukladajte slová pri čítaní akéhokoľvek webu.',
      androidTitle: 'Prekladajte v akejkoľvek aplikácii',
      androidDescription:
        'Označte slovo v prehliadači, otvorte ponuku a zvoľte „Preložiť pomocou Vocably“.',
    },
    mayBeStudiedIn_one: 'Dá sa učiť o {{count}} minútu.',
    mayBeStudiedIn_few: 'Dá sa učiť o {{count}} minúty.',
    mayBeStudiedIn_many: 'Dá sa učiť o {{count}} minúty.',
    mayBeStudiedIn_other: 'Dá sa učiť o {{count}} minút.',
    dueDate: {
      tomorrow: 'zajtra',
      inDays_one: 'o {{count}} deň',
      inDays_few: 'o {{count}} dni',
      inDays_many: 'o {{count}} dňa',
      inDays_other: 'o {{count}} dní',
    },
  },
  deck: {
    editDeckTitle: 'Upraviť: {{languageName}}',
    studyRemindersTitle: 'Pripomienky učenia: {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Chyba: Kartičku sa nepodarilo aktualizovať',
    updateFailedMessage:
      'Ups! Pri aktualizácii kartičky sa niečo pokazilo. Skúste to znova.',
    deletePrompt: {
      title: 'Odstrániť túto kartičku?',
      message: 'Túto operáciu nie je možné vrátiť späť.',
    },
    unableToDelete: 'Kartičku sa nepodarilo odstrániť. Skúste to znova.',
    deletingCard: 'Odstraňujem kartičku...',
    resetPrompt: {
      title: 'Obnoviť pokrok v učení?',
      message: 'Túto operáciu nie je možné vrátiť späť.',
      confirm: 'Obnoviť',
    },
    unableToReset: 'Pokrok v učení sa nepodarilo obnoviť. Skúste to znova.',
    addOrRemoveTags: 'Pridať alebo odobrať štítky kartičky (priečinky)',
    resetStudyProgress: 'Obnoviť pokrok v učení',
    rawCardData: 'Nespracované údaje kartičky',
    reviewSchedule: {
      nextReview: 'Ďalšie opakovanie',
      today: 'dnes',
      showIn: 'Zobraziť o',
      days: 'dní',
      prompt: {
        title: 'Zobraziť túto kartičku o {{count}} dní?',
        message:
          'Ďalšie opakovanie: {{date}}\nTúto operáciu nie je možné vrátiť späť.',
        confirm: 'Preplánovať',
      },
      unableToReschedule:
        'Kartičku sa nepodarilo preplánovať. Skúste to znova.',
    },
  },
  editDeck: {
    studySettings: 'Nastavenia učenia',
    exportDeck: 'Exportovať jazyk',
    studyReminders: 'Pripomienky učenia',
    studyRemindersUnregisteredHint:
      'Pripomienky učenia sú pre neregistrovaných používateľov dočasne vypnuté.',
    hideDefinitions: 'Skryť definície',
    hideDefinitionsHint:
      'Aplikácia sa pokúsi zobrazovať menej definícií v Mojich kartičkách a počas učenia.',
    deckContainsCards_one: 'Máte {{count}} kartičku.',
    deckContainsCards_few: 'Máte {{count}} kartičky.',
    deckContainsCards_many: 'Máte {{count}} kartičky.',
    deckContainsCards_other: 'Máte {{count}} kartičiek.',
    deleteDeck: 'Odstrániť tento jazyk',
    deleteDeckPrompt: {
      title: 'Odstrániť: {{languageName}}?',
      message: 'Túto operáciu nie je možné vrátiť späť.',
    },
    deleteDeckError: {
      title: 'Chyba: Problém s odstránením jazyka',
      message:
        'Ups! Pri odstraňovaní jazyka sa niečo pokazilo. Skúste to neskôr.',
    },
  },
  generateCards: {
    loadingPreset: 'Načítavam nastavenia prekladu...',
    errorUnable: 'Kartičky sa nepodarilo vygenerovať. Skúste to znova.',
    intro:
      'Zadajte tému a Vocably z nej za pár sekúnd vytvorí kartičky — od kuchynskej slovnej zásoby po slovesá, ktoré odmietajú dodržiavať pravidlá.',
    experimental:
      'Táto funkcia je nová. Ak by niečo mohlo fungovať lepšie, <feedback>napíšte mi</feedback>.',
    examplesToTry: 'Neviete, kde začať? Skúste jednu z týchto tém:',
    exampleIrregularVerbs: 'nepravidelné slovesá',
    exampleAnimals: 'zvieratá',
    examplePopularIdioms: 'obľúbené idiómy',
    placeholder: 'Čokoľvek...',
    generating: 'Generujem kartičky...',
    followingWillBeGenerated: 'Vygenerujú sa tieto kartičky:',
  },
  languageSelector: {
    addNewLanguage: 'Pridať nový jazyk',
    popularLanguages: 'Obľúbené jazyky',
    selected: 'Vybrané',
    availableLanguages: 'Dostupné jazyky',
    select: 'Vybrať',
    studyLanguage: 'Jazyk na učenie',
    yourLanguages: 'Vaše jazyky',
    deviceLanguage: 'Jazyk zariadenia',
    preferredLanguages: 'Preferované jazyky',
    motherTongue: 'Materinský jazyk',
    preferred: 'Obľúbené jazyky',
    search: 'Hľadať...',
  },
  lookUp: {
    loadingPreset: 'Načítavam nastavenia prekladu...',
    lookUpFailedTitle: 'Chyba: Vyhľadávanie zlyhalo',
    lookUpFailedMessage:
      'Ups! Pri vyhľadávaní sa niečo pokazilo. Skúste to neskôr.',
    searchPlaceholder: 'Akékoľvek slovo v akomkoľvek jazyku',
    lookingForCollections: 'Hľadáte sady kartičiek?',
    tryAiGenerator: 'Vyskúšajte AI generátor kartičiek',
    questionsOrSuggestions: 'Otázky alebo návrhy?',
    connectOnTelegram: 'Napíšte na Telegrame',
    joinDiscord: 'Pridajte sa na Discorde',
    sendMessage: 'Poslať správu',
    conductingAnalysis: 'Vykonávam ďalšiu analýzu...',
    explanationTitle: 'Vysvetlenie',
    selectLanguageLearning: 'Vyberte jazyk, ktorý sa učíte.',
    selectMotherTongue: 'Vyberte svoj materinský jazyk',
    searchHintForExample: 'Napríklad:',
    searchHintOr: 'alebo',
    historyTitle: 'Nedávne vyhľadávania',
    removeHistoryItem: 'Odstrániť z histórie',
  },
  notifications: {
    checking: 'Kontrolujem...',
    loadingPreset: 'Načítavam nastavenia...',
    loadFailed: {
      sorry: 'Veľmi sa ospravedlňujem.',
      cannotLoad: 'Systém nemôže načítať stav pripomienok učenia.',
      informed: 'Už o tom viem.',
      tryAgain: 'Skúste to neskôr.',
    },
    enabledFor: 'Zapnuté pre {{languageString}}',
    remindersDescription:
      'Pripomienky učenia prichádzajú raz denne, aby vám pripomenuli opakovať vaše {{languageName}} kartičky.',
    failedTitle: 'Pripomienky učenia sa nepodarilo nastaviť',
    failedAndroidMessage:
      'Upozornenia sa nedajú nastaviť automaticky. Zapnite ich v nastaveniach Informácie o aplikácii.',
    failedIosMessage:
      'Upozornenia sa nedajú nastaviť automaticky. Zapnite ich v Nastaveniach → Vocably.',
    deniedAndroidMessage:
      'Upozornenia sa nedajú nastaviť automaticky. Zapnite ich v nastaveniach Informácie o aplikácii.',
    deniedIosMessage:
      'Upozornenia sa nedajú nastaviť automaticky. Zapnite ich v Nastaveniach → Vocably.',
    openSettings: 'Otvoriť Nastavenia',
    enableReminders: 'Zapnúť pripomienky',
    receiveAt: 'Čas',
  },
  cardsNotifications: {
    allow: 'Povoliť upozornenia s kartičkami',
    description:
      'Každé upozornenie ukazuje náhodnú kartičku. V upozorneniach sa objavujú vaše {{languageName}} kartičky. Nové kartičky sa zobrazia v deň pridania alebo nasledujúci deň.',
    range: 'Od {{from}} do {{to}}',
    every1h: 'Každú hodinu',
    every2h: 'Každé 2 hodiny',
    every3h: 'Každé 3 hodiny',
    every4h: 'Každé 4 hodiny',
    lastNoticeTitle: 'Kartičky sa minuli',
    lastNoticeBody:
      'Otvorte Vocably, aby upozornenia s kartičkami chodili ďalej.',
    failedTitle: 'Upozornenia s kartičkami sa nepodarilo nastaviť',
    channelName: 'Kartičky',
  },
  study: {
    loading: 'Načítavam...',
    finish: 'Dokončiť',
    takeOneMoreRound: 'Ešte jedno kolo',
    cardUpdateFailedTitle: 'Chyba: Kartičku sa nepodarilo aktualizovať',
    cardUpdateNetworkError:
      'Vaša odpoveď nebola uložená pre stratu pripojenia. Učenie sa zastaví a bude pokračovať od neuloženej odpovede.',
    cardUpdateTechnicalError:
      'Ups! Pre technický problém nie je možné v učení pokračovať. Skúste to neskôr.',
    exitStudySession: 'Ukončiť učenie',
    tapDot: {
      touch: 'Ťuknite',
    },
    swipeGrade: {
      notYet: 'Ešte nie',
      almost: 'Skoro',
      gotIt: 'Mám to!',
    },
    arrangeByLetters: {
      clearAll: 'Vymazať všetko',
      showMeTheAnswer: 'Ukázať odpoveď',
    },
    cardBack: {
      emptyCardMessage:
        'Táto kartička nemá žiadne preklady ani definície. Upravte ju.',
    },
    multiChoice: {
      showCorrectAnswer: 'Ukázať správnu odpoveď',
    },
    reverseCardBack: {
      theAnswerIs: 'Odpoveď je',
    },
    reverseCardFront: {
      examples_one: 'Príklad',
      examples_few: 'Príklady',
      examples_many: 'Príklady',
      examples_other: 'Príklady',
    },
    motivationalQuotes: {
      '0': 'Vytrvalosť nie je jeden dlhý pretek, ale mnoho krátkych pretekov jeden za druhým.',
      '1': 'Rieka prereže skalu nie vďaka svojej sile, ale vďaka svojej vytrvalosti.',
      '2': 'Vytrvalosť zaručuje, že výsledky sú nevyhnutné.',
      '3': 'Trpezlivosť a vytrvalosť sú kľúčom k veľkosti.',
      '4': 'Každý krok vpred, aj ten najmenší, je pokrok.',
      '5': 'Vytrvalosť mení sny na skutočnosť; každé úsilie je semienkom úspechu.',
      '6': 'Zakaždým, keď idete vpred, prepisujete svoj príbeh tak, aby v ňom bol úspech.',
      '7': 'Verte si — vaša vytrvalosť je vaša superschopnosť.',
      '8': 'Úspech sa stavia z tehál vytrvalosti, kladených jedna po druhej.',
      '9': 'Svet sa hýbe pre tých, ktorí nikdy neprestanú napredovať.',
      '10': 'Energia, ktorú vložíte dnes, poháňa zajtrajší úspech.',
      '11': 'Vytrvalosť mení nemožné na nevyhnutné.',
      '12': 'Každé slovo, ktoré sa naučíte, vás približuje k pochopeniu novej kultúry.',
      '13': 'Učenie jazyka je maratón, nie šprint. Darí sa vám skvele!',
      '14': 'Vytrvalosť je tajnou prísadou plynulosti. Len tak ďalej!',
      '15': 'Prax je kľúčom k úspechu v učení jazykov. Ste na správnej ceste!',
      '16': 'Druhý jazyk nie je len zručnosť, ale dar, ktorý stále obdarúva.',
      '17': 'Zakaždým, keď sa učíte, preprogramovávate svoj mozog na úspech.',
      '18': 'Kto sa učí jazyk, je prezlečený objaviteľ sveta.',
      '19': 'Každá chyba pri učení je dôkazom, že rastiete.',
      '20': 'Jazyky sú kľúčmi k svetu; každé zvládnuté slovo otvára nové dvere.',
      '21': 'Plynulosť nie je o rýchlosti; ide o to, precvičovať každý deň.',
      '22': 'Nový jazyk vás nenaučí len slová; naučí vás nové spôsoby myslenia.',
      '23': 'Malé, pravidelné úsilie vedie pri učení jazyka k veľkým výsledkom, ktoré menia život.',
      '24': 'Čas strávený učením jazyka nikdy nebudete ľutovať — je to investícia do seba.',
      '25': 'Každý jazyk, ktorý sa naučíte, pridáva vašej identite nový rozmer.',
      '26': 'Aj keď je to dnes ťažké, zajtra vám vaše úsilie vyčarí úsmev.',
      '27': 'Cesta k plynulosti je príbeh, ktorý stojí za rozprávanie — píšte ho ďalej.',
    },
  },
  exportDeck: {
    title: 'Export: {{languageName}}',
    loadingCards: 'Načítavam kartičky...',
    advancedExportInfo:
      'Pokročilejší export je dostupný vo webovom prehliadači iba pre registrovaných používateľov.',
    loginWithAccount: 'Prihláste sa do svojho účtu',
    deprecatedCardsExcluded:
      'Niektoré kartičky boli vynechané, pretože boli vytvorené pomocou zastaraného poskytovateľa slovníka.',
    copyToClipboard: 'Kopírovať do schránky',
    copiedToClipboard: 'Skopírované do schránky.',
  },
  loginModal: {
    syncAcrossDevices: 'Synchronizácia medzi zariadeniami',
    useBrowserExtensions: 'Rozšírenia pre prehliadače',
    importExportCsv: 'Import a export údajov CSV',
  },
  loginForm: {
    screenTitle: 'Prihlásenie alebo registrácia',
    bySigningInYouAgreeToOur: 'Prihlásením súhlasíte s',
    termsAndConditions: 'Obchodnými podmienkami',
    and: 'a',
    privacyPolicy: 'Zásadami ochrany osobných údajov',
    or: 'alebo',
    email: 'E-mail',
    password: 'Heslo',
    showPassword: 'Zobraziť',
    hidePassword: 'Skryť',
    continueWithGoogle: 'Pokračovať cez Google',
    continueWithApple: 'Pokračovať cez Apple',
    submit: 'Prihlásiť sa',
    forgotPassword: 'Nepamätáte si heslo?',
    noAccount: 'Nemáte účet?',
    createAccount: 'Vytvoriť účet',
    emailConfirmed: 'Váš e-mail je potvrdený. Prihláste sa.',
  },
  signUp: {
    screenTitle: 'Vytvoriť účet',
    submit: 'Vytvoriť účet',
    haveAccount: 'Už máte účet?',
    signIn: 'Prihlásiť sa',
    byCreatingAccountYouAgreeToOur: 'Vytvorením účtu súhlasíte s',
  },
  verifyEmail: {
    screenTitle: 'Potvrďte svoj e-mail',
    intro:
      'Na adresu {{email}} bol odoslaný potvrdzovací kód. Zadajte ho nižšie a pokračujte.',
    code: 'Potvrdzovací kód',
    submit: 'Potvrdiť',
    resend: 'Poslať nový kód',
    resendIn: 'Poslať nový kód o {{seconds}} s',
    resent: 'Nový kód je na ceste.',
    changeEmail: 'Použiť iný e-mail',
  },
  forgotPassword: {
    screenTitle: 'Obnovenie hesla',
    intro:
      'Zadajte e-mail, ktorý používate pre Vocably, a pošlem vám kód na nastavenie nového hesla.',
    submit: 'Poslať kód',
    backToSignIn: 'Späť na prihlásenie',
  },
  resetPassword: {
    screenTitle: 'Nastavte nové heslo',
    intro: 'Ak existuje účet pre {{email}}, kód na obnovenie je na ceste.',
    code: 'Kód na obnovenie',
    newPassword: 'Nové heslo',
    submit: 'Uložiť a prihlásiť sa',
  },
  passwordRules: {
    minLength: 'Aspoň 8 znakov',
    lowercase: 'Malé písmeno',
    uppercase: 'Veľké písmeno',
    digit: 'Číslica',
    symbol: 'Symbol, napríklad ! alebo ?',
  },
  authErrors: {
    invalidCredentials: 'E-mail alebo heslo nie je správne.',
    userNotConfirmed: 'Najprv potvrďte svoj e-mail.',
    usernameExists: 'Účet s týmto e-mailom už existuje.',
    emailTakenGoogle:
      'Tento e-mail už používa účet, ktorý sa prihlasuje cez Google. Pokračujte cez Google.',
    emailTakenApple:
      'Tento e-mail už používa účet, ktorý sa prihlasuje cez Apple. Pokračujte cez Apple.',
    emailTakenGoogleOrApple:
      'Tento e-mail už používa účet, ktorý sa prihlasuje cez Google alebo Apple. Pokračujte jedným z nich.',
    emailTakenPassword:
      'Tento e-mail už používa účet s heslom. Prihláste sa e-mailom a heslom.',
    invalidEmail: 'Zadajte platnú e-mailovú adresu.',
    codeMismatch:
      'Tento kód nie je správny. Skontrolujte ho a skúste to znova.',
    codeExpired: 'Platnosť kódu vypršala. Vyžiadajte si nový.',
    tooManyAttempts:
      'Príliš veľa pokusov. Počkajte pár minút a skúste to znova.',
    invalidPassword: 'Toto heslo nespĺňa požiadavky.',
    network: 'Nedá sa pripojiť. Skontrolujte pripojenie na internet.',
    cancelled: 'Prihlásenie bolo zrušené.',
    unknown: 'Niečo sa pokazilo. Skúste to znova.',
  },
  languageScreen: {
    motherTongueQuestion: 'Aký je váš materinský jazyk?',
    motherTongueHint: 'Vyberte jazyk, ktorým hovoríte plynulo.',
  },
  welcome: {
    formIntro: 'Na začiatok odpovedzte na pár otázok.',
    questionStudyLanguage: 'Aký jazyk sa učíte?',
    multipleLanguagesHint:
      'Môžete sa učiť viac jazykov. Na začiatok vyberte len jeden.',
    setup: 'Nastavenie',
    previous: 'Späť',
    next: 'Ďalej',
    skip: 'Preskočiť',
    goToApp: 'Prejsť do aplikácie',
    slideCard: {
      looksUpWords: 'Vocably vyhľadáva slová a vytvára kartičky, ako je táto:',
      translatesWords:
        'Vocably prekladá slová a vytvára kartičky, ako je táto:',
      fallbackNote: 'Poznámka od autora Vocably',
      fallbackBody:
        'Tieto ukážkové kartičky sú nepresné a mätúce. Ospravedlňujem sa za to. Pracujem na presných ukážkach pre používateľov, ktorí sa učia jazyk {{sourceLang}} a hovoria jazykom {{targetLang}}.',
      saveFlashcardsBefore: 'Môžete si ukladať',
      saveFlashcardsAfter:
        'svoje kartičky a učiť sa ich pomocou systému rozloženého opakovania.',
    },
    slideLookUp: {
      intro:
        'Vidíte alebo počujete nové slovo či frázu <bold>{{sourceLanguage}}</bold>? Vyhľadajte ich a uložte ako kartičku!',
    },
    slideReverseTranslate: {
      intro:
        'Chcete niečo povedať <bold>{{sourceLanguage}}</bold>, ale nepoznáte to slovo? Vyhľadajte ho <bold>{{targetLanguage}}</bold>.',
    },
    slideSelectToTranslate: {
      into_Safari:
        'Vidíte nové slovo v Safari na mobile? Vyhľadajte ho pomocou <bold>rozšírenia Vocably</bold>.',
      into_Android:
        'Vidíte nové slovo na obrazovke svojho zariadenia s Androidom?',
      androidStep1: 'Označte slovo',
      androidStep2: 'Ťuknite na',
      androidStep3: 'Ťuknite na „Preložiť pomocou Vocably“',
    },
    slideDesktopBrowser: {
      intro: 'Používate počítač? Nainštalujte si rozšírenie Vocably pre',
      or: 'alebo',
      browserExtensionSuffix: 'a prehliadajte weby',
    },
  },
  languages: {
    loading: 'Načítavam jazyky...',
  },
  auth: {
    authenticating: 'Overujem...',
    sessionExpired: 'Platnosť vášho prihlásenia vypršala.',
    signInAgain: 'Prihlásiť sa znova',
    anonymousUserError: {
      title: 'Anonymného používateľa nie je možné vytvoriť',
      message:
        'Pri vytváraní anonymného používateľa sa vyskytla kritická chyba.',
    },
  },
  tagMenu: {
    intro:
      'Štítky sú ako skupiny alebo priečinky, len lepšie. Začnite stlačením „Pridať nový štítok“.',
    addNewTag: 'Pridať nový štítok',
    editTag: 'Upraviť: {{title}}',
    swipeLeftToEdit: 'Potiahnite doľava a upravte štítok.',
    swipeRightToDelete:
      'Potiahnite doprava a odstráňte štítok. Vaše kartičky sa neodstránia.',
    removeTagError:
      'Pri odstraňovaní štítka sa vyskytla chyba. Skúste to znova.',
    updateTagError:
      'Pri aktualizácii štítka sa vyskytla chyba. Skúste to znova.',
    add: 'Pridať',
    newTagName: 'Názov nového štítka',
  },
  cardForm: {
    wordOrPhrase: 'Slovo alebo fráza',
    translation: 'Preklad',
    partOfSpeech: 'Slovný druh',
    transcriptionIpa: 'Prepis (IPA)',
    definition: 'Definícia',
    example: 'Príklad',
    relatedWords: 'Súvisiace slová',
    partsOfSpeech: {
      noun: 'podstatné meno',
      verb: 'sloveso',
      adjective: 'prídavné meno',
      adverb: 'príslovka',
      phrase: 'fráza',
    },
  },
  discoverySurvey: {
    screenTitle: 'Posledná otázka',
    question: 'Ako ste sa o Vocably dozvedeli?',
    hint: 'Jedno ťuknutie a je hotovo. Pomôže to Vocably osloviť viac ľudí, ako ste vy.',
    whatIsIt: 'Čo to je?',
    typePlaceholder: 'Píšte sem',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Od priateľa',
      other: 'Iné',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Používajte Vocably ako prekladač iOS a prekladajte vybraný text v akejkoľvek aplikácii.',
      aiCardGenerator: 'AI generátor kartičiek',
      tipsHeader: 'Tipy',
      editCards: 'Úprava kartičiek',
      groupCards: 'Zoskupenie kartičiek (do priečinkov)',
      importExportCsv: 'Import a export CSV',
      allCardsList: 'Všetky kartičky v jednom zozname',
      androidTranslate:
        'Ako preložiť akýkoľvek označený text v akejkoľvek aplikácii v mobile.',
      iosTranslate:
        'Preložte akékoľvek slovo na akomkoľvek webe pomocou rozšírenia Vocably pre Safari v iOS.',
      desktopExtension:
        'Používate na počítači Chrome alebo Safari? Vyskúšajte rozšírenie Vocably.',
      grammarChecker: 'Kontrola gramatiky',
      provideFeedback: 'Poslať spätnú väzbu',
      feedbackBody:
        'Chýba vám nejaká dôležitá funkcia alebo sa so mnou chcete podeliť o svoj názor na Vocably? Vaša správa ma poteší.',
      supportBody:
        'Chcete pomôcť Vocably rásť? Ktorýkoľvek z týchto krokov by pre tento projekt znamenal neuveriteľne veľa.',
      rate: 'Ohodnoťte aplikáciu v {{storeName}}',
      shareOnFacebook: 'Zdieľajte aplikáciu s priateľmi na Facebooku',
      shareOnTwitter: 'Zdieľajte aplikáciu na Twitteri/X',
    },
    howToEditCards: {
      title: 'Úprava kartičiek',
      intro: 'Kartičky môžete upravovať troma spôsobmi:',
      myCardsItem:
        '<bold>Obrazovka Moje kartičky</bold>: Potiahnite kartičku doľava a zobrazí sa ponuka úprav.',
      studySessionItem:
        '<bold>Počas učenia</bold>: Ťuknite na tlačidlo „Upraviť“ (<editIcon/>).',
      browserItem:
        '<bold>V prehliadači</bold>: Pridávajte a upravujte kartičky na webe <link>vocably.pro</link>. Potrebujete na to účet.',
    },
    howToGroupCards: {
      title: 'Zoskupenie kartičiek',
    },
    howToImportAndExport: {
      title: 'Import a export CSV',
      importCards: 'Importovať kartičky',
      importNote:
        '<alertIcon/> Import je dostupný iba pre registrovaných používateľov. Budete presmerovaní na web.',
      exportCards: 'Exportovať kartičky: {{languageName}}',
    },
    iosTranslator: {
      title: 'Prekladač iOS',
      intro:
        'Nastavte Vocably ako aplikáciu na preklad v iOS a vyhľadávajte slová v prehliadači, Knihách, Maili a ďalších aplikáciách.',
      howItWorks: 'Ako to funguje',
      step1:
        'Vyberte slovo alebo frázu v akejkoľvek aplikácii a klepnite na <bold>{{translate}}</bold>.',
      step2:
        'Vocably sa otvorí nad aplikáciou s prekladom. Slovo si uložte ako kartičku bez toho, aby ste aplikáciu opustili.',
      setUp: 'Nastavenie',
      step3:
        'V Nastaveniach iOS otvorte <bold>{{path}}</bold> a vyberte <bold>Vocably</bold>.',
      openSettings: 'Otvoriť Nastavenia',
      copy: 'Kopírovať',
      lookUp: 'Vyhľadať',
      translate: 'Preložiť',
      apps: 'Aplikácie',
      defaultApps: 'Predvolené aplikácie',
      translation: 'Preklad',
    },
    howToViewStudyStatistics: {
      title: 'Všetky kartičky v jednom zozname',
      intro:
        'Ak chcete vidieť všetky kartičky v jednom zozname, od najnovších po najstaršie, prejdite na kartu <myCards>Moje kartičky</myCards> a ťuknite na tlačidlo štatistík (<statisticsIcon/>).',
      backToPlan: 'K plánu učenia sa vrátite ďalším ťuknutím na tlačidlo.',
      randomSelection:
        'Keď sa kartičky na učenie vyberajú náhodne, tlačidlo štatistík sa nezobrazuje a kartičky sú vždy v jednom zozname. Zmeniť to môžete v <studySettings>Nastaveniach učenia</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Otvorte Vocably a prihláste sa.',
      openVocably: 'Otvoriť Vocably',
    },
    receivingText: 'Prijímam text...',
  },
  paymentSuccess: {
    title: 'Vitajte v Premium',
    thankYou:
      'Ďakujem, že dávate Vocably šancu. Vaša podpora pre mňa znamená veľa.',
    rateButton: 'Ohodnoťte Vocably v {{storeName}}',
    feedbackBefore:
      'Ak vám niečo chýba alebo sa vám niečo nepáči, môžete mi vždy dať vedieť na Discorde, Telegrame alebo',
    feedbackLink: 'priamo v aplikácii',
    feedbackAfter: '. Každú spätnú väzbu beriem vážne.',
    continue: 'Učiť sa ďalej',
  },
  requestFeedback: {
    question:
      'Vocably je projekt jedného človeka a každé hodnotenie mi pomáha ďalej ho rozvíjať.',
    rateButton: 'Ohodnoťte Vocably v {{storeName}}',
    feedbackPrompt: 'Máte nápad alebo vám niečo chýba? Čítam každú správu.',
    feedbackButton: 'Podeliť sa o názor',
    later: 'Neskôr',
    neverAgain: 'Už sa nepýtať',
  },
  cardDefinition: {
    relatedWords: 'Súvisiace:',
    present: 'Prítomný čas',
    past: 'Minulý čas',
    plural: 'Množné číslo',
  },
  streak: {
    consecutiveDays_one: 'deň za sebou.',
    consecutiveDays_few: 'dni za sebou.',
    consecutiveDays_many: 'dňa za sebou.',
    consecutiveDays_other: 'dní za sebou.',
    days: {
      '0': 'Ne',
      '1': 'Po',
      '2': 'Ut',
      '3': 'St',
      '4': 'Št',
      '5': 'Pi',
      '6': 'So',
    },
  },
  frequencyHint: {
    score: 'Skóre {{score}}/{{max}}',
    description_1:
      'S týmto slovom sa stretnete len zriedka. Jeho znalosť dodá vašej reči osobitné čaro a pomôže jej vyniknúť.',
    description_2:
      'S týmto slovom sa stretnete z času na čas. Oplatí sa ho naučiť.',
    description_3:
      'Toto slovo čítate a počujete neustále. Naučiť sa ho sa oplatí hneď.',
    premiumBadge: 'Premium',
    premium:
      'Frekvencia slov je funkcia Premium. Bezplatní používatelia ju môžu ochutnať, používatelia Premium ju vidia pri každom vyhľadanom slove.',
    unavailable: 'Skóre frekvencie je obmedzené',
    unavailablePremium:
      'Frekvencia slov je funkcia Premium a bezplatným používateľom nie je vždy dostupná. Prejdite na Premium a uvidíte frekvenciu každého vyhľadaného slova kedykoľvek a bez obmedzení.',
    accessibilityHint: 'Ukazuje, čo frekvencia znamená',
  },
  cardVote: {
    title: 'Ohodnoťte túto kartičku a pomôžte zlepšiť Vocably',
    description:
      'Je táto kartička kvalitná? Ohodnoťte ju palcom hore alebo dole. Každý hlas pomáha zlepšovať kartičky Vocably.',
    voteUp: 'Dobrá kartička',
    voteDown: 'Zlá kartička',
    accessibilityLabel: 'Ohodnotiť kartičku',
  },
  translateExtension: {
    nothingSelected: 'Vyberte slovo alebo frázu, ktorú chcete vyhľadať.',
    replaceWithTranslation: 'Nahradiť prekladom',
  },
  language: languageTranslations.sk,
};

export default translations;
