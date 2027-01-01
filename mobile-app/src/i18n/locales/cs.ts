import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Obnovit',
    cancel: 'Zrušit',
    delete: 'Smazat',
    save: 'Uložit',
    done: 'Hotovo',
    close: 'Zavřít',
    back: 'Zpět',
    ok: 'OK',
    yes: 'Ano',
    no: 'Ne',
    error: 'Chyba',
    goBack: 'Zpět',
    operationFailed: 'Operaci se nepodařilo provést.',
    signIn: 'Přihlásit se',
    presentTenses: '(přítomný čas: {{value}})',
    pastTenses: '(minulý čas: {{value}})',
    plural: '(množné číslo: {{value}})',
    frequency_1: 'Vzácné slovo',
    frequency_2: 'Poměrně běžné slovo',
    frequency_3: 'Běžné slovo',
    examples: 'Příklady',
    lookUpWithVocably: 'Vyhledat ve Vocably',
  },
  appLanguagePicker: {
    title: 'Jazyk aplikace',
  },
  nav: {
    myCards: 'Moje kartičky',
    lookUp: 'Slovník',
    tools: 'Nástroje',
    settings: 'Nastavení',
    studySettings: 'Nastavení učení',
    editCard: 'Upravit kartičku',
    chatWithCard: 'Chat o kartičce',
    cardGenerator: 'Generátor kartiček',
    feedback: 'Zpětná vazba',
    createAccount: 'Vytvořit účet',
    previewStudyStep: 'Náhled kroku učení',
    exportDeck: 'Export kartiček',
  },
  settings: {
    notRegistered: 'Zatím nejste zaregistrováni.',
    streak: {
      current: 'Aktuální série',
      longest: 'Nejdelší série',
      studiedToday: 'Dnešní učení je splněno',
      notStudiedToday: 'Dnes zatím bez učení',
      studiedTodayHint: 'Vraťte se zítra a prodlužte svou sérii.',
      keepStreakHint: 'Učte se dnes, aby se vaše série nepřerušila.',
      startStreakHint: 'Učte se dnes a začněte novou sérii.',
      days_one: '{{count}} den',
      days_few: '{{count}} dny',
      days_many: '{{count}} dne',
      days_other: '{{count}} dní',
    },
    createAccount: 'Vytvořit účet',
    appLanguage: 'Jazyk aplikace: {{label}}',
    studySettings: 'Nastavení učení',
    studyReminders: {
      title: 'Připomínky učení',
      body: 'Připomínky učení chodí jednou denně, aby vám připomněly opakovat vaše <bold>{{languageName}}</bold> kartičky.',
      perLanguageHint:
        'Každý jazyk má vlastní nastavení připomínek, které najdete na obrazovce „Upravit jazyk“.',
      unregisteredHint:
        'Připomínky učení nejsou dostupné pro neregistrované uživatele.',
    },
    feedback: {
      title: 'Poslat zpětnou vazbu',
      body: 'Chybí vám nějaká důležitá funkce, nebo se se mnou chcete podělit o svůj názor na Vocably? Vaše zpráva mě potěší.',
    },
    signOut: 'Odhlásit se',
    deleteAccount: {
      menuItem: 'Smazat můj účet',
      title: 'Smazat váš účet?',
      message: 'Tuto operaci nelze vrátit zpět.',
    },
    deleteData: {
      menuItem: 'Smazat moje data',
      title: 'Smazat vaše data?',
      message: 'Tuto operaci nelze vrátit zpět.',
    },
    version: 'Verze: {{version}}',
  },
  feedback: {
    thanksTitle: 'Děkuji za vaši zpětnou vazbu.',
    thanksFollowUp: 'Brzy vám odpovím e-mailem.',
    sendFailed:
      'Něco se pokazilo. Vaše zpětná vazba nebyla odeslána. Zkuste to prosím znovu nebo mi napište na d@vocably.pro.',
    noEmailTitle: 'Chybí e-mail',
    noEmailMessage:
      'Uveďte prosím e-mailovou adresu přímo ve zprávě, aby se k vám mohla dostat odpověď.',
    send: 'Odeslat',
    intro: 'Máte otázky nebo návrhy na nové funkce? Napište kdykoli.',
    personalReply:
      'Vaši zprávu si osobně přečtu a během několika dní vám odpovím e-mailem.',
    willReplyTo: 'Odpovím vám na e-mailovou adresu <bold>{{email}}</bold>.',
    privateRelayNote:
      'Zdá se, že při registraci byl použit soukromý e-mail Apple, ale nemějte obavy — mělo by to fungovat bez problémů.',
    provideEmail:
      'Uveďte prosím svou e-mailovou adresu, abyste dostali osobní odpověď na svou zpětnou vazbu.',
    messagePlaceholder: 'Sem napište svou zprávu',
  },
  error: {
    clearData: {
      title: 'Vymazat data aplikace?',
      message:
        'Vymazáním dat aplikace trvale smažete veškerý pokrok neregistrovaných uživatelů. Pokračovat?',
    },
    tryAgain: 'Zkusit znovu',
    tryHarder: 'Snažte se víc!',
    clearAndSignOut: 'Vymazat data aplikace a odhlásit se',
  },
  howToGroupCards: {
    intro: 'Kartičky lze seskupovat pomocí štítků.',
    swipeLeft:
      'Přejeďte libovolnou existující kartičkou doleva a stiskněte tlačítko <tagPlusIcon />.',
    tapOnNew:
      'Nebo stiskněte tlačítko <tagPlusIcon /> na nově přidané kartičce.',
    studyByTag:
      'Jakmile vytvoříte alespoň jeden štítek, stiskněte ikonu <tagIcon /> na tlačítku Učit se a učte se vybraný štítek nebo skupinu vybraných štítků.',
  },
  subscription: {
    loadingCustomerStatus: 'Načítám stav zákazníka',
    goPremium: 'Přejít na Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Další platba: {{date}}',
    validUntil: 'Platné do: {{date}}',
    manageSubscription: 'Spravovat předplatné',
    refreshHint: 'Než se změny projeví v aplikaci, může to pár minut trvat.',
    refresh: 'Obnovit',
  },
  paidAccount: {
    youArePremium: 'Máte účet Premium',
    why: 'Proč?',
    iDontKnow: 'Nevím.',
    possibleReasons: 'Možné důvody:',
    reasonEarlyUser: 'Patříte mezi první aktivní uživatele Vocably',
    reasonILikeYou: 'Líbíte se mi',
    enjoyPremium: 'Každopádně si Premium užijte.',
    wantToHelp:
      'Chcete této aplikaci pomoct? <rate>Ohodnoťte ji v {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Ladicí menu',
    languageTransformations: 'Transformace jazyků',
    studyStreak: 'Série učení',
    studyStreakTransformations: 'Transformace série učení',
    clearStorage: 'Vymazat uložená data',
  },
  studySettings: {
    maxCardsPerSession: 'Maximální počet kartiček na jedno učení',
    maxNewPerDay: 'Maximální počet nových kartiček za den',
    pronounceExample: 'Vyslovit ukázkovou větu',
    pronounceExampleHint:
      'Díky této možnosti aplikace během učení ve vhodnou chvíli přehraje náhodnou ukázkovou větu. Musí být zapnutá možnost <icon /> — najdete ji v pravém horním rohu obrazovky učení.',
    randomize: 'Vybírat kartičky k učení náhodně',
    randomizeHint:
      '<warningIcon /> Zapnout tuto možnost je obvykle <bold>špatný nápad</bold>. Vypíná chytrý algoritmus učení. Lidé, kteří ho vypnou, nakonec ztrácejí chuť, když vidí svůj pokrok.',
    srsLink:
      'Přečtěte si, jak Vocably používá chytrý algoritmus učení, aby vám pomohl naučit se více slov za kratší dobu.',
  },
  studyFlow: {
    mf: 'Vyberte správný překlad (otázka s výběrem odpovědi)',
    sf: 'Vybavte si správný překlad',
    mb: 'Vyberte správné slovo nebo frázi (otázka s výběrem odpovědi)',
    ab: 'Poskládejte správné slovo nebo frázi z písmen',
    sb: 'Vybavte si správné slovo nebo frázi',
    default: 'Nový krok',
    preview: 'Náhled',
    premiumOnly: 'Dostupné pro uživatele Premium',
    upgradeToPremium: 'Přejít na Premium',
    previewedTitle: 'Náhled dokončen',
    previewedText: 'Takto tento krok funguje během učení.',
    previewedPremiumText:
      'Přejděte na Premium a přidejte si tento krok do učení.',
    previewTryAgain: 'Zkusit znovu',
    previewClose: 'Zavřít',
    heading: 'Kroky učení pro každou kartičku',
    rearrangeHintBefore: 'Pomocí ',
    rearrangeHintAfter: ' změníte pořadí kroků.',
  },
  cardsLimit: {
    openVocablySettings: 'Otevřete Vocably → Nastavení a přejděte na Premium.',
    upgradeToPremium: 'Přejít na Premium',
    collectionHas_one:
      'Vaše sbírka má <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičku denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHas_few:
      'Vaše sbírka má <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičky denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHas_many:
      'Vaše sbírka má <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičky denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHas_other:
      'Vaše sbírka má <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartiček denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHasMoreThan_one:
      'Vaše sbírka má více než <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičku denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHasMoreThan_few:
      'Vaše sbírka má více než <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičky denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHasMoreThan_many:
      'Vaše sbírka má více než <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartičky denně.</bold> Uživatelé Premium tento limit nemají.',
    collectionHasMoreThan_other:
      'Vaše sbírka má více než <bold>{{maxCards}}</bold> kartiček. Nyní můžete uložit <bold>{{count}} kartiček denně.</bold> Uživatelé Premium tento limit nemají.',
  },
  chat: {
    thinking: 'Přemýšlím...',
    errorOccurred: 'Došlo k chybě. Zkuste to prosím znovu.',
    explain: 'Vysvětlit',
    examples: 'Příklady',
    remember: 'Zapamatovat',
    explainMessage: 'Vysvětli',
    examplesMessage: 'Uveď několik ukázkových vět',
    rememberMessage: 'Pomoz mi zapamatovat si tuto kartičku',
    inputDisabled: 'Toto pole je nyní vypnuté.',
    inputPlaceholder: 'Sem napište svou zprávu...',
    initialMessage:
      'Zeptejte se na cokoli o <bold>{{source}}</bold> nebo použijte jednu z připravených možností:',
    initialMessageWithPartOfSpeech:
      'Zeptejte se na cokoli o <bold>{{source}}</bold> ({{partOfSpeech}}) nebo použijte jednu z připravených možností:',
  },
  dashboard: {
    loadingCards: 'Načítám kartičky...',
    study: 'Učit se',
    studySelectedTags: 'Učit se vybrané štítky',
    tagsLabel: 'Štítky:',
    cardsWithNoTags: 'Kartičky bez štítků',
    deleteCardFailedTitle: 'Chyba: Kartičku se nepodařilo smazat',
    deleteCardFailedMessage:
      'Jejda! Při mazání kartičky se něco pokazilo. Zkuste to prosím později.',
    searchPlaceholder: 'Hledat ve sbírce...',
    section: {
      today: 'Naplánováno na dnes',
      expired: 'K dohnání',
      notStarted: 'Nové',
      tomorrow: 'Zítra',
      future: 'Naplánováno',
    },
    empty: {
      title: 'Vaše sbírka je připravena na první slova',
      subtitle:
        'Každé slovo, které sem uložíte, se změní v kartičku pro každodenní procvičování. Vyberte, jak začít:',
      lookUpTitle: 'Vyhledat slovo',
      lookUpDescription:
        'Najděte jakékoli slovo nebo frázi ve slovníku s AI a uložte je jedním klepnutím.',
      generatorTitle: 'Vygenerovat kartičky pomocí AI',
      generatorDescription:
        'Vyberte téma a získejte hotový seznam slov k učení.',
      stepFind: 'Najděte slovo',
      stepSave: 'Uložte ho jako kartičku',
      stepRemember: 'Zopakujte si ho dřív, než ho zapomenete',
      noCardsForSearch:
        'Pro <bold>{{searchText}}</bold> nebyly nalezeny žádné kartičky.',
      noCardsForTag:
        'Nemáte žádné kartičky se štítkem <bold>{{tagTitle}}</bold>.',
      noCardsForTags: 'Pro vybrané štítky nebyly nalezeny žádné kartičky.',
      curious: 'Zvědavost je to, co se mi na vás líbí.',
    },
    fewCards: {
      title_one: 'Zatím jen {{count}} kartička',
      title_few: 'Zatím jen {{count}} kartičky',
      title_many: 'Zatím jen {{count}} kartičky',
      title_other: 'Zatím jen {{count}} kartiček',
      message:
        'S tak málo kartičkami nemá Vocably s čím pracovat a rozdíl skoro nepocítíte. Rozložené opakování ukáže svou sílu, když vaše sbírka stále roste.',
      habit:
        'Udělejte z toho zvyk: každé nové slovo, které potkáte, putuje rovnou do Vocably.',
      lookUpTitle: 'Nové slovo? Vyhledejte ho',
      lookUpDescription:
        'Otevřete slovník pokaždé, když objevíte slovo, a uložte ho jedním klepnutím.',
      generatorTitle: 'Vygenerovat sadu kartiček',
      generatorDescription:
        'Vyberte téma a přidejte najednou tucet užitečných slov.',
      iosTranslatorTitle: 'Nastavte si Vocably jako výchozí překladač',
      iosTranslatorDescription:
        'Překládejte jakýkoli text označený na obrazovce a ukládejte ho jako kartičku.',
      safariTitle: 'Překládejte přímo v Safari',
      safariDescription:
        'Zapněte rozšíření Vocably a ukládejte slova při čtení jakéhokoli webu.',
      androidTitle: 'Překládejte v jakékoli aplikaci',
      androidDescription:
        'Označte slovo v prohlížeči, otevřete nabídku a zvolte „Přeložit pomocí Vocably“.',
    },
    mayBeStudiedIn_one: 'Lze se učit za {{count}} minutu.',
    mayBeStudiedIn_few: 'Lze se učit za {{count}} minuty.',
    mayBeStudiedIn_many: 'Lze se učit za {{count}} minuty.',
    mayBeStudiedIn_other: 'Lze se učit za {{count}} minut.',
    dueDate: {
      tomorrow: 'zítra',
      inDays_one: 'za {{count}} den',
      inDays_few: 'za {{count}} dny',
      inDays_many: 'za {{count}} dne',
      inDays_other: 'za {{count}} dní',
    },
  },
  deck: {
    editDeckTitle: 'Upravit: {{languageName}}',
    studyRemindersTitle: 'Připomínky učení: {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Chyba: Kartičku se nepodařilo aktualizovat',
    updateFailedMessage:
      'Jejda! Při aktualizaci kartičky se něco pokazilo. Zkuste to prosím znovu.',
    deletePrompt: {
      title: 'Smazat tuto kartičku?',
      message: 'Tuto operaci nelze vrátit zpět.',
    },
    unableToDelete: 'Kartičku se nepodařilo smazat. Zkuste to prosím znovu.',
    deletingCard: 'Mažu kartičku...',
    resetPrompt: {
      title: 'Obnovit pokrok v učení?',
      message: 'Tuto operaci nelze vrátit zpět.',
      confirm: 'Obnovit',
    },
    unableToReset:
      'Pokrok v učení se nepodařilo obnovit. Zkuste to prosím znovu.',
    addOrRemoveTags: 'Přidat nebo odebrat štítky kartičky (složky)',
    resetStudyProgress: 'Obnovit pokrok v učení',
    rawCardData: 'Nezpracovaná data kartičky',
    reviewSchedule: {
      nextReview: 'Další opakování',
      today: 'dnes',
      showIn: 'Zobrazit za',
      days: 'dní',
      prompt: {
        title: 'Zobrazit tuto kartičku za {{count}} dní?',
        message: 'Další opakování: {{date}}\nTuto operaci nelze vrátit zpět.',
        confirm: 'Přeplánovat',
      },
      unableToReschedule:
        'Kartičku se nepodařilo přeplánovat. Zkuste to prosím znovu.',
    },
  },
  editDeck: {
    studySettings: 'Nastavení učení',
    exportDeck: 'Exportovat jazyk',
    studyReminders: 'Připomínky učení',
    studyRemindersUnregisteredHint:
      'Připomínky učení jsou pro neregistrované uživatele dočasně vypnuté.',
    hideDefinitions: 'Skrýt definice',
    hideDefinitionsHint:
      'Aplikace se pokusí zobrazovat méně definic v Mých kartičkách a během učení.',
    deckContainsCards_one: 'Máte {{count}} kartičku.',
    deckContainsCards_few: 'Máte {{count}} kartičky.',
    deckContainsCards_many: 'Máte {{count}} kartičky.',
    deckContainsCards_other: 'Máte {{count}} kartiček.',
    deleteDeck: 'Smazat tento jazyk',
    deleteDeckPrompt: {
      title: 'Smazat: {{languageName}}?',
      message: 'Tuto operaci nelze vrátit zpět.',
    },
    deleteDeckError: {
      title: 'Chyba: Problém se smazáním jazyka',
      message:
        'Jejda! Při mazání jazyka se něco pokazilo. Zkuste to prosím později.',
    },
  },
  generateCards: {
    loadingPreset: 'Načítám nastavení překladu...',
    errorUnable: 'Kartičky se nepodařilo vygenerovat. Zkuste to prosím znovu.',
    intro:
      'Zadejte téma a Vocably z něj během pár sekund vytvoří kartičky — od kuchyňské slovní zásoby po slovesa, která odmítají dodržovat pravidla.',
    experimental:
      'Tato funkce je nová. Pokud by něco mohlo fungovat lépe, <feedback>napište mi</feedback>.',
    examplesToTry: 'Nevíte, kde začít? Zkuste jedno z těchto témat:',
    exampleIrregularVerbs: 'nepravidelná slovesa',
    exampleAnimals: 'zvířata',
    examplePopularIdioms: 'oblíbené idiomy',
    placeholder: 'Cokoli...',
    generating: 'Generuji kartičky...',
    followingWillBeGenerated: 'Vygenerují se tyto kartičky:',
  },
  languageSelector: {
    addNewLanguage: 'Přidat nový jazyk',
    popularLanguages: 'Oblíbené jazyky',
    selected: 'Vybrané',
    availableLanguages: 'Dostupné jazyky',
    select: 'Vybrat',
    studyLanguage: 'Jazyk k učení',
    yourLanguages: 'Vaše jazyky',
    deviceLanguage: 'Jazyk zařízení',
    preferredLanguages: 'Preferované jazyky',
    motherTongue: 'Mateřský jazyk',
    preferred: 'Oblíbené jazyky',
    search: 'Hledat...',
  },
  lookUp: {
    loadingPreset: 'Načítám nastavení překladu...',
    lookUpFailedTitle: 'Chyba: Vyhledávání selhalo',
    lookUpFailedMessage:
      'Jejda! Při vyhledávání se něco pokazilo. Zkuste to prosím později.',
    searchPlaceholder: 'Jakékoli slovo v jakémkoli jazyce',
    lookingForCollections: 'Hledáte sady kartiček?',
    tryAiGenerator: 'Vyzkoušejte AI generátor kartiček',
    questionsOrSuggestions: 'Otázky nebo návrhy?',
    connectOnTelegram: 'Napište na Telegramu',
    joinDiscord: 'Připojte se na Discordu',
    sendMessage: 'Poslat zprávu',
    conductingAnalysis: 'Provádím další analýzu...',
    explanationTitle: 'Vysvětlení',
    selectLanguageLearning: 'Vyberte jazyk, který se učíte.',
    selectMotherTongue: 'Vyberte svůj mateřský jazyk',
    searchHintForExample: 'Například:',
    searchHintOr: 'nebo',
    historyTitle: 'Nedávná hledání',
    removeHistoryItem: 'Odebrat z historie',
  },
  notifications: {
    checking: 'Kontroluji...',
    loadingPreset: 'Načítám nastavení...',
    loadFailed: {
      sorry: 'Velmi se omlouvám.',
      cannotLoad: 'Systém nemůže načíst stav připomínek učení.',
      informed: 'Už o tom vím.',
      tryAgain: 'Zkuste to prosím později.',
    },
    enabledFor: 'Zapnuto pro {{languageString}}',
    remindersDescription:
      'Připomínky učení chodí jednou denně, aby vám připomněly opakovat vaše {{languageName}} kartičky.',
    failedTitle: 'Připomínky učení se nepodařilo nastavit',
    failedAndroidMessage:
      'Oznámení nelze nastavit automaticky. Zapněte je prosím v nastavení Informace o aplikaci.',
    failedIosMessage:
      'Oznámení nelze nastavit automaticky. Zapněte je prosím v Nastavení → Vocably.',
    deniedAndroidMessage:
      'Oznámení nelze nastavit automaticky. Zapněte je prosím v nastavení Informace o aplikaci.',
    deniedIosMessage:
      'Oznámení nelze nastavit automaticky. Zapněte je prosím v Nastavení → Vocably.',
    openSettings: 'Otevřít Nastavení',
    enableReminders: 'Zapnout připomínky',
    receiveAt: 'Čas',
  },
  cardsNotifications: {
    allow: 'Povolit oznámení s kartičkami',
    description:
      'Každé oznámení ukazuje náhodnou kartičku. V oznámeních se objevují vaše {{languageName}} kartičky. Nové kartičky se zobrazí v den přidání nebo následující den.',
    range: 'Od {{from}} do {{to}}',
    every1h: 'Každou hodinu',
    every2h: 'Každé 2 hodiny',
    every3h: 'Každé 3 hodiny',
    every4h: 'Každé 4 hodiny',
    lastNoticeTitle: 'Kartičky došly',
    lastNoticeBody: 'Otevřete Vocably, aby oznámení s kartičkami chodila dál.',
    failedTitle: 'Oznámení s kartičkami se nepodařilo nastavit',
    channelName: 'Kartičky',
  },
  study: {
    loading: 'Načítám...',
    finish: 'Dokončit',
    takeOneMoreRound: 'Ještě jedno kolo',
    cardUpdateFailedTitle: 'Chyba: Kartičku se nepodařilo aktualizovat',
    cardUpdateNetworkError:
      'Vaše odpověď nebyla uložena kvůli ztrátě připojení. Učení se zastaví a bude pokračovat od neuložené odpovědi.',
    cardUpdateTechnicalError:
      'Jejda! Kvůli technickému problému nelze v učení pokračovat. Zkuste to prosím později.',
    exitStudySession: 'Ukončit učení',
    tapDot: {
      touch: 'Klepněte',
    },
    swipeGrade: {
      notYet: 'Ještě ne',
      almost: 'Skoro',
      gotIt: 'Mám to!',
    },
    arrangeByLetters: {
      clearAll: 'Vymazat vše',
      showMeTheAnswer: 'Ukázat odpověď',
    },
    cardBack: {
      emptyCardMessage:
        'Tato kartička nemá žádné překlady ani definice. Upravte ji.',
    },
    multiChoice: {
      showCorrectAnswer: 'Ukázat správnou odpověď',
    },
    reverseCardBack: {
      theAnswerIs: 'Odpověď je',
    },
    reverseCardFront: {
      examples_one: 'Příklad',
      examples_few: 'Příklady',
      examples_many: 'Příklady',
      examples_other: 'Příklady',
    },
    motivationalQuotes: {
      '0': 'Vytrvalost není jeden dlouhý závod, ale mnoho krátkých závodů jeden za druhým.',
      '1': 'Řeka prořízne skálu ne díky své síle, ale díky své vytrvalosti.',
      '2': 'Vytrvalost zaručuje, že výsledky jsou nevyhnutelné.',
      '3': 'Trpělivost a vytrvalost jsou klíčem k velikosti.',
      '4': 'Každý krok vpřed, i ten nejmenší, je pokrok.',
      '5': 'Vytrvalost mění sny ve skutečnost; každé úsilí je semínkem úspěchu.',
      '6': 'Pokaždé, když jdete vpřed, přepisujete svůj příběh tak, aby v něm byl úspěch.',
      '7': 'Věřte si — vaše vytrvalost je vaše superschopnost.',
      '8': 'Úspěch se staví z cihel vytrvalosti, kladených jedna po druhé.',
      '9': 'Svět se hýbe pro ty, kdo se nikdy nepřestanou posouvat vpřed.',
      '10': 'Energie, kterou vložíte dnes, pohání zítřejší úspěch.',
      '11': 'Vytrvalost mění nemožné v nevyhnutelné.',
      '12': 'Každé slovo, které se naučíte, vás přibližuje k pochopení nové kultury.',
      '13': 'Učení jazyka je maraton, ne sprint. Vede se vám skvěle!',
      '14': 'Vytrvalost je tajnou přísadou plynulosti. Jen tak dál!',
      '15': 'Praxe je klíčem k úspěchu v učení jazyků. Jste na správné cestě!',
      '16': 'Druhý jazyk není jen dovednost, ale dar, který stále obdarovává.',
      '17': 'Pokaždé, když se učíte, přeprogramováváte svůj mozek na úspěch.',
      '18': 'Kdo se učí jazyk, je převlečený objevitel světa.',
      '19': 'Každá chyba při učení je důkazem, že rostete.',
      '20': 'Jazyky jsou klíče ke světu; každé zvládnuté slovo otevírá nové dveře.',
      '21': 'Plynulost není o rychlosti; jde o to, procvičovat každý den.',
      '22': 'Nový jazyk vás nenaučí jen slova; naučí vás nové způsoby myšlení.',
      '23': 'Malé, pravidelné úsilí vede při učení jazyka k velkým výsledkům, které mění život.',
      '24': 'Čas strávený učením jazyka nikdy nebudete litovat — je to investice do sebe.',
      '25': 'Každý jazyk, který se naučíte, přidává vaší identitě nový rozměr.',
      '26': 'I když je to dnes těžké, zítra vám vaše úsilí vykouzlí úsměv.',
      '27': 'Cesta k plynulosti je příběh, který stojí za vyprávění — pište ho dál.',
    },
  },
  exportDeck: {
    title: 'Export: {{languageName}}',
    loadingCards: 'Načítám kartičky...',
    advancedExportInfo:
      'Pokročilejší export je dostupný ve webovém prohlížeči pouze pro registrované uživatele.',
    loginWithAccount: 'Přihlaste se ke svému účtu',
    deprecatedCardsExcluded:
      'Některé kartičky byly vynechány, protože byly vytvořeny pomocí zastaralého poskytovatele slovníku.',
    copyToClipboard: 'Kopírovat do schránky',
    copiedToClipboard: 'Zkopírováno do schránky.',
  },
  loginModal: {
    syncAcrossDevices: 'Synchronizace mezi zařízeními',
    useBrowserExtensions: 'Rozšíření pro prohlížeče',
    importExportCsv: 'Import a export dat CSV',
  },
  loginForm: {
    screenTitle: 'Přihlášení nebo registrace',
    bySigningInYouAgreeToOur: 'Přihlášením souhlasíte s',
    termsAndConditions: 'Obchodními podmínkami',
    and: 'a',
    privacyPolicy: 'Zásadami ochrany osobních údajů',
    or: 'nebo',
    email: 'E-mail',
    password: 'Heslo',
    showPassword: 'Zobrazit',
    hidePassword: 'Skrýt',
    continueWithGoogle: 'Pokračovat přes Google',
    continueWithApple: 'Pokračovat přes Apple',
    submit: 'Přihlásit se',
    forgotPassword: 'Nepamatujete si heslo?',
    noAccount: 'Nemáte účet?',
    createAccount: 'Vytvořit účet',
    emailConfirmed: 'Váš e-mail je potvrzen. Přihlaste se prosím.',
  },
  signUp: {
    screenTitle: 'Vytvořit účet',
    submit: 'Vytvořit účet',
    haveAccount: 'Už máte účet?',
    signIn: 'Přihlásit se',
    byCreatingAccountYouAgreeToOur: 'Vytvořením účtu souhlasíte s',
  },
  verifyEmail: {
    screenTitle: 'Potvrďte svůj e-mail',
    intro:
      'Na adresu {{email}} byl odeslán potvrzovací kód. Zadejte ho níže a pokračujte.',
    code: 'Potvrzovací kód',
    submit: 'Potvrdit',
    resend: 'Poslat nový kód',
    resendIn: 'Poslat nový kód za {{seconds}} s',
    resent: 'Nový kód je na cestě.',
    changeEmail: 'Použít jiný e-mail',
  },
  forgotPassword: {
    screenTitle: 'Obnovení hesla',
    intro:
      'Zadejte e-mail, který používáte pro Vocably, a pošlu vám kód pro nastavení nového hesla.',
    submit: 'Poslat kód',
    backToSignIn: 'Zpět na přihlášení',
  },
  resetPassword: {
    screenTitle: 'Nastavte nové heslo',
    intro: 'Pokud existuje účet pro {{email}}, kód pro obnovení je na cestě.',
    code: 'Kód pro obnovení',
    newPassword: 'Nové heslo',
    submit: 'Uložit a přihlásit se',
  },
  passwordRules: {
    minLength: 'Alespoň 8 znaků',
    lowercase: 'Malé písmeno',
    uppercase: 'Velké písmeno',
    digit: 'Číslice',
    symbol: 'Symbol, například ! nebo ?',
  },
  authErrors: {
    invalidCredentials: 'E-mail nebo heslo není správné.',
    userNotConfirmed: 'Nejprve prosím potvrďte svůj e-mail.',
    usernameExists: 'Účet s tímto e-mailem už existuje.',
    emailTakenGoogle:
      'Tento e-mail už používá účet, který se přihlašuje přes Google. Pokračujte prosím přes Google.',
    emailTakenApple:
      'Tento e-mail už používá účet, který se přihlašuje přes Apple. Pokračujte prosím přes Apple.',
    emailTakenGoogleOrApple:
      'Tento e-mail už používá účet, který se přihlašuje přes Google nebo Apple. Pokračujte prosím jedním z nich.',
    emailTakenPassword:
      'Tento e-mail už používá účet s heslem. Přihlaste se prosím e-mailem a heslem.',
    invalidEmail: 'Zadejte prosím platnou e-mailovou adresu.',
    codeMismatch: 'Tento kód není správný. Zkontrolujte ho a zkuste to znovu.',
    codeExpired: 'Platnost kódu vypršela. Vyžádejte si prosím nový.',
    tooManyAttempts:
      'Příliš mnoho pokusů. Počkejte pár minut a zkuste to znovu.',
    invalidPassword: 'Toto heslo nesplňuje požadavky.',
    network: 'Nelze se připojit. Zkontrolujte prosím připojení k internetu.',
    cancelled: 'Přihlášení bylo zrušeno.',
    unknown: 'Něco se pokazilo. Zkuste to prosím znovu.',
  },
  languageScreen: {
    motherTongueQuestion: 'Jaký je váš mateřský jazyk?',
    motherTongueHint: 'Vyberte jazyk, kterým mluvíte plynně.',
  },
  welcome: {
    formIntro: 'Na začátek prosím odpovězte na pár otázek.',
    questionStudyLanguage: 'Jaký jazyk se učíte?',
    multipleLanguagesHint:
      'Můžete se učit více jazyků. Pro začátek vyberte jen jeden.',
    setup: 'Nastavení',
    previous: 'Zpět',
    next: 'Další',
    skip: 'Přeskočit',
    goToApp: 'Přejít do aplikace',
    slideCard: {
      looksUpWords: 'Vocably vyhledává slova a vytváří kartičky, jako je tato:',
      translatesWords:
        'Vocably překládá slova a vytváří kartičky, jako je tato:',
      fallbackNote: 'Poznámka od autora Vocably',
      fallbackBody:
        'Tyto ukázkové kartičky jsou nepřesné a matoucí. Omlouvám se za to. Pracuji na přesných ukázkách pro uživatele, kteří se učí jazyk {{sourceLang}} a mluví jazykem {{targetLang}}.',
      saveFlashcardsBefore: 'Můžete si ukládat',
      saveFlashcardsAfter:
        'své kartičky a učit se je pomocí systému rozloženého opakování.',
    },
    slideLookUp: {
      intro:
        'Vidíte nebo slyšíte nové slovo či frázi <bold>{{sourceLanguage}}</bold>? Vyhledejte je a uložte jako kartičku!',
    },
    slideReverseTranslate: {
      intro:
        'Chcete něco říct <bold>{{sourceLanguage}}</bold>, ale neznáte to slovo? Vyhledejte ho <bold>{{targetLanguage}}</bold>.',
    },
    slideSelectToTranslate: {
      into_Safari:
        'Vidíte nové slovo v Safari na mobilu? Vyhledejte ho pomocí <bold>rozšíření Vocably</bold>.',
      into_Android:
        'Vidíte nové slovo na obrazovce svého zařízení s Androidem?',
      androidStep1: 'Označte slovo',
      androidStep2: 'Klepněte na',
      androidStep3: 'Klepněte na „Přeložit pomocí Vocably“',
    },
    slideDesktopBrowser: {
      intro: 'Používáte počítač? Nainstalujte si rozšíření Vocably pro',
      or: 'nebo',
      browserExtensionSuffix: 'a procházejte weby',
    },
  },
  languages: {
    loading: 'Načítám jazyky...',
  },
  auth: {
    authenticating: 'Ověřuji...',
    sessionExpired: 'Platnost vašeho přihlášení vypršela.',
    signInAgain: 'Přihlásit se znovu',
    anonymousUserError: {
      title: 'Anonymního uživatele nelze vytvořit',
      message: 'Při vytváření anonymního uživatele došlo ke kritické chybě.',
    },
  },
  tagMenu: {
    intro:
      'Štítky jsou jako skupiny nebo složky, jen lepší. Začněte stisknutím „Přidat nový štítek“.',
    addNewTag: 'Přidat nový štítek',
    editTag: 'Upravit: {{title}}',
    swipeLeftToEdit: 'Přejeďte doleva a upravte štítek.',
    swipeRightToDelete:
      'Přejeďte doprava a smažte štítek. Vaše kartičky smazány nebudou.',
    removeTagError:
      'Při odebírání štítku došlo k chybě. Zkuste to prosím znovu.',
    updateTagError:
      'Při aktualizaci štítku došlo k chybě. Zkuste to prosím znovu.',
    add: 'Přidat',
    newTagName: 'Název nového štítku',
  },
  cardForm: {
    wordOrPhrase: 'Slovo nebo fráze',
    translation: 'Překlad',
    partOfSpeech: 'Slovní druh',
    transcriptionIpa: 'Přepis (IPA)',
    definition: 'Definice',
    example: 'Příklad',
    relatedWords: 'Související slova',
    partsOfSpeech: {
      noun: 'podstatné jméno',
      verb: 'sloveso',
      adjective: 'přídavné jméno',
      adverb: 'příslovce',
      phrase: 'fráze',
    },
  },
  discoverySurvey: {
    screenTitle: 'Poslední otázka',
    question: 'Jak jste se o Vocably dozvěděli?',
    hint: 'Jedno klepnutí a je hotovo. Pomůže to Vocably oslovit více lidí, jako jste vy.',
    whatIsIt: 'Co to je?',
    typePlaceholder: 'Pište sem',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Od přítele',
      other: 'Jiné',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Používejte Vocably jako překladač iOS a překládejte vybraný text v jakékoli aplikaci.',
      aiCardGenerator: 'AI generátor kartiček',
      tipsHeader: 'Tipy',
      editCards: 'Úprava kartiček',
      groupCards: 'Seskupení kartiček (do složek)',
      importExportCsv: 'Import a export CSV',
      allCardsList: 'Všechny kartičky v jednom seznamu',
      androidTranslate:
        'Jak přeložit jakýkoli označený text v jakékoli aplikaci v mobilu.',
      iosTranslate:
        'Přeložte jakékoli slovo na jakémkoli webu pomocí rozšíření Vocably pro Safari v iOS.',
      desktopExtension:
        'Používáte na počítači Chrome nebo Safari? Vyzkoušejte rozšíření Vocably.',
      grammarChecker: 'Kontrola gramatiky',
      provideFeedback: 'Poslat zpětnou vazbu',
      feedbackBody:
        'Chybí vám nějaká důležitá funkce, nebo se se mnou chcete podělit o svůj názor na Vocably? Vaše zpráva mě potěší.',
      supportBody:
        'Chcete pomoct Vocably růst? Kterýkoli z těchto kroků by pro tento projekt znamenal neuvěřitelně mnoho.',
      rate: 'Ohodnoťte aplikaci v {{storeName}}',
      shareOnFacebook: 'Sdílejte aplikaci s přáteli na Facebooku',
      shareOnTwitter: 'Sdílejte aplikaci na Twitteru/X',
    },
    howToEditCards: {
      title: 'Úprava kartiček',
      intro: 'Kartičky můžete upravovat třemi způsoby:',
      myCardsItem:
        '<bold>Obrazovka Moje kartičky</bold>: Přejeďte kartičkou doleva a zobrazí se nabídka úprav.',
      studySessionItem:
        '<bold>Během učení</bold>: Klepněte na tlačítko „Upravit“ (<editIcon/>).',
      browserItem:
        '<bold>V prohlížeči</bold>: Přidávejte a upravujte kartičky na webu <link>vocably.pro</link>. Potřebujete k tomu účet.',
    },
    howToGroupCards: {
      title: 'Seskupení kartiček',
    },
    howToImportAndExport: {
      title: 'Import a export CSV',
      importCards: 'Importovat kartičky',
      importNote:
        '<alertIcon/> Import je dostupný pouze pro registrované uživatele. Budete přesměrováni na web.',
      exportCards: 'Exportovat kartičky: {{languageName}}',
    },
    iosTranslator: {
      title: 'Překladač iOS',
      intro:
        'Nastavte Vocably jako aplikaci pro překlad v iOS a vyhledávejte slova v prohlížeči, Knihách, Mailu a dalších aplikacích.',
      howItWorks: 'Jak to funguje',
      step1:
        'Vyberte slovo nebo frázi v jakékoli aplikaci a klepněte na <bold>{{translate}}</bold>.',
      step2:
        'Vocably se otevře nad aplikací s překladem. Slovo si uložte jako kartičku, aniž byste aplikaci opouštěli.',
      setUp: 'Nastavení',
      step3:
        'V Nastavení iOS otevřete <bold>{{path}}</bold> a vyberte <bold>Vocably</bold>.',
      openSettings: 'Otevřít Nastavení',
      copy: 'Kopírovat',
      lookUp: 'Vyhledat',
      translate: 'Přeložit',
      apps: 'Aplikace',
      defaultApps: 'Výchozí aplikace',
      translation: 'Překlad',
    },
    howToViewStudyStatistics: {
      title: 'Všechny kartičky v jednom seznamu',
      intro:
        'Pokud chcete vidět všechny kartičky v jednom seznamu, od nejnovějších po nejstarší, přejděte na kartu <myCards>Moje kartičky</myCards> a klepněte na tlačítko statistik (<statisticsIcon/>).',
      backToPlan: 'K plánu učení se vrátíte dalším klepnutím na tlačítko.',
      randomSelection:
        'Když se kartičky k učení vybírají náhodně, tlačítko statistik se nezobrazuje a kartičky jsou vždy v jednom seznamu. Změnit to můžete v <studySettings>Nastavení učení</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Otevřete Vocably a přihlaste se.',
      openVocably: 'Otevřít Vocably',
    },
    receivingText: 'Přijímám text...',
  },
  paymentSuccess: {
    title: 'Vítejte v Premium',
    thankYou:
      'Děkuji, že dáváte Vocably šanci. Vaše podpora pro mě znamená hodně.',
    rateButton: 'Ohodnoťte Vocably v {{storeName}}',
    feedbackBefore:
      'Pokud vám něco chybí nebo se vám něco nelíbí, můžete mi vždy dát vědět na Discordu, Telegramu nebo',
    feedbackLink: 'přímo v aplikaci',
    feedbackAfter: '. Každou zpětnou vazbu beru vážně.',
    continue: 'Učit se dál',
  },
  requestFeedback: {
    question:
      'Vocably je projekt jednoho člověka a každé hodnocení mi pomáhá dál ho rozvíjet.',
    rateButton: 'Ohodnoťte Vocably v {{storeName}}',
    feedbackPrompt: 'Máte nápad nebo vám něco chybí? Čtu každou zprávu.',
    feedbackButton: 'Podělit se o názor',
    later: 'Později',
    neverAgain: 'Už se neptat',
  },
  cardDefinition: {
    relatedWords: 'Související:',
    present: 'Přítomný čas',
    past: 'Minulý čas',
    plural: 'Množné číslo',
  },
  streak: {
    consecutiveDays_one: 'den v řadě.',
    consecutiveDays_few: 'dny v řadě.',
    consecutiveDays_many: 'dne v řadě.',
    consecutiveDays_other: 'dní v řadě.',
    days: {
      '0': 'Ne',
      '1': 'Po',
      '2': 'Út',
      '3': 'St',
      '4': 'Čt',
      '5': 'Pá',
      '6': 'So',
    },
  },
  frequencyHint: {
    score: 'Skóre {{score}}/{{max}}',
    description_1:
      'S tímto slovem se setkáte jen zřídka. Jeho znalost dodá vaší řeči zvláštní kouzlo a pomůže jí vyniknout.',
    description_2:
      'S tímto slovem se setkáte čas od času. Vyplatí se ho naučit.',
    description_3:
      'Toto slovo čtete a slyšíte neustále. Naučit se ho se vyplatí hned.',
    premiumBadge: 'Premium',
    premium:
      'Frekvence slov je funkce Premium. Bezplatní uživatelé ji mohou ochutnat, uživatelé Premium ji vidí u každého vyhledaného slova.',
    unavailable: 'Skóre frekvence je omezené',
    unavailablePremium:
      'Frekvence slov je funkce Premium a bezplatným uživatelům není vždy dostupná. Přejděte na Premium a uvidíte frekvenci každého vyhledaného slova kdykoli a bez omezení.',
    accessibilityHint: 'Ukazuje, co frekvence znamená',
  },
  cardVote: {
    title: 'Ohodnoťte tuto kartičku a pomozte zlepšit Vocably',
    description:
      'Je tato kartička kvalitní? Ohodnoťte ji palcem nahoru nebo dolů. Každý hlas pomáhá zlepšovat kartičky Vocably.',
    voteUp: 'Dobrá kartička',
    voteDown: 'Špatná kartička',
    accessibilityLabel: 'Ohodnotit kartičku',
  },
  translateExtension: {
    nothingSelected: 'Vyberte slovo nebo frázi, kterou chcete vyhledat.',
    replaceWithTranslation: 'Nahradit překladem',
  },
  language: languageTranslations.cs,
};

export default translations;
