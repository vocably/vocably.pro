import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Reiniciar',
    cancel: 'Cancelar',
    delete: 'Eliminar',
    save: 'Guardar',
    done: 'Listo',
    close: 'Cerrar',
    back: 'Atrás',
    ok: 'OK',
    yes: 'Sí',
    no: 'No',
    error: 'Error',
    goBack: 'Volver',
    operationFailed: 'No se pudo realizar la operación.',
    signIn: 'Iniciar sesión',
    presentTenses: '(presente: {{value}})',
    pastTenses: '(pasado: {{value}})',
    plural: '(plural: {{value}})',
    frequency_1: 'Palabra poco común',
    frequency_2: 'Palabra bastante común',
    frequency_3: 'Palabra común',
    examples: 'Ejemplos',
    lookUpWithVocably: 'Traducir con Vocably',
  },
  appLanguagePicker: {
    title: 'Idioma de la app',
  },
  nav: {
    myCards: 'Mis tarjetas',
    lookUp: 'Diccionario',
    tools: 'Herramientas',
    settings: 'Ajustes',
    studySettings: 'Ajustes de estudio',
    editCard: 'Editar tarjeta',
    chatWithCard: 'Chat sobre la tarjeta',
    cardGenerator: 'Generador de tarjetas',
    feedback: 'Comentarios',
    createAccount: 'Crear cuenta',
    previewStudyStep: 'Vista previa del paso',
    exportDeck: 'Exportar tarjetas',
  },
  settings: {
    notRegistered: 'Aún no estás registrado.',
    streak: {
      current: 'Racha actual',
      longest: 'Racha más larga',
      studiedToday: 'Hoy ya has estudiado',
      notStudiedToday: 'Hoy aún no has estudiado',
      studiedTodayHint: 'Vuelve mañana para alargar tu racha.',
      keepStreakHint: 'Estudia hoy para mantener tu racha.',
      startStreakHint: 'Estudia hoy para empezar una nueva racha.',
      days_one: '{{count}} día',
      days_other: '{{count}} días',
    },
    createAccount: 'Crear cuenta',
    appLanguage: 'Idioma de la app: {{label}}',
    studySettings: 'Ajustes de estudio',
    studyReminders: {
      title: 'Recordatorios de estudio',
      body: 'Los recordatorios de estudio se envían una vez al día para que repases tus tarjetas de <bold>{{languageName}}</bold>.',
      perLanguageHint:
        'Cada idioma tiene sus propios ajustes de recordatorio, disponibles en la pantalla «Editar idioma».',
      unregisteredHint:
        'Los recordatorios de estudio no están disponibles para usuarios no registrados.',
    },
    feedback: {
      title: 'Enviar comentarios',
      body: '¿Te falta alguna función importante o simplemente quieres compartir tu opinión sobre Vocably? Me encantará leerte.',
    },
    signOut: 'Cerrar sesión',
    deleteAccount: {
      menuItem: 'Eliminar mi cuenta',
      title: '¿Eliminar tu cuenta?',
      message: 'Esta acción no se puede deshacer.',
    },
    deleteData: {
      menuItem: 'Eliminar mis datos',
      title: '¿Eliminar tus datos?',
      message: 'Esta acción no se puede deshacer.',
    },
    version: 'Versión: {{version}}',
  },
  feedback: {
    thanksTitle: 'Gracias por tus comentarios.',
    thanksFollowUp: 'Te escribiré por correo electrónico en breve.',
    sendFailed:
      'Algo salió mal. Tus comentarios no se han enviado. Inténtalo de nuevo o escríbeme a d@vocably.pro.',
    noEmailTitle: 'Sin correo',
    noEmailMessage:
      'Por favor, incluye tu dirección de correo en el mensaje para que pueda responderte.',
    send: 'Enviar',
    intro: '¿Tienes preguntas o sugerencias? Escríbeme cuando quieras.',
    personalReply:
      'Leeré tu mensaje personalmente y te responderé por correo en unos días.',
    willReplyTo: 'Te responderé a <bold>{{email}}</bold>.',
    privateRelayNote:
      'Parece que compartiste un correo privado de Apple al registrarte, pero tranquilo, debería funcionar bien.',
    provideEmail:
      'Por favor, indica tu correo electrónico para que pueda enviarte una respuesta personal.',
    messagePlaceholder: 'Escribe tu mensaje aquí',
  },
  error: {
    clearData: {
      title: '¿Borrar los datos de la app?',
      message:
        'Borrar los datos eliminará permanentemente todo el progreso de los usuarios no registrados. ¿Continuar?',
    },
    tryAgain: 'Intentar de nuevo',
    tryHarder: '¡Esfuérzate más!',
    clearAndSignOut: 'Borrar los datos y cerrar sesión',
  },
  howToGroupCards: {
    intro: 'Puedes agrupar tarjetas con etiquetas.',
    swipeLeft:
      'Desliza cualquier tarjeta hacia la izquierda y pulsa el botón <tagPlusIcon />.',
    tapOnNew: 'O pulsa el botón <tagPlusIcon /> en una tarjeta recién añadida.',
    studyByTag:
      'Cuando haya al menos una etiqueta, pulsa el icono <tagIcon /> del botón Estudiar para estudiar una etiqueta o un grupo de ellas.',
  },
  subscription: {
    loadingCustomerStatus: 'Cargando estado del cliente',
    goPremium: 'Hazte Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Próximo pago: {{date}}',
    validUntil: 'Válido hasta: {{date}}',
    manageSubscription: 'Gestionar la suscripción',
    refreshHint:
      'Los cambios pueden tardar unos minutos en reflejarse en la app.',
    refresh: 'Actualizar',
  },
  paidAccount: {
    youArePremium: 'Eres usuario Premium',
    why: '¿Por qué?',
    iDontKnow: 'No lo sé.',
    possibleReasons: 'Posibles razones:',
    reasonEarlyUser: 'Eres uno de los primeros usuarios activos de Vocably',
    reasonILikeYou: 'Me caes bien',
    enjoyPremium: 'En cualquier caso, disfruta de Premium.',
    wantToHelp:
      '¿Quieres ayudar a esta app? <rate>Valórala en {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Menú de depuración',
    languageTransformations: 'Transformaciones de idioma',
    studyStreak: 'Racha de estudio',
    studyStreakTransformations: 'Transformaciones de la racha de estudio',
    clearStorage: 'Borrar datos almacenados',
  },
  studySettings: {
    maxCardsPerSession: 'Máximo de tarjetas por sesión de estudio',
    maxNewPerDay: 'Máximo de tarjetas nuevas que se pueden tomar al día',
    pronounceExample: 'Pronunciar una frase de ejemplo',
    pronounceExampleHint:
      'Esta opción hace que la app reproduzca una frase de ejemplo aleatoria cuando corresponda durante la sesión. La opción <icon /> debe estar activada — está en la esquina superior derecha de la pantalla de Estudio.',
    randomize: 'Seleccionar tarjetas para estudiar al azar',
    randomizeHint:
      '<warningIcon /> Activar esta opción suele ser una <bold>mala idea</bold>. Desactiva el algoritmo inteligente de estudio. Quienes lo desactivan acaban frustrados con su progreso.',
    srsLink:
      'Lee cómo Vocably utiliza el algoritmo inteligente de estudio para ayudarte a aprender más palabras en menos tiempo.',
  },
  studyFlow: {
    mf: 'Elige la traducción correcta (pregunta de opción múltiple)',
    sf: 'Recuerda la traducción correcta',
    mb: 'Elige la palabra o frase correcta (pregunta de opción múltiple)',
    ab: 'Ordena la palabra o frase correcta por letras',
    sb: 'Recuerda la palabra o frase correcta',
    default: 'Nuevo paso',
    preview: 'Vista previa',
    premiumOnly: 'Disponible para usuarios Premium',
    upgradeToPremium: 'Pasar a Premium',
    previewedTitle: 'Vista previa completada',
    previewedText: 'Así funciona este paso durante el estudio.',
    previewedPremiumText:
      'Pasa a Premium para añadir este paso a tus estudios.',
    previewTryAgain: 'Intentar de nuevo',
    previewClose: 'Cerrar',
    heading: 'Pasos de estudio por tarjeta',
    rearrangeHintBefore: 'Usa ',
    rearrangeHintAfter: ' para reordenar los pasos.',
  },
  cardsLimit: {
    openVocablySettings: 'Abre Vocably → Ajustes para mejorar tu plan.',
    upgradeToPremium: 'Pasar a Premium',
    collectionHas_one:
      'Tu colección tiene <bold>{{maxCards}}</bold> tarjetas. Ahora puedes guardar <bold>{{count}} tarjeta al día.</bold> Los usuarios Premium no tienen este límite.',
    collectionHas_other:
      'Tu colección tiene <bold>{{maxCards}}</bold> tarjetas. Ahora puedes guardar <bold>{{count}} tarjetas al día.</bold> Los usuarios Premium no tienen este límite.',
    collectionHasMoreThan_one:
      'Tu colección tiene más de <bold>{{maxCards}}</bold> tarjetas. Ahora puedes guardar <bold>{{count}} tarjeta al día.</bold> Los usuarios Premium no tienen este límite.',
    collectionHasMoreThan_other:
      'Tu colección tiene más de <bold>{{maxCards}}</bold> tarjetas. Ahora puedes guardar <bold>{{count}} tarjetas al día.</bold> Los usuarios Premium no tienen este límite.',
  },
  chat: {
    thinking: 'Pensando...',
    errorOccurred: 'Ha ocurrido un error. Inténtalo de nuevo.',
    explain: 'Explicar',
    examples: 'Ejemplos',
    remember: 'Recordar',
    explainMessage: 'Explica',
    examplesMessage: 'Dame varias frases de ejemplo',
    rememberMessage: 'Ayúdame a recordar esta tarjeta',
    inputDisabled: 'Esta entrada está desactivada por ahora.',
    inputPlaceholder: 'Tu mensaje...',
    initialMessage:
      'Pregunta lo que quieras sobre <bold>{{source}}</bold> o usa una de las opciones predefinidas:',
    initialMessageWithPartOfSpeech:
      'Pregunta lo que quieras sobre el/la {{partOfSpeech}} <bold>{{source}}</bold> o usa una de las opciones predefinidas:',
  },
  dashboard: {
    loadingCards: 'Cargando tarjetas...',
    study: 'Estudiar',
    studySelectedTags: 'Estudiar',
    tagsLabel: 'Etiquetas:',
    cardsWithNoTags: 'Tarjetas sin etiquetas',
    deleteCardFailedTitle: 'Error: no se pudo eliminar la tarjeta',
    deleteCardFailedMessage:
      '¡Ups! Algo salió mal al intentar eliminar la tarjeta. Inténtalo de nuevo más tarde.',
    searchPlaceholder: 'Buscar en tu colección...',
    section: {
      today: 'Planificadas para hoy',
      expired: 'Para ponerse al día',
      notStarted: 'Nuevas',
      tomorrow: 'Mañana',
      future: 'Planificadas',
    },
    empty: {
      title: 'Tu colección está lista para sus primeras palabras',
      subtitle:
        'Cada palabra que guardes aquí se convierte en una tarjeta para tu práctica diaria. Elige cómo empezar:',
      lookUpTitle: 'Busca una palabra',
      lookUpDescription:
        'Encuentra cualquier palabra o frase en el diccionario con IA y guárdala con un toque.',
      generatorTitle: 'Genera tarjetas con IA',
      generatorDescription:
        'Elige un tema y obtén una lista de palabras lista para estudiar.',
      stepFind: 'Encuentra una palabra',
      stepSave: 'Guárdala como tarjeta',
      stepRemember: 'Repásala antes de olvidarla',
      noCardsForSearch:
        'No se encontraron tarjetas para <bold>{{searchText}}</bold>.',
      noCardsForTag:
        'No tienes tarjetas con la etiqueta <bold>{{tagTitle}}</bold>.',
      noCardsForTags:
        'No se encontraron tarjetas para las etiquetas seleccionadas.',
      curious: 'Eres una persona curiosa, y por eso me caes bien.',
    },
    fewCards: {
      title_one: 'Solo tienes {{count}} tarjeta',
      title_other: 'Solo tienes {{count}} tarjetas',
      message:
        'Con tan pocas tarjetas, Vocably tiene poco con qué trabajar y apenas notarás la diferencia. La repetición espaciada brilla cuando tu colección no deja de crecer.',
      habit:
        'Conviértelo en un hábito: cada palabra nueva que encuentres va directo a Vocably.',
      lookUpTitle: '¿Una palabra nueva? Búscala',
      lookUpDescription:
        'Abre el diccionario cada vez que descubras una palabra y guárdala con un toque.',
      generatorTitle: 'Genera un lote de tarjetas',
      generatorDescription:
        'Elige un tema y añade una docena de palabras útiles de una vez.',
      iosTranslatorTitle: 'Haz de Vocably tu traductor predeterminado',
      iosTranslatorDescription:
        'Traduce cualquier texto que selecciones en la pantalla y guárdalo como tarjeta.',
      safariTitle: 'Traduce directamente en Safari',
      safariDescription:
        'Activa la extensión de Vocably y guarda palabras mientras lees cualquier sitio web.',
      androidTitle: 'Traduce en cualquier aplicación',
      androidDescription:
        'Selecciona una palabra en tu navegador, abre el menú y elige "Translate with Vocably".',
    },
    mayBeStudiedIn_one: 'Se podrá estudiar en {{count}} minuto.',
    mayBeStudiedIn_other: 'Se podrá estudiar en {{count}} minutos.',
    dueDate: {
      tomorrow: 'mañana',
      inDays_one: 'en {{count}} día',
      inDays_other: 'en {{count}} días',
    },
  },
  deck: {
    editDeckTitle: 'Editar {{languageName}}',
    studyRemindersTitle: 'Recordatorios de estudio de {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Error: no se pudo actualizar la tarjeta',
    updateFailedMessage:
      '¡Ups! Algo salió mal al intentar actualizar la tarjeta. Inténtalo de nuevo.',
    deletePrompt: {
      title: '¿Eliminar esta tarjeta?',
      message: 'Esta acción no se puede deshacer.',
    },
    unableToDelete: 'No se pudo eliminar la tarjeta. Inténtalo de nuevo.',
    deletingCard: 'Eliminando tarjeta...',
    resetPrompt: {
      title: '¿Reiniciar el progreso de estudio?',
      message: 'Esta acción no se puede deshacer.',
      confirm: 'Reiniciar',
    },
    unableToReset: 'No se pudo reiniciar el progreso. Inténtalo de nuevo.',
    addOrRemoveTags: 'Añadir o quitar etiquetas de la tarjeta (carpetas)',
    resetStudyProgress: 'Reiniciar progreso de estudio',
    rawCardData: 'Datos en bruto de la tarjeta',
    reviewSchedule: {
      nextReview: 'Próximo repaso',
      today: 'hoy',
      showIn: 'Mostrar en',
      days: 'días',
      prompt: {
        title: '¿Mostrar esta tarjeta en {{count}} días?',
        message: 'Próximo repaso: {{date}}\nEsta acción no se puede deshacer.',
        confirm: 'Reprogramar',
      },
      unableToReschedule:
        'No se pudo reprogramar la tarjeta. Inténtalo de nuevo.',
    },
  },
  editDeck: {
    studySettings: 'Ajustes de estudio',
    exportDeck: 'Exportar idioma',
    studyReminders: 'Recordatorios de estudio',
    studyRemindersUnregisteredHint:
      'Los recordatorios de estudio están desactivados temporalmente para usuarios no registrados.',
    hideDefinitions: 'Ocultar definiciones',
    hideDefinitionsHint:
      'La app intentará mostrar menos definiciones en Mis tarjetas y durante el estudio.',
    deckContainsCards_one: 'Tienes {{count}} tarjeta.',
    deckContainsCards_other: 'Tienes {{count}} tarjetas.',
    deleteDeck: 'Eliminar este idioma',
    deleteDeckPrompt: {
      title: '¿Eliminar {{languageName}}?',
      message: 'Esta acción no se puede deshacer.',
    },
    deleteDeckError: {
      title: 'Error al eliminar el idioma',
      message:
        '¡Ups! Algo salió mal al intentar eliminar el idioma. Inténtalo de nuevo más tarde.',
    },
  },
  generateCards: {
    loadingPreset: 'Cargando preajuste de traducción...',
    errorUnable: 'No se pudieron generar las tarjetas. Inténtalo de nuevo.',
    intro:
      'Escribe un tema y Vocably lo convertirá en tarjetas en segundos, desde vocabulario de cocina hasta verbos que se saltan las reglas.',
    experimental:
      'Esta función es nueva. Si algo se puede mejorar, <feedback>envíame un mensaje</feedback>.',
    examplesToTry: '¿No sabes por dónde empezar? Prueba con uno de estos:',
    exampleIrregularVerbs: 'verbos irregulares',
    exampleAnimals: 'animales',
    examplePopularIdioms: 'expresiones populares',
    placeholder: 'Cualquier cosa...',
    generating: 'Generando tarjetas...',
    followingWillBeGenerated: 'Se generarán las siguientes tarjetas:',
  },
  languageSelector: {
    addNewLanguage: 'Añadir nuevo idioma',
    popularLanguages: 'Idiomas populares',
    selected: 'Seleccionado',
    availableLanguages: 'Idiomas disponibles',
    select: 'Seleccionar',
    studyLanguage: 'Idioma de estudio',
    yourLanguages: 'Tus idiomas',
    deviceLanguage: 'Idioma del dispositivo',
    preferredLanguages: 'Idiomas preferidos',
    motherTongue: 'Lengua materna',
    preferred: 'Idiomas populares',
    search: 'Buscar...',
  },
  lookUp: {
    loadingPreset: 'Cargando preajuste de traducción...',
    lookUpFailedTitle: 'Error: búsqueda fallida',
    lookUpFailedMessage:
      '¡Ups! Algo salió mal al hacer la búsqueda. Inténtalo de nuevo más tarde.',
    searchPlaceholder: 'Cualquier palabra en cualquier idioma',
    lookingForCollections: '¿Buscas colecciones de tarjetas?',
    tryAiGenerator: 'Prueba el generador de tarjetas con IA',
    questionsOrSuggestions: '¿Preguntas o sugerencias?',
    connectOnTelegram: 'Contactar por Telegram',
    joinDiscord: 'Unirse a Discord',
    sendMessage: 'Enviar un mensaje',
    conductingAnalysis: 'Realizando un análisis más detallado...',
    explanationTitle: 'Explicación',
    selectLanguageLearning: 'Elige el idioma que estás aprendiendo.',
    selectMotherTongue: 'Elige tu lengua materna',
    searchHintForExample: 'Por ejemplo:',
    searchHintOr: 'o',
    historyTitle: 'Búsquedas recientes',
    removeHistoryItem: 'Eliminar del historial',
  },
  notifications: {
    checking: 'Comprobando...',
    loadingPreset: 'Cargando preajuste...',
    loadFailed: {
      sorry: 'Lo siento mucho.',
      cannotLoad:
        'El sistema no puede cargar el estado de los recordatorios de estudio.',
      informed: 'Ya me han informado de ello.',
      tryAgain: 'Inténtalo de nuevo más tarde.',
    },
    enabledFor: 'Activado para {{languageString}}',
    remindersDescription:
      'Los recordatorios de estudio se envían una vez al día para que repases tus tarjetas de {{languageName}}.',
    failedTitle: 'Fallo en los recordatorios de estudio',
    failedAndroidMessage:
      'Las notificaciones no se pueden activar automáticamente. Actívalas en los ajustes de la app.',
    failedIosMessage:
      'Las notificaciones no se pueden activar automáticamente. Actívalas en Ajustes → Vocably.',
    deniedAndroidMessage:
      'Las notificaciones no se pueden activar automáticamente. Actívalas en los ajustes de la app.',
    deniedIosMessage:
      'Las notificaciones no se pueden activar automáticamente. Actívalas en Ajustes → Vocably.',
    openSettings: 'Abrir Ajustes',
    enableReminders: 'Activar recordatorios',
    receiveAt: 'Hora',
  },
  cardsNotifications: {
    allow: 'Permitir notificaciones con tarjetas',
    description:
      'Cada notificación muestra una tarjeta aleatoria de {{languageName}}. Las tarjetas nuevas aparecen el día en que las añades o al día siguiente.',
    range: 'De {{from}} a {{to}}',
    every1h: 'Cada hora',
    every2h: 'Cada 2 horas',
    every3h: 'Cada 3 horas',
    every4h: 'Cada 4 horas',
    lastNoticeTitle: 'Sigue recibiendo tarjetas',
    lastNoticeBody:
      'Abre Vocably para seguir recibiendo notificaciones con tus tarjetas.',
    failedTitle: 'Fallo en las notificaciones con tarjetas',
    channelName: 'Tarjetas',
  },
  study: {
    loading: 'Cargando...',
    finish: 'Finalizar',
    takeOneMoreRound: 'Una ronda más',
    cardUpdateFailedTitle: 'Error: no se pudo actualizar la tarjeta',
    cardUpdateNetworkError:
      'Tu respuesta no se guardó por una pérdida de conexión. La sesión se detendrá y se reanudará desde la respuesta fallida.',
    cardUpdateTechnicalError:
      '¡Ups! No es posible continuar la sesión por un problema técnico. Inténtalo de nuevo más tarde.',
    exitStudySession: 'Salir de la sesión de estudio',
    tapDot: {
      touch: 'Toca',
    },
    swipeGrade: {
      notYet: 'Aún no',
      almost: 'Casi',
      gotIt: '¡Lo tengo!',
    },
    arrangeByLetters: {
      clearAll: 'Borrar todo',
      showMeTheAnswer: 'Mostrar la respuesta',
    },
    cardBack: {
      emptyCardMessage:
        'Esta tarjeta no tiene traducciones ni definiciones. Edítala.',
    },
    multiChoice: {
      showCorrectAnswer: 'Mostrar la respuesta correcta',
    },
    reverseCardBack: {
      theAnswerIs: 'La respuesta es',
    },
    reverseCardFront: {
      examples_one: 'Ejemplo',
      examples_other: 'Ejemplos',
    },
    motivationalQuotes: {
      '0': 'La fluidez no se alcanza de un salto, sino con un paso firme cada día.',
      '1': 'Cada palabra que repasas hoy es una que no olvidarás mañana.',
      '2': 'Aprender un idioma es un maratón, no un sprint; sigue a tu propio ritmo.',
      '3': 'No cuentes los días sin estudiar; haz que cada día de estudio cuente.',
      '4': 'La constancia vence al talento cuando el talento no es constante.',
      '5': 'Un idioma se conquista palabra a palabra, día a día.',
      '6': 'Los pequeños esfuerzos diarios construyen una fluidez que dura toda la vida.',
      '7': 'Cada error al hablar es una lección que te acerca a la fluidez.',
      '8': 'No tienes que ser perfecto hoy; solo tienes que volver mañana.',
      '9': 'La gota de agua, con su constancia, termina perforando la piedra.',
      '10': 'El progreso lento sigue siendo progreso; nunca dejes de avanzar.',
      '11': 'Quien practica un poco cada día llega más lejos que quien practica mucho una vez.',
      '12': 'La motivación te hace empezar; el hábito te lleva a la fluidez.',
      '13': 'Hoy una palabra, mañana una frase, algún día una conversación entera.',
      '14': 'Aprender un idioma es plantar un árbol: riégalo cada día y dará sombra.',
      '15': 'No te rindas; lo difícil de hoy será lo natural de mañana.',
      '16': 'Tu cerebro aprende mientras tú insistes; la repetición es tu mejor aliada.',
      '17': 'Cada repaso teje un hilo más en la red de tu memoria.',
      '18': 'La perseverancia es el idioma que todo el mundo entiende.',
      '19': 'Los días en que no quieres estudiar son los que más te hacen crecer.',
      '20': 'La fluidez no es más que constancia sostenida en el tiempo.',
      '21': 'No midas tu avance por lo que falta, sino por lo lejos que ya has llegado.',
      '22': 'Una palabra nueva al día son trescientas sesenta y cinco al año.',
      '23': 'Sigue ahí cada día: la dedicación silenciosa construye grandes resultados.',
      '24': 'Cada sesión de estudio es una inversión en la persona que quieres llegar a ser.',
      '25': 'El que persiste en aprender abre puertas que otros ni siquiera ven.',
      '26': 'La fluidez pertenece a quienes se niegan a abandonar.',
      '27': 'Confía en el proceso: cada repaso te acerca un poco más a tu meta.',
    },
  },
  exportDeck: {
    title: 'Exportar {{languageName}}',
    loadingCards: 'Cargando tarjetas...',
    advancedExportInfo:
      'Hay una funcionalidad de exportación más avanzada disponible solo en el navegador para usuarios registrados.',
    loginWithAccount: 'Iniciar sesión con tu cuenta',
    deprecatedCardsExcluded:
      'Se han excluido algunas tarjetas porque se crearon con un proveedor de diccionario obsoleto.',
    copyToClipboard: 'Copiar al portapapeles',
    copiedToClipboard: 'Copiado al portapapeles.',
  },
  loginModal: {
    syncAcrossDevices: 'Sincroniza entre dispositivos',
    useBrowserExtensions: 'Usa las extensiones de navegador',
    importExportCsv: 'Importa y exporta datos CSV',
  },
  loginForm: {
    screenTitle: 'Iniciar sesión o registrarse',
    bySigningInYouAgreeToOur: 'Al iniciar sesión, aceptas nuestros',
    termsAndConditions: 'Términos y condiciones',
    and: 'y',
    privacyPolicy: 'Política de privacidad',
    or: 'o',
    email: 'Correo electrónico',
    password: 'Contraseña',
    showPassword: 'Mostrar',
    hidePassword: 'Ocultar',
    continueWithGoogle: 'Continuar con Google',
    continueWithApple: 'Continuar con Apple',
    submit: 'Iniciar sesión',
    forgotPassword: '¿Olvidaste tu contraseña?',
    noAccount: '¿No tienes una cuenta?',
    createAccount: 'Crear una cuenta',
    emailConfirmed: 'Tu correo está confirmado. Inicia sesión.',
  },
  signUp: {
    screenTitle: 'Crear una cuenta',
    submit: 'Crear cuenta',
    haveAccount: '¿Ya tienes una cuenta?',
    signIn: 'Iniciar sesión',
    byCreatingAccountYouAgreeToOur: 'Al crear una cuenta, aceptas nuestros',
  },
  verifyEmail: {
    screenTitle: 'Confirma tu correo',
    intro:
      'Te envié un código de confirmación a {{email}}. Introdúcelo abajo para continuar.',
    code: 'Código de confirmación',
    submit: 'Confirmar',
    resend: 'Enviar un código nuevo',
    resendIn: 'Enviar un código nuevo en {{seconds}} s',
    resent: 'Un código nuevo está en camino.',
    changeEmail: 'Usar otro correo',
  },
  forgotPassword: {
    screenTitle: 'Restablece tu contraseña',
    intro:
      'Introduce el correo que usas en Vocably y te enviaré un código para elegir una contraseña nueva.',
    submit: 'Enviar código',
    backToSignIn: 'Volver a iniciar sesión',
  },
  resetPassword: {
    screenTitle: 'Elige una contraseña nueva',
    intro:
      'Si existe una cuenta para {{email}}, el código de restablecimiento está en camino.',
    code: 'Código de restablecimiento',
    newPassword: 'Contraseña nueva',
    submit: 'Guardar e iniciar sesión',
  },
  passwordRules: {
    minLength: 'Al menos 8 caracteres',
    lowercase: 'Una letra minúscula',
    uppercase: 'Una letra mayúscula',
    digit: 'Un número',
    symbol: 'Un símbolo, como ! o ?',
  },
  authErrors: {
    invalidCredentials: 'El correo o la contraseña no son correctos.',
    userNotConfirmed: 'Primero confirma tu correo.',
    usernameExists: 'Ya existe una cuenta con este correo.',
    emailTakenGoogle:
      'Este correo ya pertenece a una cuenta que inicia sesión con Google. Continúa con Google.',
    emailTakenApple:
      'Este correo ya pertenece a una cuenta que inicia sesión con Apple. Continúa con Apple.',
    emailTakenGoogleOrApple:
      'Este correo ya pertenece a una cuenta que inicia sesión con Google o Apple. Continúa con una de esas opciones.',
    emailTakenPassword:
      'Este correo ya pertenece a una cuenta con contraseña. Inicia sesión con tu correo y tu contraseña.',
    invalidEmail: 'Introduce una dirección de correo válida.',
    codeMismatch: 'El código no es correcto. Revísalo e inténtalo de nuevo.',
    codeExpired: 'El código ha caducado. Solicita uno nuevo.',
    tooManyAttempts:
      'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.',
    invalidPassword: 'Esta contraseña no cumple los requisitos.',
    network: 'No se pudo conectar. Revisa tu conexión a internet.',
    cancelled: 'Se canceló el inicio de sesión.',
    unknown: 'Algo salió mal. Inténtalo de nuevo.',
  },
  languageScreen: {
    motherTongueQuestion: '¿Cuál es tu lengua materna?',
    motherTongueHint: 'Elige el idioma que hablas con fluidez.',
  },
  welcome: {
    formIntro: 'Para empezar, responde a unas pocas preguntas.',
    questionStudyLanguage: '¿Qué idioma estudias?',
    multipleLanguagesHint:
      'Puedes aprender varios idiomas. Por ahora, elige solo uno para empezar.',
    setup: 'Configurar',
    previous: 'Anterior',
    next: 'Siguiente',
    skip: 'Omitir',
    goToApp: 'Ir a la app',
    slideCard: {
      looksUpWords: 'Vocably busca palabras y crea tarjetas como esta:',
      translatesWords: 'Vocably traduce palabras y crea tarjetas como esta:',
      fallbackNote: 'Nota del autor de Vocably',
      fallbackBody:
        'Estas tarjetas de muestra son inexactas y confusas. Pido disculpas por ello. Estoy trabajando en ejemplos precisos para usuarios que estudian {{sourceLang}} y hablan {{targetLang}}.',
      saveFlashcardsBefore: 'Puedes guardar',
      saveFlashcardsAfter:
        'tus tarjetas y estudiarlas con el sistema de repetición espaciada.',
    },
    slideLookUp: {
      intro:
        '¿Ves o escuchas una palabra o frase nueva en <bold>{{sourceLanguage}}</bold>? ¡Búscala y guárdala como tarjeta!',
    },
    slideReverseTranslate: {
      intro:
        '¿Quieres decir algo en <bold>{{sourceLanguage}}</bold> pero no sabes la palabra? Búscala en <bold>{{targetLanguage}}</bold>.',
    },
    slideSelectToTranslate: {
      into_Safari:
        '¿Ves una palabra nueva en Safari móvil? Búscala con la <bold>extensión de Vocably</bold>.',
      into_Android:
        '¿Ves una palabra nueva en la pantalla de tu dispositivo Android?',
      androidStep1: 'Selecciona la palabra',
      androidStep2: 'Pulsa',
      androidStep3: 'Pulsa «Translate with Vocably»',
    },
    slideDesktopBrowser: {
      intro: '¿Usas un ordenador? Instala la',
      or: 'o',
      browserExtensionSuffix:
        'extensión de navegador para navegar por la web en',
    },
  },
  languages: {
    loading: 'Cargando idiomas...',
  },
  auth: {
    authenticating: 'Autenticando...',
    sessionExpired: 'Tu sesión de autenticación ha expirado.',
    signInAgain: 'Iniciar sesión de nuevo',
    anonymousUserError: {
      title: 'No se pudo crear el usuario anónimo',
      message: 'Se produjo un error crítico al crear un usuario anónimo.',
    },
  },
  tagMenu: {
    intro:
      'Las etiquetas son como grupos o carpetas, pero mejor. Pulsa «Añadir etiqueta» para empezar.',
    addNewTag: 'Añadir etiqueta',
    editTag: 'Editar {{title}}',
    swipeLeftToEdit: 'Desliza a la izquierda para editar la etiqueta.',
    swipeRightToDelete:
      'Desliza a la derecha para eliminar la etiqueta. Tus tarjetas no se eliminarán.',
    removeTagError:
      'Se produjo un error al eliminar la etiqueta. Inténtalo de nuevo.',
    updateTagError:
      'Se produjo un error al actualizar la etiqueta. Inténtalo de nuevo.',
    add: 'Añadir',
    newTagName: 'Nombre de la nueva etiqueta',
  },
  cardForm: {
    wordOrPhrase: 'Palabra o frase',
    translation: 'Traducción',
    partOfSpeech: 'Categoría gramatical',
    transcriptionIpa: 'Transcripción (IPA)',
    definition: 'Definición',
    example: 'Ejemplo',
    relatedWords: 'Palabras relacionadas',
    partsOfSpeech: {
      noun: 'sustantivo',
      verb: 'verbo',
      adjective: 'adjetivo',
      adverb: 'adverbio',
      phrase: 'frase',
    },
  },
  discoverySurvey: {
    screenTitle: 'Última pregunta',
    question: '¿Cómo conociste Vocably?',
    hint: 'Un toque y listo. Ayuda a que Vocably llegue a más usuarios como tú.',
    whatIsIt: '¿De qué forma?',
    typePlaceholder: 'Escribe aquí',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Por un amigo',
      other: 'Otro',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Usa Vocably como traductor de iOS y traduce el texto seleccionado en cualquier app.',
      aiCardGenerator: 'Generador de tarjetas con IA',
      tipsHeader: 'Consejos',
      editCards: 'Editar tarjetas',
      groupCards: 'Agrupar tarjetas (en carpetas)',
      importExportCsv: 'Importar y exportar CSV',
      allCardsList: 'Todas las tarjetas en una lista',
      androidTranslate:
        'Cómo traducir cualquier texto seleccionado en cualquier app del móvil.',
      iosTranslate:
        'Traduce cualquier palabra en cualquier web con la extensión de Vocably para iOS Safari.',
      desktopExtension:
        '¿Usas Chrome o Safari en tu ordenador? Prueba la extensión de Vocably.',
      grammarChecker: 'Corrector gramatical',
      provideFeedback: 'Enviar comentarios',
      feedbackBody:
        '¿Te falta alguna función importante o simplemente quieres compartir tu opinión sobre Vocably? Me encantará leerte.',
      supportBody:
        '¿Quieres ayudar a Vocably a crecer? Cualquiera de estas acciones supondría un apoyo increíble para este proyecto.',
      rate: 'Valorar la app en {{storeName}}',
      shareOnFacebook: 'Compartir la app con tus amigos en Facebook',
      shareOnTwitter: 'Compartir la app en Twitter/X',
    },
    howToEditCards: {
      title: 'Editar tarjetas',
      intro: 'Puedes editar tarjetas de tres formas:',
      myCardsItem:
        '<bold>Pantalla Mis tarjetas</bold>: desliza una tarjeta hacia la izquierda para mostrar el menú de edición.',
      studySessionItem:
        '<bold>Sesión de estudio</bold>: pulsa el botón «Editar» (<editIcon/>).',
      browserItem:
        '<bold>En el navegador</bold>: añade y edita tarjetas en <link>vocably.pro</link>. Para ello necesitas una cuenta.',
    },
    howToGroupCards: {
      title: 'Agrupar tarjetas',
    },
    howToImportAndExport: {
      title: 'Importar y exportar CSV',
      importCards: 'Importar tarjetas',
      importNote:
        '<alertIcon/> La importación solo está disponible para usuarios registrados. Serás redirigido al sitio web.',
      exportCards: 'Exportar tus tarjetas de {{languageName}}',
    },
    iosTranslator: {
      title: 'Traductor de iOS',
      intro:
        'Convierte Vocably en la app de traducción de iOS y busca palabras en el navegador, Libros, Mail y más.',
      howItWorks: 'Cómo funciona',
      step1:
        'Selecciona una palabra o una frase en cualquier app y toca <bold>{{translate}}</bold>.',
      step2:
        'Vocably se abre sobre la app con la traducción. Guarda la palabra como tarjeta sin salir de la app.',
      setUp: 'Configuración',
      step3:
        'En los Ajustes de iOS, abre <bold>{{path}}</bold> y elige <bold>Vocably</bold>.',
      openSettings: 'Abrir Ajustes',
      copy: 'Copiar',
      lookUp: 'Buscar',
      translate: 'Traducir',
      apps: 'Apps',
      defaultApps: 'Apps predeterminadas',
      translation: 'Traducción',
    },
    howToViewStudyStatistics: {
      title: 'Todas las tarjetas en una lista',
      intro:
        'Si prefieres ver todas tus tarjetas en una sola lista, de las más nuevas a las más antiguas, ve a <myCards>Mis tarjetas</myCards> y pulsa el botón de estadísticas (<statisticsIcon/>).',
      backToPlan: 'Para volver al plan de estudio, pulsa el botón de nuevo.',
      randomSelection:
        'Cuando las tarjetas de estudio se eligen al azar, el botón de estadísticas no aparece y las tarjetas siempre se muestran en una sola lista. Puedes cambiarlo en <studySettings>Ajustes de estudio</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Abre Vocably para iniciar sesión.',
      openVocably: 'Abrir Vocably',
    },
    receivingText: 'Recibiendo el texto...',
  },
  paymentSuccess: {
    title: 'Bienvenido a Premium',
    thankYou:
      'Gracias por darle una oportunidad a Vocably. Tu apoyo significa mucho para mí.',
    rateButton: 'Valorar Vocably en {{storeName}}',
    feedbackBefore:
      'Si te falta algo o no te gusta, siempre puedes decírmelo en Discord, Telegram o',
    feedbackLink: 'desde la propia app',
    feedbackAfter: '. Me tomo en serio cada comentario.',
    continue: 'Seguir aprendiendo',
  },
  requestFeedback: {
    question:
      'Desarrollo Vocably por mi cuenta y cada valoración me ayuda a llevar este proyecto más lejos.',
    rateButton: 'Valorar Vocably en {{storeName}}',
    feedbackPrompt:
      '¿Tienes una idea o echas algo en falta? Leo todos los mensajes.',
    feedbackButton: 'Enviar comentarios',
    later: 'Más tarde',
    neverAgain: 'No volver a preguntar',
  },
  cardDefinition: {
    relatedWords: 'Relacionadas:',
    present: 'Tiempo presente',
    past: 'Tiempo pasado',
    plural: 'Forma plural',
  },
  streak: {
    consecutiveDays_one: 'día consecutivo.',
    consecutiveDays_other: 'días consecutivos.',
    days: {
      '0': 'Dom',
      '1': 'Lun',
      '2': 'Mar',
      '3': 'Mié',
      '4': 'Jue',
      '5': 'Vie',
      '6': 'Sáb',
    },
  },
  frequencyHint: {
    score: 'Puntuación {{score}}/{{max}}',
    description_1:
      'Rara vez te encontrarás con esta palabra. Conocerla le da un encanto especial a tu forma de hablar y la hace destacar.',
    description_2:
      'Te encontrarás con esta palabra de vez en cuando. Vale la pena aprenderla.',
    description_3:
      'Esta palabra está entre las que lees y escuchas todo el tiempo. Aprenderla da resultados de inmediato.',
    premiumBadge: 'Premium',
    premium:
      'La frecuencia de palabras es una función Premium. Los usuarios gratuitos pueden probarla, y con Premium la ves en cada palabra que buscas.',
    unavailable: 'La puntuación de frecuencia está limitada',
    unavailablePremium:
      'La frecuencia de palabras es una función Premium y no siempre está disponible para los usuarios gratuitos. Pásate a Premium para ver la frecuencia de cada palabra que buscas, en cualquier momento y sin límites.',
    accessibilityHint: 'Muestra qué significa la frecuencia',
  },
  cardVote: {
    title: 'Califica esta tarjeta para ayudar a mejorar Vocably',
    description:
      '¿Es de buena calidad esta tarjeta? Califícala con un pulgar arriba o abajo. Cada voto ayuda a mejorar las tarjetas de Vocably.',
    voteUp: 'Buena tarjeta',
    voteDown: 'Mala tarjeta',
    accessibilityLabel: 'Calificar la tarjeta',
  },
  translateExtension: {
    nothingSelected: 'Selecciona una palabra o una frase para buscarla.',
    replaceWithTranslation: 'Reemplazar con la traducción',
  },
  language: languageTranslations.es,
};

export default translations;
