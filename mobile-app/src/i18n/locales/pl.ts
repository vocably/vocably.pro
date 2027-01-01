import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Resetuj',
    cancel: 'Anuluj',
    delete: 'Usuń',
    save: 'Zapisz',
    done: 'Gotowe',
    close: 'Zamknij',
    back: 'Wstecz',
    ok: 'OK',
    yes: 'Tak',
    no: 'Nie',
    error: 'Błąd',
    goBack: 'Wróć',
    operationFailed: 'Nie udało się wykonać operacji.',
    signIn: 'Zaloguj się',
    presentTenses: '(czas teraźniejszy: {{value}})',
    pastTenses: '(czas przeszły: {{value}})',
    plural: '(liczba mnoga: {{value}})',
    frequency_1: 'Rzadkie słowo',
    frequency_2: 'Dość częste słowo',
    frequency_3: 'Częste słowo',
    examples: 'Przykłady',
    lookUpWithVocably: 'Wyszukaj w Vocably',
  },
  appLanguagePicker: {
    title: 'Język aplikacji',
  },
  nav: {
    myCards: 'Moje fiszki',
    lookUp: 'Słownik',
    tools: 'Narzędzia',
    settings: 'Ustawienia',
    studySettings: 'Ustawienia nauki',
    editCard: 'Edytuj fiszkę',
    chatWithCard: 'Rozmowa o fiszce',
    cardGenerator: 'Generator fiszek',
    feedback: 'Opinia',
    createAccount: 'Załóż konto',
    previewStudyStep: 'Podgląd kroku nauki',
    exportDeck: 'Eksportuj fiszki',
  },
  settings: {
    notRegistered: 'Nie masz jeszcze konta.',
    streak: {
      current: 'Obecny streak',
      longest: 'Najdłuższy streak',
      studiedToday: 'Dzisiejsza nauka zaliczona',
      notStudiedToday: 'Dziś jeszcze bez nauki',
      studiedTodayHint: 'Wróć jutro, aby przedłużyć streak.',
      keepStreakHint: 'Poucz się dziś, aby utrzymać streak.',
      startStreakHint: 'Poucz się dziś, aby rozpocząć nowy streak.',
      days_one: '{{count}} dzień',
      days_few: '{{count}} dni',
      days_many: '{{count}} dni',
      days_other: '{{count}} dnia',
    },
    createAccount: 'Załóż konto',
    appLanguage: 'Język aplikacji: {{label}}',
    studySettings: 'Ustawienia nauki',
    studyReminders: {
      title: 'Przypomnienia o nauce',
      body: 'Przypomnienia o nauce przychodzą raz dziennie, aby przypomnieć ci o powtórce twoich <bold>{{languageName}}</bold> fiszek.',
      perLanguageHint:
        'Każdy język ma własne ustawienia przypomnień dostępne na ekranie „Edytuj język”.',
      unregisteredHint:
        'Przypomnienia o nauce nie są dostępne dla niezarejestrowanych użytkowników.',
    },
    feedback: {
      title: 'Podziel się opinią',
      body: 'Brakuje ci jakiejś ważnej funkcji albo po prostu chcesz podzielić się ze mną opinią o Vocably? Chętnie się dowiem.',
    },
    signOut: 'Wyloguj się',
    deleteAccount: {
      menuItem: 'Usuń moje konto',
      title: 'Usunąć twoje konto?',
      message: 'Tej operacji nie można cofnąć.',
    },
    deleteData: {
      menuItem: 'Usuń moje dane',
      title: 'Usunąć twoje dane?',
      message: 'Tej operacji nie można cofnąć.',
    },
    version: 'Wersja: {{version}}',
  },
  feedback: {
    thanksTitle: 'Dziękuję za twoją opinię.',
    thanksFollowUp: 'Wkrótce odpiszę ci e-mailem.',
    sendFailed:
      'Coś poszło nie tak. Twoja opinia nie została wysłana. Spróbuj ponownie lub napisz do mnie na adres d@vocably.pro.',
    noEmailTitle: 'Brak adresu e-mail',
    noEmailMessage:
      'Podaj adres e-mail bezpośrednio w wiadomości, aby odpowiedź mogła do ciebie dotrzeć.',
    send: 'Wyślij',
    intro: 'Masz pytania lub prośby o nowe funkcje? Napisz w dowolnej chwili.',
    personalReply:
      'Osobiście przeczytam twoją wiadomość i odpowiem ci e-mailem w ciągu kilku dni.',
    willReplyTo: 'Odpowiem na twój adres e-mail <bold>{{email}}</bold>.',
    privateRelayNote:
      'Wygląda na to, że podczas rejestracji podano prywatny adres e-mail Apple, ale bez obaw — to powinno działać bez problemu.',
    provideEmail:
      'Podaj swój adres e-mail, aby otrzymać osobistą odpowiedź na swoją opinię.',
    messagePlaceholder: 'Wpisz tutaj swoją wiadomość',
  },
  error: {
    clearData: {
      title: 'Wyczyścić dane aplikacji?',
      message:
        'Wyczyszczenie danych aplikacji trwale usunie cały postęp niezarejestrowanych użytkowników. Kontynuować?',
    },
    tryAgain: 'Spróbuj ponownie',
    tryHarder: 'Postaraj się bardziej!',
    clearAndSignOut: 'Wyczyść dane aplikacji i wyloguj się',
  },
  howToGroupCards: {
    intro: 'Fiszki można grupować za pomocą tagów.',
    swipeLeft:
      'Przesuń dowolną istniejącą fiszkę w lewo i naciśnij przycisk <tagPlusIcon />.',
    tapOnNew: 'Albo naciśnij przycisk <tagPlusIcon /> na nowo dodanej fiszce.',
    studyByTag:
      'Gdy utworzysz co najmniej jeden tag, naciśnij ikonę <tagIcon /> na przycisku Ucz się, aby uczyć się wybranego tagu lub grupy wybranych tagów.',
  },
  subscription: {
    loadingCustomerStatus: 'Wczytywanie statusu klienta',
    goPremium: 'Przejdź na Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Następna płatność: {{date}}',
    validUntil: 'Ważne do: {{date}}',
    manageSubscription: 'Zarządzaj subskrypcją',
    refreshHint:
      'Zanim zmiany pojawią się w aplikacji, może minąć kilka minut.',
    refresh: 'Odśwież',
  },
  paidAccount: {
    youArePremium: 'Masz konto Premium',
    why: 'Dlaczego?',
    iDontKnow: 'Nie wiem.',
    possibleReasons: 'Możliwe powody:',
    reasonEarlyUser: 'Należysz do pierwszych aktywnych użytkowników Vocably',
    reasonILikeYou: 'Lubię cię',
    enjoyPremium: 'Tak czy inaczej, ciesz się Premium.',
    wantToHelp:
      'Chcesz pomóc tej aplikacji? <rate>Oceń ją w {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Menu debugowania',
    languageTransformations: 'Przekształcenia języków',
    studyStreak: 'Streak nauki',
    studyStreakTransformations: 'Przekształcenia streaka nauki',
    clearStorage: 'Wyczyść dane pamięci',
  },
  studySettings: {
    maxCardsPerSession: 'Maksymalna liczba fiszek na sesję nauki',
    maxNewPerDay: 'Maksymalna liczba nowych fiszek dziennie',
    pronounceExample: 'Wymawiaj przykładowe zdanie',
    pronounceExampleHint:
      'Ta opcja sprawia, że aplikacja w odpowiednich momentach sesji nauki odtwarza losowe przykładowe zdanie. Opcja <icon /> musi być włączona — znajdziesz ją w prawym górnym rogu ekranu nauki.',
    randomize: 'Losowo wybieraj fiszki do nauki',
    randomizeHint:
      '<warningIcon /> Włączenie tej opcji to zazwyczaj <bold>zły pomysł</bold>. Wyłącza ona inteligentny algorytm nauki. Osoby, które go wyłączają, z czasem tracą zapał, widząc swoje postępy.',
    srsLink:
      'Przeczytaj, jak Vocably wykorzystuje inteligentny algorytm nauki, aby pomóc ci zapamiętać więcej słów w krótszym czasie.',
  },
  studyFlow: {
    mf: 'Wybierz poprawne tłumaczenie (pytanie wielokrotnego wyboru)',
    sf: 'Przypomnij sobie poprawne tłumaczenie',
    mb: 'Wybierz poprawne słowo lub frazę (pytanie wielokrotnego wyboru)',
    ab: 'Ułóż poprawne słowo lub frazę z liter',
    sb: 'Przypomnij sobie poprawne słowo lub frazę',
    default: 'Nowy krok',
    preview: 'Podgląd',
    premiumOnly: 'Dostępne dla użytkowników Premium',
    upgradeToPremium: 'Przejdź na Premium',
    previewedTitle: 'Podgląd zakończony',
    previewedText: 'Tak działa ten krok podczas nauki.',
    previewedPremiumText:
      'Przejdź na Premium, aby dodać ten krok do swojej nauki.',
    previewTryAgain: 'Spróbuj ponownie',
    previewClose: 'Zamknij',
    heading: 'Kroki nauki dla każdej fiszki',
    rearrangeHintBefore: 'Użyj ',
    rearrangeHintAfter: ', aby zmienić kolejność kroków.',
  },
  cardsLimit: {
    openVocablySettings: 'Otwórz Vocably → Ustawienia, aby przejść na Premium.',
    upgradeToPremium: 'Przejdź na Premium',
    collectionHas_one:
      'Twoja kolekcja ma <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszkę dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHas_few:
      'Twoja kolekcja ma <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszki dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHas_many:
      'Twoja kolekcja ma <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszek dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHas_other:
      'Twoja kolekcja ma <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszki dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHasMoreThan_one:
      'Twoja kolekcja ma ponad <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszkę dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHasMoreThan_few:
      'Twoja kolekcja ma ponad <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszki dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHasMoreThan_many:
      'Twoja kolekcja ma ponad <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszek dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
    collectionHasMoreThan_other:
      'Twoja kolekcja ma ponad <bold>{{maxCards}}</bold> fiszek. Teraz możesz zapisać <bold>{{count}} fiszki dziennie.</bold> Użytkownicy Premium nie mają tego limitu.',
  },
  chat: {
    thinking: 'Myślę...',
    errorOccurred: 'Wystąpił błąd. Spróbuj ponownie.',
    explain: 'Wyjaśnij',
    examples: 'Przykłady',
    remember: 'Zapamiętaj',
    explainMessage: 'Wyjaśnij',
    examplesMessage: 'Podaj kilka przykładowych zdań',
    rememberMessage: 'Pomóż mi zapamiętać tę fiszkę',
    inputDisabled: 'To pole jest teraz wyłączone.',
    inputPlaceholder: 'Wpisz tutaj swoją wiadomość...',
    initialMessage:
      'Zapytaj o cokolwiek na temat <bold>{{source}}</bold> lub wybierz jedną z gotowych opcji:',
    initialMessageWithPartOfSpeech:
      'Zapytaj o cokolwiek na temat <bold>{{source}}</bold> ({{partOfSpeech}}) lub wybierz jedną z gotowych opcji:',
  },
  dashboard: {
    loadingCards: 'Wczytywanie fiszek...',
    study: 'Ucz się',
    studySelectedTags: 'Ucz się wybranych tagów',
    tagsLabel: 'Tagi:',
    cardsWithNoTags: 'Fiszki bez tagów',
    deleteCardFailedTitle: 'Błąd: nie udało się usunąć fiszki',
    deleteCardFailedMessage:
      'Ups! Coś poszło nie tak podczas usuwania fiszki. Spróbuj ponownie później.',
    searchPlaceholder: 'Szukaj w kolekcji...',
    section: {
      today: 'Zaplanowane na dziś',
      expired: 'Do nadrobienia',
      notStarted: 'Nowe',
      tomorrow: 'Jutro',
      future: 'Zaplanowane',
    },
    empty: {
      title: 'Twoja kolekcja czeka na pierwsze słowa',
      subtitle:
        'Każde zapisane tu słowo staje się fiszką do codziennej nauki. Wybierz, jak zacząć:',
      lookUpTitle: 'Wyszukaj słowo',
      lookUpDescription:
        'Znajdź dowolne słowo lub frazę w słowniku z AI i zapisz je jednym dotknięciem.',
      generatorTitle: 'Wygeneruj fiszki z AI',
      generatorDescription:
        'Wybierz temat i otrzymaj gotową listę słów do nauki.',
      stepFind: 'Znajdź słowo',
      stepSave: 'Zapisz je jako fiszkę',
      stepRemember: 'Powtórz je, zanim zapomnisz',
      noCardsForSearch:
        'Nie znaleziono fiszek dla <bold>{{searchText}}</bold>.',
      noCardsForTag: 'Nie masz fiszek z tagiem <bold>{{tagTitle}}</bold>.',
      noCardsForTags: 'Nie znaleziono fiszek dla wybranych tagów.',
      curious: 'Ciekawość świata to coś, co w tobie lubię.',
    },
    fewCards: {
      title_one: 'Na razie tylko {{count}} fiszka',
      title_few: 'Na razie tylko {{count}} fiszki',
      title_many: 'Na razie tylko {{count}} fiszek',
      title_other: 'Na razie tylko {{count}} fiszki',
      message:
        'Przy tak małej liczbie fiszek Vocably ma niewiele materiału, a ty prawie nie poczujesz różnicy. Powtórki w odstępach pokazują swoją moc, gdy kolekcja stale rośnie.',
      habit:
        'Zrób z tego nawyk: każde nowe słowo, które spotkasz, trafia prosto do Vocably.',
      lookUpTitle: 'Nowe słowo? Wyszukaj je',
      lookUpDescription:
        'Otwieraj słownik za każdym razem, gdy odkryjesz słowo, i zapisuj je jednym dotknięciem.',
      generatorTitle: 'Wygeneruj zestaw fiszek',
      generatorDescription:
        'Wybierz temat i dodaj od razu kilkanaście przydatnych słów.',
      iosTranslatorTitle: 'Ustaw Vocably jako domyślnego tłumacza',
      iosTranslatorDescription:
        'Tłumacz dowolny tekst zaznaczony na ekranie i zapisuj go jako fiszkę.',
      safariTitle: 'Tłumacz bezpośrednio w Safari',
      safariDescription:
        'Włącz rozszerzenie Vocably i zapisuj słowa podczas czytania dowolnej strony.',
      androidTitle: 'Tłumacz w dowolnej aplikacji',
      androidDescription:
        'Zaznacz słowo w przeglądarce, otwórz menu i wybierz „Przetłumacz z Vocably”.',
    },
    mayBeStudiedIn_one: 'Można się uczyć za {{count}} minutę.',
    mayBeStudiedIn_few: 'Można się uczyć za {{count}} minuty.',
    mayBeStudiedIn_many: 'Można się uczyć za {{count}} minut.',
    mayBeStudiedIn_other: 'Można się uczyć za {{count}} minuty.',
    dueDate: {
      tomorrow: 'jutro',
      inDays_one: 'za {{count}} dzień',
      inDays_few: 'za {{count}} dni',
      inDays_many: 'za {{count}} dni',
      inDays_other: 'za {{count}} dnia',
    },
  },
  deck: {
    editDeckTitle: 'Edytuj: {{languageName}}',
    studyRemindersTitle: 'Przypomnienia o nauce: {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Błąd: nie udało się zaktualizować fiszki',
    updateFailedMessage:
      'Ups! Coś poszło nie tak podczas aktualizowania fiszki. Spróbuj ponownie.',
    deletePrompt: {
      title: 'Usunąć tę fiszkę?',
      message: 'Tej operacji nie można cofnąć.',
    },
    unableToDelete: 'Nie udało się usunąć fiszki. Spróbuj ponownie.',
    deletingCard: 'Usuwanie fiszki...',
    resetPrompt: {
      title: 'Zresetować postęp nauki?',
      message: 'Tej operacji nie można cofnąć.',
      confirm: 'Resetuj',
    },
    unableToReset: 'Nie udało się zresetować postępu nauki. Spróbuj ponownie.',
    addOrRemoveTags: 'Dodaj lub usuń tagi fiszki (foldery)',
    resetStudyProgress: 'Resetuj postęp nauki',
    rawCardData: 'Surowe dane fiszki',
    reviewSchedule: {
      nextReview: 'Następna powtórka',
      today: 'dzisiaj',
      showIn: 'Pokaż za',
      days: 'dni',
      prompt: {
        title: 'Pokazać tę fiszkę za {{count}} dni?',
        message: 'Następna powtórka: {{date}}\nTej operacji nie można cofnąć.',
        confirm: 'Przełóż',
      },
      unableToReschedule: 'Nie udało się przełożyć fiszki. Spróbuj ponownie.',
    },
  },
  editDeck: {
    studySettings: 'Ustawienia nauki',
    exportDeck: 'Eksportuj język',
    studyReminders: 'Przypomnienia o nauce',
    studyRemindersUnregisteredHint:
      'Przypomnienia o nauce są tymczasowo wyłączone dla niezarejestrowanych użytkowników.',
    hideDefinitions: 'Ukryj definicje',
    hideDefinitionsHint:
      'Aplikacja spróbuje pokazywać mniej definicji w Moich fiszkach i podczas nauki.',
    deckContainsCards_one: 'Masz {{count}} fiszkę.',
    deckContainsCards_few: 'Masz {{count}} fiszki.',
    deckContainsCards_many: 'Masz {{count}} fiszek.',
    deckContainsCards_other: 'Masz {{count}} fiszki.',
    deleteDeck: 'Usuń ten język',
    deleteDeckPrompt: {
      title: 'Usunąć: {{languageName}}?',
      message: 'Tej operacji nie można cofnąć.',
    },
    deleteDeckError: {
      title: 'Błąd: problem z usunięciem języka',
      message:
        'Ups! Coś poszło nie tak podczas usuwania języka. Spróbuj ponownie później.',
    },
  },
  generateCards: {
    loadingPreset: 'Wczytywanie ustawień tłumaczenia...',
    errorUnable: 'Nie udało się wygenerować fiszek. Spróbuj ponownie.',
    intro:
      'Podaj temat, a Vocably w kilka sekund zamieni go w fiszki — od słownictwa kuchennego po czasowniki, które nie chcą trzymać się reguł.',
    experimental:
      'Ta funkcja jest nowa. Jeśli coś mogłoby działać lepiej, <feedback>napisz do mnie</feedback>.',
    examplesToTry: 'Nie wiesz, od czego zacząć? Wypróbuj jeden z tych tematów:',
    exampleIrregularVerbs: 'czasowniki nieregularne',
    exampleAnimals: 'zwierzęta',
    examplePopularIdioms: 'popularne idiomy',
    placeholder: 'Cokolwiek...',
    generating: 'Generowanie fiszek...',
    followingWillBeGenerated: 'Zostaną wygenerowane następujące fiszki:',
  },
  languageSelector: {
    addNewLanguage: 'Dodaj nowy język',
    popularLanguages: 'Popularne języki',
    selected: 'Wybrane',
    availableLanguages: 'Dostępne języki',
    select: 'Wybierz',
    studyLanguage: 'Język nauki',
    yourLanguages: 'Twoje języki',
    deviceLanguage: 'Język urządzenia',
    preferredLanguages: 'Preferowane języki',
    motherTongue: 'Język ojczysty',
    preferred: 'Popularne języki',
    search: 'Szukaj...',
  },
  lookUp: {
    loadingPreset: 'Wczytywanie ustawień tłumaczenia...',
    lookUpFailedTitle: 'Błąd: wyszukiwanie nie powiodło się',
    lookUpFailedMessage:
      'Ups! Coś poszło nie tak podczas wyszukiwania. Spróbuj ponownie później.',
    searchPlaceholder: 'Dowolne słowo w dowolnym języku',
    lookingForCollections: 'Szukasz zestawów fiszek?',
    tryAiGenerator: 'Wypróbuj generator fiszek AI',
    questionsOrSuggestions: 'Pytania lub sugestie?',
    connectOnTelegram: 'Napisz na Telegramie',
    joinDiscord: 'Dołącz do Discorda',
    sendMessage: 'Wyślij wiadomość',
    conductingAnalysis: 'Przeprowadzam dalszą analizę...',
    explanationTitle: 'Wyjaśnienie',
    selectLanguageLearning: 'Wybierz język, którego się uczysz.',
    selectMotherTongue: 'Wybierz swój język ojczysty',
    searchHintForExample: 'Na przykład:',
    searchHintOr: 'lub',
    historyTitle: 'Ostatnie wyszukiwania',
    removeHistoryItem: 'Usuń z historii',
  },
  notifications: {
    checking: 'Sprawdzanie...',
    loadingPreset: 'Wczytywanie ustawień...',
    loadFailed: {
      sorry: 'Bardzo przepraszam.',
      cannotLoad: 'System nie może wczytać statusu przypomnień o nauce.',
      informed: 'Już o tym wiem.',
      tryAgain: 'Spróbuj ponownie później.',
    },
    enabledFor: 'Włączone dla {{languageString}}',
    remindersDescription:
      'Przypomnienia o nauce przychodzą raz dziennie, aby przypomnieć ci o powtórce twoich {{languageName}} fiszek.',
    failedTitle: 'Nie udało się ustawić przypomnień o nauce',
    failedAndroidMessage:
      'Nie można automatycznie włączyć powiadomień. Włącz je w ustawieniach Informacji o aplikacji.',
    failedIosMessage:
      'Nie można automatycznie włączyć powiadomień. Włącz je w Ustawieniach → Vocably.',
    deniedAndroidMessage:
      'Nie można automatycznie włączyć powiadomień. Włącz je w ustawieniach Informacji o aplikacji.',
    deniedIosMessage:
      'Nie można automatycznie włączyć powiadomień. Włącz je w Ustawieniach → Vocably.',
    openSettings: 'Otwórz Ustawienia',
    enableReminders: 'Włącz przypomnienia',
    receiveAt: 'Godzina',
  },
  cardsNotifications: {
    allow: 'Zezwalaj na powiadomienia z fiszkami',
    description:
      'Każde powiadomienie pokazuje losową fiszkę. W powiadomieniach pojawiają się twoje {{languageName}} fiszki. Nowe fiszki są pokazywane w dniu dodania lub następnego dnia.',
    range: 'Od {{from}} do {{to}}',
    every1h: 'Co godzinę',
    every2h: 'Co 2 godziny',
    every3h: 'Co 3 godziny',
    every4h: 'Co 4 godziny',
    lastNoticeTitle: 'Fiszki się skończyły',
    lastNoticeBody:
      'Otwórz Vocably, aby dalej otrzymywać powiadomienia z fiszkami.',
    failedTitle: 'Nie udało się ustawić powiadomień z fiszkami',
    channelName: 'Fiszki',
  },
  study: {
    loading: 'Wczytywanie...',
    finish: 'Zakończ',
    takeOneMoreRound: 'Jeszcze jedna runda',
    cardUpdateFailedTitle: 'Błąd: nie udało się zaktualizować fiszki',
    cardUpdateNetworkError:
      'Twoja odpowiedź nie została zapisana z powodu utraty połączenia. Sesja zostanie zatrzymana i wznowiona od niezapisanej odpowiedzi.',
    cardUpdateTechnicalError:
      'Ups! Z powodu problemu technicznego nie można kontynuować sesji nauki. Spróbuj ponownie później.',
    exitStudySession: 'Zakończ sesję nauki',
    tapDot: {
      touch: 'Dotknij',
    },
    swipeGrade: {
      notYet: 'Jeszcze nie',
      almost: 'Prawie',
      gotIt: 'Mam to!',
    },
    arrangeByLetters: {
      clearAll: 'Wyczyść wszystko',
      showMeTheAnswer: 'Pokaż odpowiedź',
    },
    cardBack: {
      emptyCardMessage:
        'Ta fiszka nie ma tłumaczeń ani definicji. Edytuj tę fiszkę.',
    },
    multiChoice: {
      showCorrectAnswer: 'Pokaż poprawną odpowiedź',
    },
    reverseCardBack: {
      theAnswerIs: 'Odpowiedź to',
    },
    reverseCardFront: {
      examples_one: 'Przykład',
      examples_few: 'Przykłady',
      examples_many: 'Przykłady',
      examples_other: 'Przykłady',
    },
    motivationalQuotes: {
      '0': 'Wytrwałość to nie jeden długi bieg, lecz wiele krótkich biegów, jeden po drugim.',
      '1': 'Rzeka przecina skałę nie dzięki swojej sile, lecz dzięki wytrwałości.',
      '2': 'Wytrwałość sprawia, że rezultaty są nieuniknione.',
      '3': 'Cierpliwość i wytrwałość to klucze do wielkości.',
      '4': 'Każdy krok naprzód, nawet najmniejszy, to postęp.',
      '5': 'Wytrwałość zamienia marzenia w rzeczywistość; każdy wysiłek to ziarno sukcesu.',
      '6': 'Za każdym razem, gdy idziesz naprzód, dopisujesz sukces do swojej historii.',
      '7': 'Wierz w siebie — twoja wytrwałość to twoja supermoc.',
      '8': 'Sukces buduje się z cegieł wytrwałości, układanych jedna po drugiej.',
      '9': 'Świat sprzyja tym, którzy nigdy nie przestają iść naprzód.',
      '10': 'Energia, którą wkładasz dziś, napędza jutrzejszy sukces.',
      '11': 'Wytrwałość zamienia niemożliwe w nieuniknione.',
      '12': 'Każde poznane słowo przybliża cię do zrozumienia nowej kultury.',
      '13': 'Nauka języka to maraton, nie sprint. Świetnie ci idzie!',
      '14': 'Wytrwałość to sekretny składnik płynności. Tak trzymaj!',
      '15': 'Praktyka to klucz do sukcesu w nauce języków. Jesteś na dobrej drodze!',
      '16': 'Drugi język to nie tylko umiejętność, ale dar, który wciąż procentuje.',
      '17': 'Za każdym razem, gdy się uczysz, programujesz swój mózg na sukces.',
      '18': 'Osoba ucząca się języka to odkrywca świata w przebraniu.',
      '19': 'Każdy błąd popełniony podczas nauki to dowód, że się rozwijasz.',
      '20': 'Języki to klucze do świata; każde opanowane słowo otwiera nowe drzwi.',
      '21': 'Płynność to nie kwestia szybkości, lecz codziennej obecności i praktyki.',
      '22': 'Nowy język uczy nie tylko słów, ale też nowych sposobów myślenia.',
      '23': 'Małe, regularne wysiłki prowadzą do wielkich, zmieniających życie rezultatów w nauce języka.',
      '24': 'Nigdy nie pożałujesz czasu spędzonego na nauce języka — to inwestycja w siebie.',
      '25': 'Każdy nowy język dodaje nowy wymiar twojej tożsamości.',
      '26': 'Nawet jeśli dziś jest trudno, jutro twój wysiłek wywoła uśmiech na twojej twarzy.',
      '27': 'Droga do płynności to historia warta opowiedzenia — pisz ją dalej.',
    },
  },
  exportDeck: {
    title: 'Eksport: {{languageName}}',
    loadingCards: 'Wczytywanie fiszek...',
    advancedExportInfo:
      'Bardziej zaawansowany eksport jest dostępny w przeglądarce tylko dla zarejestrowanych użytkowników.',
    loginWithAccount: 'Zaloguj się na swoje konto',
    deprecatedCardsExcluded:
      'Niektóre fiszki zostały pominięte, ponieważ utworzono je za pomocą przestarzałego dostawcy słownika.',
    copyToClipboard: 'Kopiuj do schowka',
    copiedToClipboard: 'Skopiowano do schowka.',
  },
  loginModal: {
    syncAcrossDevices: 'Synchronizacja między urządzeniami',
    useBrowserExtensions: 'Rozszerzenia przeglądarki',
    importExportCsv: 'Import i eksport danych CSV',
  },
  loginForm: {
    screenTitle: 'Zaloguj się lub zarejestruj',
    bySigningInYouAgreeToOur: 'Logując się, akceptujesz',
    termsAndConditions: 'Regulamin',
    and: 'i',
    privacyPolicy: 'Politykę prywatności',
    or: 'lub',
    email: 'E-mail',
    password: 'Hasło',
    showPassword: 'Pokaż',
    hidePassword: 'Ukryj',
    continueWithGoogle: 'Kontynuuj z Google',
    continueWithApple: 'Kontynuuj z Apple',
    submit: 'Zaloguj się',
    forgotPassword: 'Nie pamiętasz hasła?',
    noAccount: 'Nie masz konta?',
    createAccount: 'Załóż konto',
    emailConfirmed: 'Twój e-mail został potwierdzony. Zaloguj się.',
  },
  signUp: {
    screenTitle: 'Załóż konto',
    submit: 'Załóż konto',
    haveAccount: 'Masz już konto?',
    signIn: 'Zaloguj się',
    byCreatingAccountYouAgreeToOur: 'Zakładając konto, akceptujesz',
  },
  verifyEmail: {
    screenTitle: 'Potwierdź swój e-mail',
    intro:
      'Kod potwierdzający został wysłany na adres {{email}}. Wpisz go poniżej, aby kontynuować.',
    code: 'Kod potwierdzający',
    submit: 'Potwierdź',
    resend: 'Wyślij nowy kod',
    resendIn: 'Wyślij nowy kod za {{seconds}} s',
    resent: 'Nowy kod jest już w drodze.',
    changeEmail: 'Użyj innego adresu e-mail',
  },
  forgotPassword: {
    screenTitle: 'Zresetuj hasło',
    intro:
      'Wpisz e-mail, którego używasz w Vocably, a wyślę ci kod do ustawienia nowego hasła.',
    submit: 'Wyślij kod',
    backToSignIn: 'Wróć do logowania',
  },
  resetPassword: {
    screenTitle: 'Ustaw nowe hasło',
    intro:
      'Jeśli istnieje konto dla {{email}}, kod resetujący jest już w drodze.',
    code: 'Kod resetujący',
    newPassword: 'Nowe hasło',
    submit: 'Zapisz i zaloguj się',
  },
  passwordRules: {
    minLength: 'Co najmniej 8 znaków',
    lowercase: 'Mała litera',
    uppercase: 'Wielka litera',
    digit: 'Cyfra',
    symbol: 'Symbol, np. ! lub ?',
  },
  authErrors: {
    invalidCredentials: 'Nieprawidłowy e-mail lub hasło.',
    userNotConfirmed: 'Najpierw potwierdź swój e-mail.',
    usernameExists: 'Konto z tym adresem e-mail już istnieje.',
    emailTakenGoogle:
      'Ten e-mail jest już używany przez konto logujące się przez Google. Kontynuuj z Google.',
    emailTakenApple:
      'Ten e-mail jest już używany przez konto logujące się przez Apple. Kontynuuj z Apple.',
    emailTakenGoogleOrApple:
      'Ten e-mail jest już używany przez konto logujące się przez Google lub Apple. Kontynuuj z jednym z nich.',
    emailTakenPassword:
      'Ten e-mail jest już używany przez konto z hasłem. Zaloguj się, podając e-mail i hasło.',
    invalidEmail: 'Wpisz prawidłowy adres e-mail.',
    codeMismatch: 'Ten kod jest nieprawidłowy. Sprawdź go i spróbuj ponownie.',
    codeExpired: 'Ten kod wygasł. Poproś o nowy.',
    tooManyAttempts:
      'Zbyt wiele prób. Odczekaj kilka minut i spróbuj ponownie.',
    invalidPassword: 'To hasło nie spełnia wymagań.',
    network: 'Nie można nawiązać połączenia. Sprawdź połączenie z internetem.',
    cancelled: 'Logowanie zostało anulowane.',
    unknown: 'Coś poszło nie tak. Spróbuj ponownie.',
  },
  languageScreen: {
    motherTongueQuestion: 'Jaki jest twój język ojczysty?',
    motherTongueHint: 'Wybierz język, którym mówisz płynnie.',
  },
  welcome: {
    formIntro: 'Na początek odpowiedz na kilka pytań.',
    questionStudyLanguage: 'Jakiego języka się uczysz?',
    multipleLanguagesHint:
      'Możesz uczyć się wielu języków. Na razie wybierz jeden, aby zacząć.',
    setup: 'Konfiguracja',
    previous: 'Wstecz',
    next: 'Dalej',
    skip: 'Pomiń',
    goToApp: 'Przejdź do aplikacji',
    slideCard: {
      looksUpWords: 'Vocably wyszukuje słowa i tworzy fiszki takie jak ta:',
      translatesWords: 'Vocably tłumaczy słowa i tworzy fiszki takie jak ta:',
      fallbackNote: 'Wiadomość od autora Vocably',
      fallbackBody:
        'Te przykładowe fiszki są niedokładne i mogą wprowadzać w błąd. Przepraszam za to. Pracuję nad dokładnymi przykładami dla osób, które uczą się języka {{sourceLang}} i mówią w języku {{targetLang}}.',
      saveFlashcardsBefore: 'Możesz zapisywać',
      saveFlashcardsAfter:
        'swoje fiszki i uczyć się ich metodą powtórek w odstępach.',
    },
    slideLookUp: {
      intro:
        'Widzisz lub słyszysz nowe słowo albo frazę <bold>{{sourceLanguage}}</bold>? Wyszukaj je i zapisz jako fiszkę!',
    },
    slideReverseTranslate: {
      intro:
        'Chcesz coś powiedzieć <bold>{{sourceLanguage}}</bold>, ale nie znasz słowa? Wyszukaj je <bold>{{targetLanguage}}</bold>.',
    },
    slideSelectToTranslate: {
      into_Safari:
        'Widzisz nowe słowo w Safari na telefonie? Wyszukaj je za pomocą <bold>rozszerzenia Vocably</bold>.',
      into_Android: 'Widzisz nowe słowo na ekranie urządzenia z Androidem?',
      androidStep1: 'Zaznacz słowo',
      androidStep2: 'Kliknij',
      androidStep3: 'Kliknij „Przetłumacz z Vocably”',
    },
    slideDesktopBrowser: {
      intro: 'Korzystasz z komputera? Zainstaluj rozszerzenie Vocably dla',
      or: 'lub',
      browserExtensionSuffix: 'i przeglądaj strony',
    },
  },
  languages: {
    loading: 'Wczytywanie języków...',
  },
  auth: {
    authenticating: 'Uwierzytelnianie...',
    sessionExpired: 'Twoja sesja wygasła.',
    signInAgain: 'Zaloguj się ponownie',
    anonymousUserError: {
      title: 'Nie można utworzyć anonimowego użytkownika',
      message:
        'Podczas tworzenia anonimowego użytkownika wystąpił krytyczny błąd.',
    },
  },
  tagMenu: {
    intro:
      'Tagi są jak grupy lub foldery, tylko lepsze. Naciśnij „Dodaj nowy tag”, aby zacząć.',
    addNewTag: 'Dodaj nowy tag',
    editTag: 'Edytuj: {{title}}',
    swipeLeftToEdit: 'Przesuń w lewo, aby edytować tag.',
    swipeRightToDelete:
      'Przesuń w prawo, aby usunąć tag. Twoje fiszki nie zostaną usunięte.',
    removeTagError: 'Wystąpił błąd podczas usuwania tagu. Spróbuj ponownie.',
    updateTagError:
      'Wystąpił błąd podczas aktualizowania tagu. Spróbuj ponownie.',
    add: 'Dodaj',
    newTagName: 'Nazwa nowego tagu',
  },
  cardForm: {
    wordOrPhrase: 'Słowo lub fraza',
    translation: 'Tłumaczenie',
    partOfSpeech: 'Część mowy',
    transcriptionIpa: 'Transkrypcja (IPA)',
    definition: 'Definicja',
    example: 'Przykład',
    relatedWords: 'Powiązane słowa',
    partsOfSpeech: {
      noun: 'rzeczownik',
      verb: 'czasownik',
      adjective: 'przymiotnik',
      adverb: 'przysłówek',
      phrase: 'fraza',
    },
  },
  discoverySurvey: {
    screenTitle: 'Ostatnie pytanie',
    question: 'Skąd wiesz o Vocably?',
    hint: 'Jedno dotknięcie i gotowe. To pomaga Vocably docierać do większej liczby osób takich jak ty.',
    whatIsIt: 'Co to takiego?',
    typePlaceholder: 'Wpisz tutaj',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Od znajomego',
      other: 'Inne',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Używaj Vocably jako tłumacza iOS i tłumacz zaznaczony tekst w dowolnej aplikacji.',
      aiCardGenerator: 'Generator fiszek AI',
      tipsHeader: 'Wskazówki',
      editCards: 'Edytowanie fiszek',
      groupCards: 'Grupowanie fiszek (w folderach)',
      importExportCsv: 'Import i eksport CSV',
      allCardsList: 'Wszystkie fiszki na jednej liście',
      androidTranslate:
        'Jak przetłumaczyć dowolny zaznaczony tekst w dowolnej aplikacji na telefonie.',
      iosTranslate:
        'Tłumacz dowolne słowo na dowolnej stronie dzięki rozszerzeniu Vocably dla Safari na iOS.',
      desktopExtension:
        'Używasz Chrome lub Safari na komputerze? Wypróbuj rozszerzenie Vocably.',
      grammarChecker: 'Sprawdzanie gramatyki',
      provideFeedback: 'Podziel się opinią',
      feedbackBody:
        'Brakuje ci jakiejś ważnej funkcji albo po prostu chcesz podzielić się ze mną opinią o Vocably? Chętnie się dowiem.',
      supportBody:
        'Chcesz pomóc w rozwoju Vocably? Każde z tych działań będzie ogromnym wsparciem dla tego projektu.',
      rate: 'Oceń aplikację w {{storeName}}',
      shareOnFacebook: 'Poleć aplikację znajomym na Facebooku',
      shareOnTwitter: 'Udostępnij aplikację na Twitterze/X',
    },
    howToEditCards: {
      title: 'Edytowanie fiszek',
      intro: 'Fiszki możesz edytować na trzy sposoby:',
      myCardsItem:
        '<bold>Ekran Moje fiszki</bold>: przesuń fiszkę w lewo, aby wyświetlić menu edycji.',
      studySessionItem:
        '<bold>Sesja nauki</bold>: dotknij przycisku „Edytuj” (<editIcon/>).',
      browserItem:
        '<bold>W przeglądarce</bold>: dodawaj i edytuj fiszki na stronie <link>vocably.pro</link>. Potrzebujesz do tego konta.',
    },
    howToGroupCards: {
      title: 'Grupowanie fiszek',
    },
    howToImportAndExport: {
      title: 'Import i eksport CSV',
      importCards: 'Importuj fiszki',
      importNote:
        '<alertIcon/> Import jest dostępny tylko dla zarejestrowanych użytkowników. Nastąpi przekierowanie na stronę internetową.',
      exportCards: 'Eksportuj fiszki: {{languageName}}',
    },
    iosTranslator: {
      title: 'Tłumacz iOS',
      intro:
        'Ustaw Vocably jako aplikację do tłumaczenia w iOS i sprawdzaj słowa w przeglądarce, Książkach, Mailu i nie tylko.',
      howItWorks: 'Jak to działa',
      step1:
        'Zaznacz słowo lub frazę w dowolnej aplikacji i stuknij <bold>{{translate}}</bold>.',
      step2:
        'Vocably otworzy się nad aplikacją z tłumaczeniem. Zapisz słowo jako fiszkę bez wychodzenia z aplikacji.',
      setUp: 'Konfiguracja',
      step3:
        'W Ustawieniach iOS otwórz <bold>{{path}}</bold> i wybierz <bold>Vocably</bold>.',
      openSettings: 'Otwórz Ustawienia',
      copy: 'Kopiuj',
      lookUp: 'Sprawdź',
      translate: 'Przetłumacz',
      apps: 'Aplikacje',
      defaultApps: 'Aplikacje domyślne',
      translation: 'Tłumaczenie',
    },
    howToViewStudyStatistics: {
      title: 'Wszystkie fiszki na jednej liście',
      intro:
        'Jeśli wolisz widzieć wszystkie fiszki na jednej liście, od najnowszych do najstarszych, przejdź do karty <myCards>Moje fiszki</myCards> i dotknij przycisku statystyk (<statisticsIcon/>).',
      backToPlan: 'Aby wrócić do planu nauki, dotknij przycisku ponownie.',
      randomSelection:
        'Gdy fiszki do nauki są wybierane losowo, przycisk statystyk jest niewidoczny, a fiszki są zawsze wyświetlane na jednej liście. Możesz to zmienić w <studySettings>Ustawieniach nauki</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Otwórz Vocably, aby się zalogować.',
      openVocably: 'Otwórz Vocably',
    },
    receivingText: 'Odbieranie tekstu...',
  },
  paymentSuccess: {
    title: 'Witaj w Premium',
    thankYou:
      'Dziękuję, że dajesz Vocably szansę. Twoje wsparcie wiele dla mnie znaczy.',
    rateButton: 'Oceń Vocably w {{storeName}}',
    feedbackBefore:
      'Jeśli czegoś ci brakuje lub coś ci się nie podoba, zawsze możesz dać mi znać na Discordzie, Telegramie lub',
    feedbackLink: 'bezpośrednio w aplikacji',
    feedbackAfter: '. Traktuję poważnie każdą opinię.',
    continue: 'Ucz się dalej',
  },
  requestFeedback: {
    question:
      'Tworzę Vocably w pojedynkę, a każda ocena pomaga mi dalej rozwijać ten projekt.',
    rateButton: 'Oceń Vocably w {{storeName}}',
    feedbackPrompt:
      'Masz pomysł albo czegoś ci brakuje? Czytam każdą wiadomość.',
    feedbackButton: 'Podziel się opinią',
    later: 'Później',
    neverAgain: 'Nie pytaj więcej',
  },
  cardDefinition: {
    relatedWords: 'Powiązane:',
    present: 'Czas teraźniejszy',
    past: 'Czas przeszły',
    plural: 'Liczba mnoga',
  },
  streak: {
    consecutiveDays_one: 'dzień z rzędu.',
    consecutiveDays_few: 'dni z rzędu.',
    consecutiveDays_many: 'dni z rzędu.',
    consecutiveDays_other: 'dnia z rzędu.',
    days: {
      '0': 'Nd',
      '1': 'Pn',
      '2': 'Wt',
      '3': 'Śr',
      '4': 'Cz',
      '5': 'Pt',
      '6': 'Sb',
    },
  },
  frequencyHint: {
    score: 'Wynik {{score}}/{{max}}',
    description_1:
      'To słowo spotkasz rzadko. Jego znajomość dodaje twojej mowie wyjątkowego uroku i sprawia, że się wyróżnia.',
    description_2: 'To słowo spotkasz od czasu do czasu. Warto się go nauczyć.',
    description_3:
      'To słowo należy do tych, które czytasz i słyszysz cały czas. Nauka od razu się opłaci.',
    premiumBadge: 'Premium',
    premium:
      'Częstotliwość słów to funkcja Premium. Użytkownicy darmowi mogą jej spróbować, a użytkownicy Premium widzą ją przy każdym wyszukanym słowie.',
    unavailable: 'Wynik częstotliwości jest ograniczony',
    unavailablePremium:
      'Częstotliwość słów to funkcja Premium i nie zawsze jest dostępna dla użytkowników darmowych. Przejdź na Premium, aby widzieć częstotliwość każdego wyszukanego słowa, zawsze i bez ograniczeń.',
    accessibilityHint: 'Pokazuje, co oznacza częstotliwość',
  },
  cardVote: {
    title: 'Oceń tę fiszkę, aby pomóc ulepszyć Vocably',
    description:
      'Czy ta fiszka jest dobrej jakości? Oceń ją kciukiem w górę lub w dół. Każdy głos pomaga ulepszać fiszki Vocably.',
    voteUp: 'Dobra fiszka',
    voteDown: 'Zła fiszka',
    accessibilityLabel: 'Oceń fiszkę',
  },
  translateExtension: {
    nothingSelected: 'Zaznacz słowo lub wyrażenie, aby je wyszukać.',
    replaceWithTranslation: 'Zastąp tłumaczeniem',
  },
  language: languageTranslations.pl,
};

export default translations;
