import { languageTranslations } from '@vocably/i18n';

const translations = {
  common: {
    reset: 'Reset',
    cancel: 'Cancel',
    delete: 'Delete',
    save: 'Save',
    done: 'Done',
    close: 'Close',
    back: 'Back',
    ok: 'OK',
    yes: 'Yes',
    no: 'No',
    error: 'Error',
    goBack: 'Go back',
    operationFailed: 'Unable to perform the operation.',
    signIn: 'Sign in',
    presentTenses: '(present: {{value}})',
    pastTenses: '(past: {{value}})',
    plural: '(plural: {{value}})',
    frequency_1: 'Rare word',
    frequency_2: 'Fairly common word',
    frequency_3: 'Common word',
    examples: 'Examples',
    lookUpWithVocably: 'Look Up with Vocably',
  },
  appLanguagePicker: {
    title: 'App language',
  },
  nav: {
    myCards: 'My cards',
    lookUp: 'Dictionary',
    tools: 'Tools',
    settings: 'Settings',
    studySettings: 'Study settings',
    editCard: 'Edit card',
    chatWithCard: 'Chat about the card',
    cardGenerator: 'Card generator',
    feedback: 'Feedback',
    createAccount: 'Create an account',
    previewStudyStep: 'Preview study step',
    exportDeck: 'Export cards',
  },
  settings: {
    notRegistered: 'Not registered yet.',
    streak: {
      current: 'Current streak',
      longest: 'Longest streak',
      studiedToday: 'You studied today',
      notStudiedToday: "You haven't studied today yet",
      studiedTodayHint: 'Come back tomorrow to extend your streak.',
      keepStreakHint: 'Study today to keep your streak going.',
      startStreakHint: 'Study today to start a new streak.',
      days_one: '{{count}} day',
      days_other: '{{count}} days',
    },
    createAccount: 'Create an account',
    appLanguage: 'App language: {{label}}',
    studySettings: 'Study settings',
    studyReminders: {
      title: 'Study reminders',
      body: 'Study reminders are sent once a day to remind you to review your <bold>{{languageName}}</bold> cards.',
      perLanguageHint:
        'Every language has its own reminder settings available in the "Edit language" screen.',
      unregisteredHint:
        'Study reminders are not available for unregistered users.',
    },
    feedback: {
      title: 'Provide feedback',
      body: 'Are you missing any crucial feature or simply want to share your opinion about Vocably with me? I would love to hear from you.',
    },
    signOut: 'Sign out',
    deleteAccount: {
      menuItem: 'Delete my account',
      title: 'Delete your account?',
      message: 'This operation cannot be undone.',
    },
    deleteData: {
      menuItem: 'Delete my data',
      title: 'Delete your data?',
      message: 'This operation cannot be undone.',
    },
    version: 'Version: {{version}}',
  },
  feedback: {
    thanksTitle: 'Thank you for your feedback.',
    thanksFollowUp: 'I will follow up with you via email shortly.',
    sendFailed:
      'Something went wrong. Your feedback has not been sent. Please try again or contact me via email at d@vocably.pro.',
    noEmailTitle: 'No email',
    noEmailMessage:
      'Please include an email address right in the message so I can get back to you with an answer.',
    send: 'Send',
    intro: 'Have questions or feature requests? Reach out anytime.',
    personalReply:
      'I will personally read your message and reply to you by email within a few days.',
    willReplyTo:
      "I'll reply to you at your email address <bold>{{email}}</bold>.",
    privateRelayNote:
      'It looks like you shared a private Apple email with me during registration, but no worries — it should work just fine.',
    provideEmail:
      'Please provide your email address so I can send a personal reply to your feedback.',
    messagePlaceholder: 'Type your message here',
  },
  error: {
    clearData: {
      title: 'Clear the app data?',
      message:
        'Clearing app data will permanently delete all progress for unregistered users. Proceed?',
    },
    tryAgain: 'Try again',
    tryHarder: 'Try harder!',
    clearAndSignOut: 'Clear the app data and sign out',
  },
  howToGroupCards: {
    intro: 'Grouping can be done with tags.',
    swipeLeft:
      'Swipe any existing card left and press the <tagPlusIcon /> button.',
    tapOnNew: 'Or press the <tagPlusIcon /> button on a newly added card.',
    studyByTag:
      'When at least one tag is created, press the <tagIcon /> icon on the Study button to study a selected tag or a group of selected tags.',
  },
  subscription: {
    loadingCustomerStatus: 'Loading customer status',
    goPremium: 'Go Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Next payment: {{date}}',
    validUntil: 'Valid until: {{date}}',
    manageSubscription: 'Manage your subscription',
    refreshHint:
      'It takes a couple of minutes for your changes to reflect in the app.',
    refresh: 'Refresh',
  },
  paidAccount: {
    youArePremium: 'You are a Premium user',
    why: 'Why?',
    iDontKnow: "I don't know.",
    possibleReasons: 'Possible reasons:',
    reasonEarlyUser: 'You are one of the first active users of Vocably',
    reasonILikeYou: 'I like you',
    enjoyPremium: 'Anyway, enjoy your Premium.',
    wantToHelp: 'Want to help this app? <rate>Rate it on {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Debug Menu',
    languageTransformations: 'Language Transformations',
    studyStreak: 'Study Streak',
    studyStreakTransformations: 'Study Streak Transformations',
    clearStorage: 'Clear storage data',
  },
  studySettings: {
    maxCardsPerSession: 'Maximum cards per study session',
    maxNewPerDay: 'Maximum new cards that can be picked up per day',
    pronounceExample: 'Pronounce an example sentence',
    pronounceExampleHint:
      'This option makes the app play a random example sentence when appropriate during the study session. The <icon /> option should be turned on — it is in the top-right corner of the Study screen.',
    randomize: 'Randomly select cards to study',
    randomizeHint:
      '<warningIcon /> Enabling this option is generally a <bold>bad idea</bold>. This option disables the smart study algorithm. People who disable the smart study algorithm eventually get frustrated with their study progress.',
    srsLink:
      'Read how Vocably uses the smart study algorithm to help you learn more words in a shorter time.',
  },
  studyFlow: {
    mf: 'Choose the correct translation (multichoice question)',
    sf: 'Recall the correct translation',
    mb: 'Choose the correct word or phrase (multichoice question)',
    ab: 'Arrange the correct word or phrase by letters',
    sb: 'Recall the correct word or phrase',
    default: 'New step',
    preview: 'Preview',
    premiumOnly: 'Available to premium users',
    upgradeToPremium: 'Upgrade to Premium',
    previewedTitle: 'Preview complete',
    previewedText: 'This is how the step works during study.',
    previewedPremiumText:
      'Upgrade to Premium to add this step to your studies.',
    previewTryAgain: 'Try again',
    previewClose: 'Close',
    heading: 'Study steps per card',
    rearrangeHintBefore: 'Use ',
    rearrangeHintAfter: ' to rearrange the steps.',
  },
  cardsLimit: {
    openVocablySettings: 'Open Vocably → Settings to upgrade.',
    upgradeToPremium: 'Upgrade to Premium',
    collectionHas_one:
      "Your collection has <bold>{{maxCards}}</bold> cards. You can now save <bold>{{count}} card per day.</bold> Premium users don't have this limit.",
    collectionHas_other:
      "Your collection has <bold>{{maxCards}}</bold> cards. You can now save <bold>{{count}} cards per day.</bold> Premium users don't have this limit.",
    collectionHasMoreThan_one:
      "Your collection has more than <bold>{{maxCards}}</bold> cards. You can now save <bold>{{count}} card per day.</bold> Premium users don't have this limit.",
    collectionHasMoreThan_other:
      "Your collection has more than <bold>{{maxCards}}</bold> cards. You can now save <bold>{{count}} cards per day.</bold> Premium users don't have this limit.",
  },
  chat: {
    thinking: 'Thinking...',
    errorOccurred: 'An error occurred. Please try again.',
    explain: 'Explain',
    examples: 'Examples',
    remember: 'Remember',
    explainMessage: 'Explain',
    examplesMessage: 'Provide several example sentences',
    rememberMessage: 'Help me remember this card',
    inputDisabled: 'This input is disabled now.',
    inputPlaceholder: 'Type your message here...',
    initialMessage:
      'Ask anything about <bold>{{source}}</bold>, or use one of the ready-made options:',
    initialMessageWithPartOfSpeech:
      'Ask anything about the {{partOfSpeech}} <bold>{{source}}</bold>, or use one of the ready-made options:',
  },
  dashboard: {
    loadingCards: 'Loading cards...',
    study: 'Study',
    studySelectedTags: 'Study selected tags',
    tagsLabel: 'Tags:',
    cardsWithNoTags: 'Cards with no tags',
    deleteCardFailedTitle: 'Error: Card deletion failed',
    deleteCardFailedMessage:
      'Oops! Something went wrong while attempting to delete the card. Please try again later.',
    searchPlaceholder: 'Search in your collection...',
    section: {
      today: 'Planned for today',
      expired: 'To catch up',
      notStarted: 'New',
      tomorrow: 'Tomorrow',
      future: 'Planned',
    },
    empty: {
      title: 'Your collection is ready for its first words',
      subtitle:
        'Every word you save here turns into a flashcard for your daily practice. Pick a way to start:',
      lookUpTitle: 'Look up a word',
      lookUpDescription:
        'Find any word or phrase in the AI-powered dictionary and save it in one tap.',
      generatorTitle: 'Generate cards with AI',
      generatorDescription:
        'Pick a topic and get a ready-made list of words to study.',
      stepFind: 'Find a word',
      stepSave: 'Save it as a card',
      stepRemember: 'Review it before you forget',
      noCardsForSearch: 'No cards found for <bold>{{searchText}}</bold>.',
      noCardsForTag:
        "You don't have any cards tagged with <bold>{{tagTitle}}</bold>.",
      noCardsForTags: 'No cards found for the selected tags.',
      curious: 'You are curious, and I like that about you.',
    },
    fewCards: {
      title_one: 'Only {{count}} card so far',
      title_other: 'Only {{count}} cards so far',
      message:
        'With so few cards, Vocably has little to work with, and you will hardly feel the difference. Spaced repetition shines when your collection keeps growing.',
      habit:
        'Make it a habit: every new word you meet goes straight into Vocably.',
      lookUpTitle: 'Met a new word? Look it up',
      lookUpDescription:
        'Open the dictionary every time you discover a word and save it in one tap.',
      generatorTitle: 'Generate a batch of cards',
      generatorDescription:
        'Pick a topic and add a dozen useful words at once.',
      iosTranslatorTitle: 'Make Vocably your default translator',
      iosTranslatorDescription:
        'Translate any text you select on the screen and save it as a card.',
      safariTitle: 'Translate right in Safari',
      safariDescription:
        'Turn on the Vocably extension and save words while you read any website.',
      androidTitle: 'Translate in any app',
      androidDescription:
        'Select a word in your browser, open the menu and choose "Translate with Vocably".',
    },
    mayBeStudiedIn_one: 'May be studied in {{count}} minute.',
    mayBeStudiedIn_other: 'May be studied in {{count}} minutes.',
    dueDate: {
      tomorrow: 'tomorrow',
      inDays_one: 'in {{count}} day',
      inDays_other: 'in {{count}} days',
    },
  },
  deck: {
    editDeckTitle: 'Edit {{languageName}}',
    studyRemindersTitle: 'Study reminders for {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Error: Card update failed',
    updateFailedMessage:
      'Oops! Something went wrong while attempting to update the card. Please try again.',
    deletePrompt: {
      title: 'Delete this card?',
      message: 'This operation cannot be undone.',
    },
    unableToDelete: 'Unable to delete the card. Please try again.',
    deletingCard: 'Deleting card...',
    resetPrompt: {
      title: 'Reset study progress?',
      message: 'This operation cannot be undone.',
      confirm: 'Reset',
    },
    unableToReset: 'Unable to reset study progress. Please try again.',
    addOrRemoveTags: 'Add or remove card tags (folders)',
    resetStudyProgress: 'Reset study progress',
    rawCardData: 'Raw card data',
    reviewSchedule: {
      nextReview: 'Next review',
      today: 'today',
      showIn: 'Show in',
      // The day options (10, 30, 60, 90) all take the same plural form
      days: 'days',
      prompt: {
        title: 'Show this card in {{count}} days?',
        message: 'Next review: {{date}}\nThis operation cannot be undone.',
        confirm: 'Reschedule',
      },
      unableToReschedule: 'Unable to reschedule the card. Please try again.',
    },
  },
  editDeck: {
    studySettings: 'Study settings',
    exportDeck: 'Export language',
    studyReminders: 'Study reminders',
    studyRemindersUnregisteredHint:
      'Study reminders are temporarily disabled for unregistered users.',
    hideDefinitions: 'Hide definitions',
    hideDefinitionsHint:
      'The app will make an attempt to show less definitions in My cards and during the study.',
    deckContainsCards_one: 'You have {{count}} card.',
    deckContainsCards_other: 'You have {{count}} cards.',
    deleteDeck: 'Delete this language',
    deleteDeckPrompt: {
      title: 'Delete {{languageName}}?',
      message: 'This operation cannot be undone.',
    },
    deleteDeckError: {
      title: 'Error: Trouble deleting language',
      message:
        'Oops! Something went wrong while attempting to delete the language. Please try again later.',
    },
  },
  generateCards: {
    loadingPreset: 'Loading translation preset...',
    errorUnable: 'Unable to generate cards. Please try again.',
    intro:
      'Name a topic and Vocably will turn it into flashcards in seconds, from kitchen vocabulary to verbs that refuse to follow the rules.',
    experimental:
      'This feature is new. If something could be better, <feedback>send me a message</feedback>.',
    examplesToTry: 'Not sure where to start? Try one of these:',
    exampleIrregularVerbs: 'irregular verbs',
    exampleAnimals: 'animals',
    examplePopularIdioms: 'popular idioms',
    placeholder: 'Just anything...',
    generating: 'Generating cards...',
    followingWillBeGenerated: 'The following cards will be generated:',
  },
  languageSelector: {
    addNewLanguage: 'Add new language',
    popularLanguages: 'Popular languages',
    selected: 'Selected',
    availableLanguages: 'Available languages',
    select: 'Select',
    studyLanguage: 'Study Language',
    yourLanguages: 'Your languages',
    deviceLanguage: 'Device language',
    preferredLanguages: 'Preferred languages',
    motherTongue: 'Mother Tongue',
    preferred: 'Popular languages',
    search: 'Search...',
  },
  lookUp: {
    loadingPreset: 'Loading translation preset...',
    lookUpFailedTitle: 'Error: Look up failed',
    lookUpFailedMessage:
      'Oops! Something went wrong while attempting to look up. Please try again later.',
    searchPlaceholder: 'Any word in any language',
    lookingForCollections: 'Looking for card collections?',
    tryAiGenerator: 'Try the AI card generator',
    questionsOrSuggestions: 'Questions or suggestions?',
    connectOnTelegram: 'Connect on Telegram',
    joinDiscord: 'Join Discord',
    sendMessage: 'Send a message',
    conductingAnalysis: 'Conducting further analysis...',
    explanationTitle: 'Explanation',
    selectLanguageLearning: "Select the language you're learning.",
    selectMotherTongue: 'Select your mother tongue',
    searchHintForExample: 'For example:',
    searchHintOr: 'or',
    historyTitle: 'Recent searches',
    removeHistoryItem: 'Remove from history',
  },
  notifications: {
    checking: 'Checking...',
    loadingPreset: 'Loading preset...',
    loadFailed: {
      sorry: "I'm very sorry.",
      cannotLoad: "The system can't load the study reminder status.",
      informed: 'I have already been informed about it.',
      tryAgain: 'Please try again later.',
    },
    enabledFor: 'Enabled for {{languageString}}',
    remindersDescription:
      'Study reminders are sent once a day to remind you to review your {{languageName}} cards.',
    failedTitle: 'Study reminders failed',
    failedAndroidMessage:
      "Notifications can't be set automatically. Please enable them in the App Info settings.",
    failedIosMessage:
      "Notifications can't be set automatically. Please enable them in Settings → Vocably.",
    deniedAndroidMessage:
      "Notifications can't be set automatically. Please enable them in the App Info settings.",
    deniedIosMessage:
      "Notifications can't be set automatically. Please enable them in Settings → Vocably.",
    openSettings: 'Open Settings',
    enableReminders: 'Enable reminders',
    receiveAt: 'Time',
  },
  cardsNotifications: {
    allow: 'Allow cards notifications',
    description:
      'Each notification shows a random card from your {{languageName}} cards. New cards appear on the day you add them or the next day.',
    range: 'From {{from}} to {{to}}',
    every1h: 'Every hour',
    every2h: 'Every 2 hours',
    every3h: 'Every 3 hours',
    every4h: 'Every 4 hours',
    lastNoticeTitle: 'Keep the cards coming',
    lastNoticeBody:
      'Open Vocably to continue receiving notifications with your cards.',
    failedTitle: 'Cards notifications failed',
    channelName: 'Cards',
  },
  study: {
    loading: 'Loading...',
    finish: 'Finish',
    takeOneMoreRound: 'Take one more round',
    cardUpdateFailedTitle: 'Error: Card update failed',
    cardUpdateNetworkError:
      "Your answer wasn't saved due to a lost connection. The session will stop and resume from the failed answer.",
    cardUpdateTechnicalError:
      'Oops! Unable to continue the study session due to a technical issue. Please try again later.',
    exitStudySession: 'Exit study session',
    tapDot: {
      touch: 'Touch',
    },
    swipeGrade: {
      notYet: 'Not yet',
      almost: 'Almost',
      gotIt: 'Got it!',
    },
    arrangeByLetters: {
      clearAll: 'Clear all',
      showMeTheAnswer: 'Show me the answer',
    },
    cardBack: {
      emptyCardMessage:
        'This card has no translations or definitions. Edit this card.',
    },
    multiChoice: {
      showCorrectAnswer: 'Show the correct answer',
    },
    reverseCardBack: {
      theAnswerIs: 'The answer is',
    },
    reverseCardFront: {
      examples_one: 'Example',
      examples_other: 'Examples',
    },
    motivationalQuotes: {
      '0': 'Perseverance is not a long race; it is many short races one after the other.',
      '1': 'A river cuts through rock not because of its power, but because of its persistence.',
      '2': 'Persistence guarantees that results are inevitable.',
      '3': 'Patience and persistence are the keys to unlocking greatness.',
      '4': 'Every step forward, no matter how small, is progress.',
      '5': 'Persistence turns dreams into reality; every effort is a seed for success.',
      '6': 'Every time you push forward, you rewrite your story to include success.',
      '7': 'Keep believing in yourself — your persistence is your superpower.',
      '8': 'Success is built on the bricks of persistence, laid one by one.',
      '9': 'The universe moves for those who never stop moving forward.',
      '10': 'The energy you put in today fuels the success of tomorrow.',
      '11': 'Persistence transforms the impossible into the inevitable.',
      '12': 'Each word you learn brings you closer to understanding a new culture.',
      '13': "Language learning is a marathon, not a sprint. You're doing great!",
      '14': 'Persistence is the secret ingredient in becoming fluent. Keep going!',
      '15': 'Practice is the key to success in language learning. You are on the right track!',
      '16': 'A second language is not just a skill, but a gift that keeps giving.',
      '17': "Each time you study, you're rewriting your brain for success.",
      '18': 'A language learner is a world explorer in disguise.',
      '19': "Every mistake you make while learning is proof that you're growing.",
      '20': 'Languages are the keys to the world; every word you master unlocks new doors.',
      '21': "Fluency is not about speed; it's about showing up and practicing every day.",
      '22': "A new language doesn't just teach you words; it teaches you new ways of thinking.",
      '23': 'Small, consistent efforts lead to big, life-changing results in language learning.',
      '24': "You'll never regret the time you spend learning a language — it's an investment in yourself.",
      '25': 'Every language you learn adds a new dimension to your identity.',
      '26': 'Even if it feels hard today, tomorrow your efforts will make you smile.',
      '27': 'The journey to fluency is a story worth telling — keep writing it.',
    },
  },
  exportDeck: {
    title: 'Export {{languageName}}',
    loadingCards: 'Loading cards...',
    advancedExportInfo:
      'More advanced export functionality is available in the web browser only for registered users.',
    loginWithAccount: 'Login with your account',
    deprecatedCardsExcluded:
      'Some cards were excluded because they were created with a deprecated dictionary provider.',
    copyToClipboard: 'Copy to Clipboard',
    copiedToClipboard: 'Copied to clipboard.',
  },
  loginModal: {
    syncAcrossDevices: 'Synchronize across devices',
    useBrowserExtensions: 'Use browser extensions',
    importExportCsv: 'Import and export CSV data',
  },
  loginForm: {
    screenTitle: 'Sign in or Register',
    bySigningInYouAgreeToOur: 'By signing in, you agree to our',
    termsAndConditions: 'Terms and Conditions',
    and: 'and',
    privacyPolicy: 'Privacy Policy',
    or: 'or',
    email: 'Email',
    password: 'Password',
    showPassword: 'Show',
    hidePassword: 'Hide',
    continueWithGoogle: 'Continue with Google',
    continueWithApple: 'Continue with Apple',
    submit: 'Sign in',
    forgotPassword: 'Forgot password?',
    noAccount: "Don't have an account?",
    createAccount: 'Create an account',
    emailConfirmed: 'Your email is confirmed. Please sign in.',
  },
  signUp: {
    screenTitle: 'Create an account',
    submit: 'Create account',
    haveAccount: 'Already have an account?',
    signIn: 'Sign in',
    byCreatingAccountYouAgreeToOur: 'By creating an account, you agree to our',
  },
  verifyEmail: {
    screenTitle: 'Confirm your email',
    intro:
      'I sent a confirmation code to {{email}}. Enter it below to continue.',
    code: 'Confirmation code',
    submit: 'Confirm',
    resend: 'Send a new code',
    resendIn: 'Send a new code in {{seconds}}s',
    resent: 'A new code is on its way.',
    changeEmail: 'Use a different email',
  },
  forgotPassword: {
    screenTitle: 'Reset your password',
    intro:
      "Enter the email you use for Vocably and I'll send you a code to choose a new password.",
    submit: 'Send code',
    backToSignIn: 'Back to sign in',
  },
  resetPassword: {
    screenTitle: 'Choose a new password',
    intro: 'If there is an account for {{email}}, a reset code is on its way.',
    code: 'Reset code',
    newPassword: 'New password',
    submit: 'Save and sign in',
  },
  passwordRules: {
    minLength: 'At least 8 characters',
    lowercase: 'A lowercase letter',
    uppercase: 'An uppercase letter',
    digit: 'A number',
    symbol: 'A symbol, such as ! or ?',
  },
  authErrors: {
    invalidCredentials: 'The email or password is incorrect.',
    userNotConfirmed: 'Please confirm your email first.',
    usernameExists: 'An account with this email already exists.',
    emailTakenGoogle:
      'This email is already used by an account that signs in with Google. Please continue with Google.',
    emailTakenApple:
      'This email is already used by an account that signs in with Apple. Please continue with Apple.',
    emailTakenGoogleOrApple:
      'This email is already used by an account that signs in with Google or Apple. Please continue with one of them.',
    emailTakenPassword:
      'This email is already used by an account with a password. Please sign in with your email and password.',
    invalidEmail: 'Please enter a valid email address.',
    codeMismatch: "That code isn't right. Please check it and try again.",
    codeExpired: 'That code has expired. Please request a new one.',
    tooManyAttempts:
      'Too many attempts. Please wait a few minutes and try again.',
    invalidPassword: "This password doesn't meet the requirements.",
    network: 'Unable to connect. Please check your internet connection.',
    cancelled: 'Sign-in was cancelled.',
    unknown: 'Something went wrong. Please try again.',
  },
  languageScreen: {
    motherTongueQuestion: 'What is your mother tongue?',
    motherTongueHint: 'Select the language you can speak fluently.',
  },
  welcome: {
    formIntro: 'To get started, please answer a few questions.',
    questionStudyLanguage: 'What language do you study?',
    multipleLanguagesHint:
      'You can learn multiple languages. For now, just pick one to get started.',
    setup: 'Setup',
    previous: 'Previous',
    next: 'Next',
    skip: 'Skip',
    goToApp: 'Go to the app',
    slideCard: {
      looksUpWords:
        'Vocably looks up words and makes flashcards like this one:',
      translatesWords:
        'Vocably translates words and makes flashcards like this one:',
      fallbackNote: 'Note from the author of Vocably',
      fallbackBody:
        "These card samples are inaccurate and confusing. I apologize for that. I'm working on accurate examples for onboarding users who study {{sourceLang}} and speak {{targetLang}}.",
      saveFlashcardsBefore: 'You can save',
      saveFlashcardsAfter:
        'your flashcards and study them with the spaced repetition system.',
    },
    slideLookUp: {
      intro:
        'Do you see or hear a new word or phrase in <bold>{{sourceLanguage}}</bold>? Look it up and save it as a flashcard!',
    },
    slideReverseTranslate: {
      intro:
        "Do you want to say something in <bold>{{sourceLanguage}}</bold> but don't know the word? Look it up in <bold>{{targetLanguage}}</bold>.",
    },
    slideSelectToTranslate: {
      into_Safari:
        'Do you see a new word in Mobile Safari? Look it up with the <bold>Vocably extension</bold>.',
      into_Android:
        'Do you see a new word on the screen of your Android device?',
      androidStep1: 'Select the word',
      androidStep2: 'Click',
      androidStep3: 'Click "Translate with Vocably"',
    },
    slideDesktopBrowser: {
      intro: 'Do you use a desktop computer? Install',
      or: 'or',
      browserExtensionSuffix: 'browser extension to surf the web in',
    },
  },
  languages: {
    loading: 'Loading languages...',
  },
  auth: {
    authenticating: 'Authenticating...',
    sessionExpired: 'Your authentication session is expired.',
    signInAgain: 'Sign in again',
    anonymousUserError: {
      title: 'Unable to create anonymous user',
      message: 'A critical error while creating an anonymous user occurred.',
    },
  },
  tagMenu: {
    intro:
      'Tags are like groups, or folders, but better. Press "Add new tag" to begin.',
    addNewTag: 'Add new tag',
    editTag: 'Edit {{title}}',
    swipeLeftToEdit: 'Swipe left to edit the tag.',
    swipeRightToDelete:
      'Swipe right to delete the tag. Your cards will not be deleted.',
    removeTagError:
      'An error occurred while removing the tag. Please try again.',
    updateTagError:
      'An error occurred while updating the tag. Please try again.',
    add: 'Add',
    newTagName: 'New tag name',
  },
  cardForm: {
    wordOrPhrase: 'Word or phrase',
    translation: 'Translation',
    partOfSpeech: 'Part of Speech',
    transcriptionIpa: 'Transcription (IPA)',
    definition: 'Definition',
    example: 'Example',
    relatedWords: 'Related words',
    partsOfSpeech: {
      noun: 'noun',
      verb: 'verb',
      adjective: 'adjective',
      adverb: 'adverb',
      phrase: 'phrase',
    },
  },
  discoverySurvey: {
    screenTitle: 'Last question',
    question: 'How did you hear about Vocably?',
    hint: "One tap and you're in. It helps Vocably reach more users like you.",
    whatIsIt: 'What is it?',
    typePlaceholder: 'Type here',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'From a friend',
      other: 'Other',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Use Vocably as the iOS translator: translate selected text in any app.',
      aiCardGenerator: 'AI card generator',
      tipsHeader: 'Tips',
      editCards: 'Edit cards',
      groupCards: 'Group cards (in folders)',
      importExportCsv: 'Import and export CSV',
      allCardsList: 'All cards in one list',
      androidTranslate:
        'How to translate any selected text in any app on your mobile.',
      iosTranslate:
        'Translate any word on any website with Vocably iOS Safari Extension.',
      desktopExtension:
        'Are you using Chrome or Safari on your computer? Try the Vocably extension.',
      grammarChecker: 'Grammar checker',
      provideFeedback: 'Provide feedback',
      feedbackBody:
        'Are you missing any crucial feature or simply want to share your opinion about Vocably with me? I would love to hear from you.',
      supportBody:
        'Want to help Vocably grow? Any of these actions would make an incredible difference for this project.',
      rate: 'Rate the app on {{storeName}}',
      shareOnFacebook: 'Share the app with your friends on Facebook',
      shareOnTwitter: 'Share the app on Twitter/X',
    },
    howToEditCards: {
      title: 'Edit cards',
      intro: 'You can edit cards in three ways:',
      myCardsItem:
        '<bold>My cards screen</bold>: Swipe a card left to reveal the edit menu.',
      studySessionItem:
        '<bold>Study session</bold>: Tap the "Edit" (<editIcon/>) button.',
      browserItem:
        '<bold>In the browser</bold>: Add and edit cards at <link>vocably.pro</link>. You need an account for this.',
    },
    howToGroupCards: {
      title: 'Group cards',
    },
    howToImportAndExport: {
      title: 'Import and export CSV',
      importCards: 'Import cards',
      importNote:
        '<alertIcon/> Import is available only for registered users. You will be redirected to the website.',
      exportCards: 'Export your {{languageName}} cards',
    },
    iosTranslator: {
      title: 'iOS translator',
      intro:
        'Make Vocably the translation app of iOS and look up words in your browser, Books, Mail and more.',
      howItWorks: 'How it works',
      step1:
        'Select a word or a phrase in any app and tap <bold>{{translate}}</bold>.',
      step2:
        'Vocably opens on top of the app with the translation. Save the word as a card without leaving the app.',
      setUp: 'Set up',
      step3:
        'In iOS Settings, open <bold>{{path}}</bold> and choose <bold>Vocably</bold>.',
      openSettings: 'Open Settings',
      copy: 'Copy',
      lookUp: 'Look Up',
      translate: 'Translate',
      apps: 'Apps',
      defaultApps: 'Default Apps',
      translation: 'Translation',
    },
    howToViewStudyStatistics: {
      title: 'All cards in one list',
      intro:
        'If you prefer to see all your cards in one list, from newest to oldest, go to <myCards>My cards</myCards> and tap the statistics button (<statisticsIcon/>).',
      backToPlan: 'To return to the study plan, tap the button again.',
      randomSelection:
        'When cards for study are selected randomly, there is no statistics button and the cards are always shown in one list. You can change this in <studySettings>Study settings</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Open Vocably to sign in.',
      openVocably: 'Open Vocably',
    },
    receivingText: 'Receiving the text...',
  },
  paymentSuccess: {
    title: 'Welcome to Premium',
    thankYou:
      'Thank you for giving Vocably a chance. Your support means a lot to me.',
    rateButton: 'Rate Vocably on {{storeName}}',
    feedbackBefore:
      "If you are missing or don't like anything, you can always let me know in Discord, Telegram, or",
    feedbackLink: 'right in the app',
    feedbackAfter: '. I take every feedback seriously.',
    continue: 'Keep learning',
  },
  requestFeedback: {
    question:
      'I build Vocably on my own, and every rating helps me take it further.',
    rateButton: 'Rate Vocably on {{storeName}}',
    feedbackPrompt: 'Got an idea, or missing something? I read every message.',
    feedbackButton: 'Share your feedback',
    later: 'Later',
    neverAgain: "Don't ask again",
  },
  cardDefinition: {
    relatedWords: 'Related:',
    present: 'Present tense',
    past: 'Past tense',
    plural: 'Plural form',
  },
  streak: {
    consecutiveDays_one: 'consecutive day.',
    consecutiveDays_other: 'consecutive days.',
    days: {
      '0': 'Sun',
      '1': 'Mon',
      '2': 'Tue',
      '3': 'Wed',
      '4': 'Thu',
      '5': 'Fri',
      '6': 'Sat',
    },
  },
  frequencyHint: {
    score: 'Score {{score}}/{{max}}',
    description_1:
      'You will rarely come across this word. Knowing it adds a special charm to your speech and makes it stand out.',
    description_2:
      'You will meet this word from time to time. It is worth learning it.',
    description_3:
      'This word is among those you read and hear all the time. Learning it pays off right away.',
    premiumBadge: 'Premium',
    premium:
      'Word frequency is a Premium feature. Free users get a taste of it, while Premium users see it for every word they look up.',
    unavailable: 'The frequency score is limited',
    unavailablePremium:
      'Word frequency is a Premium feature and is not always available to free users. Upgrade to Premium to see the frequency of every word you look up, any time, without limits.',
    accessibilityHint: 'Shows what the frequency means',
  },
  cardVote: {
    title: 'Rate this card to help improve Vocably',
    description:
      'Is this card of good quality? Rate it with a thumbs up or a thumbs down. Every vote helps make Vocably cards better.',
    voteUp: 'Good card',
    voteDown: 'Bad card',
    accessibilityLabel: 'Rate the card',
  },
  translateExtension: {
    nothingSelected: 'Select a word or a phrase to look it up.',
    replaceWithTranslation: 'Replace with translation',
  },
  language: languageTranslations.en,
};

export default translations;
