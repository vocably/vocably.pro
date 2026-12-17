import { languageTranslations } from '@vocably/i18n';

export const es = {
  'common.redirecting': 'Redirigiendo...',
  'welcome.install_extension': 'Instalar o activar la extensión',
  'welcome.install_title': 'Ya casi está',
  'welcome.install_lead':
    'Añade Vocably a tu navegador para traducir palabras y frases en cualquier sitio web y convertirlas en tarjetas de estudio.',
  'welcome.add_to': 'Añadir a {{browser}}',
  'welcome.install_note':
    '¿Ya la tienes instalada? Asegúrate de que la extensión esté activada.',
  'welcome.unsupported_title': 'Este navegador aún no es compatible',
  'welcome.unsupported_lead':
    'La extensión de Vocably funciona en Chrome, Edge y Safari. Abre esta página en uno de ellos o sigue aprendiendo donde estés con la aplicación móvil de Vocably.',
  'welcome.get_mobile_app': 'Obtener la aplicación móvil',
  'welcome.scan_qr': 'O escanea el código QR con tu teléfono:',
  'welcome.index.title': 'Te damos la bienvenida a Vocably',
  'welcome.index.lead':
    'Elige el idioma que estás aprendiendo y prueba Vocably con un breve texto de ejemplo.',
  'welcome.index.mother_tongue': 'Mi lengua materna es',
  'welcome.index.i_study': 'Estudio',
  'welcome.index.show_more': 'Mostrar más idiomas',
  'welcome.index.show_less': 'Mostrar menos idiomas',
  'welcome.index.multilang': 'Me gustaría aprender varios idiomas.',
  'welcome.second.loading': 'Cargando texto de ejemplo...',
  'welcome.second.study_sentence':
    'Estudias <strong class="text-emphasize">{{sourceLanguage}}</strong> y tu lengua materna es <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Cambiar',
  'welcome.second.try_select':
    'Para entender cómo funciona la extensión, intenta seleccionar cualquier palabra o frase en el texto a continuación.',
  'welcome.second.how_it_works': 'Cómo funciona —',
  'welcome.second.three_steps': 'solo 3 pasos',
  'welcome.second.step1_heading': 'Selecciona',
  'welcome.second.step1_desc':
    'Cualquier palabra o frase en cualquier sitio web.',
  'welcome.second.step2_heading': 'Descubre el significado',
  'welcome.second.step2_desc':
    'Vocably mostrará la traducción y ejemplos de uso.',
  'welcome.second.step3_heading': 'Guarda y aprende',
  'welcome.second.step3_desc':
    'Estudia tus palabras guardadas directamente en este sitio o en la aplicación móvil.',
  'welcome.multilang.p1':
    'Vocably es muy conveniente para estudiar varios idiomas.',
  'welcome.multilang.p2':
    'La extensión detecta automáticamente el idioma del sitio web en el que estás y usa el idioma de traducción correcto.',
  'welcome.multilang.p3':
    'Para actualizar tu idioma de estudio y traducción, solo cambia el menú desplegable.',
  'welcome.multilang.p4':
    'Por ahora, centrémonos en el idioma que más te gustaría estudiar.',
  'welcome.multilang.close': 'Cerrar',
  'welcome.generic.select_highlight': 'Selecciona',
  'welcome.generic.select_rest':
    'cualquier palabra o frase en cualquier sitio web para ver su significado.',

  // Auth
  'auth.carousel.slide1_text1':
    'Traducciones instantáneas y contextuales en cualquier sitio web.',
  'auth.carousel.slide1_text2': 'Guarda tus traducciones como tarjetas.',
  'auth.carousel.with_extension': 'Con la extensión para {{browser}}',
  'auth.carousel.slide2':
    'Aprende las palabras guardadas con cuestionarios y preguntas interactivas.',
  'auth.carousel.slide3':
    'Traduce directamente desde los subtítulos de YouTube.',
  'auth.carousel.slide4':
    'Traduce y guarda palabras durante tus videollamadas.',
  'auth.carousel.slide5':
    '¿No sabes la palabra correcta? Búscala en tu idioma nativo.',
  'auth.carousel.welcome': 'Vocably te da la bienvenida.',
  'auth.carousel.welcome_cta': 'Crea una cuenta para continuar.',
  'auth.sign_in.agree': 'Al iniciar sesión, aceptas nuestros',
  'auth.sign_in.terms': 'Términos y Condiciones',
  'auth.sign_in.and': 'y',
  'auth.sign_in.privacy': 'Política de Privacidad',
  'auth.or': 'o',
  'auth.email': 'Correo electrónico',
  'auth.password': 'Contraseña',
  'auth.show_password': 'Mostrar',
  'auth.hide_password': 'Ocultar',
  'auth.social.google': 'Continuar con Google',
  'auth.social.apple': 'Continuar con Apple',
  'auth.sign_in.submit': 'Iniciar sesión',
  'auth.sign_in.forgot_password': '¿Olvidaste tu contraseña?',
  'auth.sign_in.no_account': '¿No tienes una cuenta?',
  'auth.sign_in.create_account': 'Crear una cuenta',
  'auth.sign_in.email_confirmed': 'Tu correo está confirmado. Inicia sesión.',
  'auth.sign_up.submit': 'Crear cuenta',
  'auth.sign_up.have_account': '¿Ya tienes una cuenta?',
  'auth.sign_up.sign_in': 'Iniciar sesión',
  'auth.sign_up.agree': 'Al crear una cuenta, aceptas nuestros',
  'auth.verify.title': 'Confirma tu correo',
  'auth.verify.intro':
    'Te envié un código de confirmación a {{email}}. Introdúcelo abajo para continuar.',
  'auth.verify.code': 'Código de confirmación',
  'auth.verify.submit': 'Confirmar',
  'auth.verify.resend': 'Enviar un código nuevo',
  'auth.verify.resend_in': 'Enviar un código nuevo en {{seconds}} s',
  'auth.verify.resent': 'Un código nuevo está en camino.',
  'auth.verify.change_email': 'Usar otro correo',
  'auth.forgot.title': 'Restablece tu contraseña',
  'auth.forgot.intro':
    'Introduce el correo que usas en Vocably y te enviaré un código para elegir una contraseña nueva.',
  'auth.forgot.submit': 'Enviar código',
  'auth.forgot.back': 'Volver a iniciar sesión',
  'auth.reset.title': 'Elige una contraseña nueva',
  'auth.reset.intro':
    'Si existe una cuenta para {{email}}, el código de restablecimiento está en camino.',
  'auth.reset.code': 'Código de restablecimiento',
  'auth.reset.new_password': 'Contraseña nueva',
  'auth.reset.submit': 'Guardar e iniciar sesión',
  'auth.password_rules.min_length': 'Al menos 8 caracteres',
  'auth.password_rules.lowercase': 'Una letra minúscula',
  'auth.password_rules.uppercase': 'Una letra mayúscula',
  'auth.password_rules.digit': 'Un número',
  'auth.password_rules.symbol': 'Un símbolo, como ! o ?',
  'auth.errors.invalid_credentials':
    'El correo o la contraseña no son correctos.',
  'auth.errors.user_not_confirmed': 'Primero confirma tu correo.',
  'auth.errors.username_exists': 'Ya existe una cuenta con este correo.',
  'auth.errors.email_taken_google':
    'Este correo ya pertenece a una cuenta que inicia sesión con Google. Continúa con Google.',
  'auth.errors.email_taken_apple':
    'Este correo ya pertenece a una cuenta que inicia sesión con Apple. Continúa con Apple.',
  'auth.errors.email_taken_google_or_apple':
    'Este correo ya pertenece a una cuenta que inicia sesión con Google o Apple. Continúa con una de esas opciones.',
  'auth.errors.email_taken_password':
    'Este correo ya pertenece a una cuenta con contraseña. Inicia sesión con tu correo y tu contraseña.',
  'auth.errors.invalid_email': 'Introduce una dirección de correo válida.',
  'auth.errors.code_mismatch':
    'El código no es correcto. Revísalo e inténtalo de nuevo.',
  'auth.errors.code_expired': 'El código ha caducado. Solicita uno nuevo.',
  'auth.errors.too_many_attempts':
    'Demasiados intentos. Espera unos minutos y vuelve a intentarlo.',
  'auth.errors.invalid_password': 'Esta contraseña no cumple los requisitos.',
  'auth.errors.network': 'No se pudo conectar. Revisa tu conexión a internet.',
  'auth.errors.cancelled': 'Se canceló el inicio de sesión.',
  'auth.errors.unknown': 'Algo salió mal. Inténtalo de nuevo.',
  'auth.hands_free.not_installed':
    'Parece que la extensión del navegador no está instalada o activada.',
  'auth.hands_free.please_install':
    'Por favor, instala o activa la extensión e inténtalo de nuevo.',
  'auth.hands_free.but_installed': 'Pero la tengo instalada',
  'auth.hands_free.safari_bug':
    'Probablemente estás experimentando un error de Safari que impide detectar la extensión.',
  'auth.hands_free.ios_steps_title': 'Esto es lo que debes hacer:',
  'auth.hands_free.ios_step1':
    'Ve a Ajustes de iOS -> Safari -> Extensiones -> Vocably for Safari',
  'auth.hands_free.ios_step2': 'Desmarca "Permitir extensión"',
  'auth.hands_free.ios_step3': 'Cierra Safari',
  'auth.hands_free.ios_step4':
    'Ve a los Ajustes de iOS de nuevo y marca "Permitir extensión" para Vocably for Safari',
  'auth.hands_free.sorry':
    'Lamento las molestias — estoy trabajando en una solución.',
  'auth.hands_free.restart_safari': 'Por favor, intenta reiniciar Safari.',
  'auth.hands_free.signing_in': 'Iniciando sesión...',
  'auth.sign_in_success.loading': 'Cargando datos del perfil...',
  'auth.sign_in_success.signed_in': 'Has iniciado sesión correctamente.',
  'auth.sign_in_success.tab_can_close': 'Esta pestaña ya puede cerrarse.',
  'auth.sign_in_success.close_tab': 'Cerrar esta pestaña',
  'auth.sign_in_success.show_how': 'Muéstrame cómo funciona Vocably',
  'auth.sign_out.signed_out': 'Has cerrado sesión correctamente.',
  'auth.sign_out.go_to_sign_in': 'Ir a la página de inicio de sesión',

  // Decks
  'decks.loading': 'Cargando colecciones...',
  'decks.loading_cards': 'Cargando tarjetas...',
  'decks.dashboard.study': 'Estudiar',
  'decks.dashboard.edit_deck': 'Editar colección',
  'decks.dashboard.cards_without_tags': 'Tarjetas sin etiquetas',
  'decks.dashboard.tags': 'Etiquetas',
  'decks.dashboard.due': 'Para hoy',
  'decks.dashboard.new': 'Nuevas',
  'decks.dashboard.total': 'Total',
  'decks.dashboard.expired': 'Para ponerse al día',
  'decks.dashboard.tomorrow': 'Mañana',
  'decks.dashboard.study_section': 'Estudiar: {{section}}',
  'decks.dashboard.nothing_to_study':
    'Ya terminaste todas las tarjetas de hoy. Vuelve mañana para seguir aprendiendo.',
  'decks.dashboard.recently_added': 'Añadidas recientemente',
  'decks.dashboard.view_all': 'Ver las {{count}} tarjetas',
  'decks.edit.export_deck': 'Exportar colección',
  'decks.edit.delete_deck': 'Eliminar colección',
  'decks.card_form.source': 'Palabra o frase',
  'decks.card_form.part_of_speech': 'Parte del discurso',
  'decks.card_form.examples': 'Ejemplos',
  'decks.card_form.side_a': 'Anverso adicional de la tarjeta',
  'decks.card_form.side_b': 'Reverso adicional de la tarjeta',
  'decks.card_form.related_words': 'Palabras relacionadas',
  'decks.card_form.translation': 'Traducción',
  'decks.card_form.definition': 'Definición',
  'decks.card_form.save': 'Guardar',
  'decks.card_form.cancel': 'Cancelar',
  'decks.edit_card.edit': 'Editar',
  'decks.edit_card.delete': 'Eliminar',
  'decks.edit_card.restore': 'Restaurar',
  'decks.card.related_words': 'Relacionadas:',
  'decks.delete_dialog.title': '¿Eliminar {{language}}?',
  'decks.delete_dialog.cannot_undo': 'Esta acción no se puede deshacer.',
  'decks.delete_dialog.yes': 'Sí',
  'decks.delete_dialog.no': 'No, gracias',
  'decks.export.between_columns': 'Entre columnas de tarjeta',
  'decks.export.tab': 'Tabulación',
  'decks.export.comma': 'Coma [ , ]',
  'decks.export.custom': 'Personalizado',
  'decks.export.between_cards': 'Entre tarjetas',
  'decks.export.new_line': 'Nueva línea',
  'decks.export.semicolon': 'Punto y coma [ ; ]',
  'decks.export.old_cards_warning':
    'Las tarjetas creadas antes del 27 de octubre de 2025 no se pueden exportar.',
  'decks.export.why': '¿Por qué?',
  'decks.export.copy_csv': 'Copia el CSV generado.',
  'decks.export.copy_all': 'Copiar todo',
  'decks.export.download': 'Descargar {{fileName}}',
  'decks.lexicala_dialog.p1': 'Vocably fue creado antes de la era de la IA.',
  'decks.lexicala_dialog.p2':
    'En ese entonces, la única forma de ofrecer tarjetas de calidad era a través de un proveedor de diccionarios de pago.',
  'decks.lexicala_dialog.p3':
    'En octubre de 2025, ese proveedor me informó que violé sus Términos de Servicio al permitir a los usuarios exportar tarjetas.',
  'decks.lexicala_dialog.p4':
    'El 27 de octubre de 2025, Vocably pasó a usar tarjetas generadas completamente por IA.',
  'decks.lexicala_dialog.p5':
    'Las tarjetas creadas antes del 27 de octubre de 2025 no se pueden exportar por restricciones legales.',
  'decks.lexicala_dialog.close': 'Cerrar',
  'decks.no_decks.no_cards': 'Aún no hay tarjetas en esta colección.',
  'decks.study.previous_card': 'Tarjeta anterior',
  'decks.study.previous_card_locked':
    'En la versión gratuita, puedes volver a la tarjeta anterior una vez por sesión. Con Premium, cuantas veces quieras.',
  'decks.study.next_card': 'Tarjeta siguiente',
  'decks.study.loading': 'Sesión de estudio...',
  'decks.study.reload': 'Por favor, recarga la página e inténtalo de nuevo.',

  // Membership
  'membership.title': 'Membresía',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Activa',
  'membership.plan_desc':
    'Tienes acceso completo a todas las funciones de Vocably.',
  'membership.access': 'Acceso',
  'membership.complimentary': 'Gratuito',
  'membership.renews_on': 'Se renueva el',
  'membership.ends_on': 'Termina el',
  'membership.billed_through': 'Facturado a través de',
  'membership.included': 'Qué incluye',
  'membership.unlimited_cards': 'Tarjetas nuevas ilimitadas por día',
  'membership.retry': 'Reintentar',
  'membership.loading': 'Verificando estado de membresía...',
  'membership.why': '¿Por qué?',
  'membership.manage': 'Gestiona tu suscripción',
  'membership.error': 'No se pudo cargar tu estado de membresía',
  'membership.why_paid.title': 'No lo sé',
  'membership.why_paid.possible_reasons': 'Las posibles razones son:',
  'membership.why_paid.first_users':
    'Eres uno de los primeros usuarios activos de Vocably',
  'membership.why_paid.like_you': 'Me caes bien',
  'membership.why_paid.enjoy': 'De todas formas, disfruta tu Premium.',
  'membership.why_paid.rate': '¿Quieres ayudar a este proyecto? Valóralo en',
  'membership.why_paid.close': 'Cerrar',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Creado para quienes aprenden idiomas de forma activa',
  'membership_selector.feature1.title':
    '¿Ves una nueva palabra en un navegador de escritorio?',
  'membership_selector.feature1.desc1':
    'Usa las extensiones de Chrome o Safari para seleccionar, traducir y generar tarjetas con un solo clic.',
  'membership_selector.feature1.desc2':
    'Los usuarios de iOS también pueden aprovechar la extensión de Safari para iPhone e iPad.',
  'membership_selector.feature2.title':
    '¿Ves una nueva palabra en cualquier app de Android?',
  'membership_selector.feature2.desc1':
    'Selecciónala y compártela con Vocably para traducir y generar tarjetas.',
  'membership_selector.feature2.desc2': 'Selecciona y toca',
  'membership_selector.feature3.title':
    '¿Ves una nueva palabra en la vida real?',
  'membership_selector.feature3.desc':
    'Usa la app móvil de Vocably para iOS y Android en lugar de Google Translate para traducir y generar tarjetas automáticamente.',
  'membership_selector.feature4.title':
    '¿Quieres decir algo pero no sabes la palabra?',
  'membership_selector.feature4.desc':
    'Encuentra la palabra correcta en tu idioma nativo usando la app móvil de Vocably para iOS y Android. Guárdala como tarjeta para repasar más tarde.',
  'membership_selector.feature5.title':
    'Funciona perfectamente con la mayoría de lectores de e-books para Android',
  'membership_selector.feature5.desc':
    'Toca cualquier palabra en un e-book para ver su traducción y guardarla como una tarjeta de alta calidad.',
  'membership_selector.feature6.title':
    'Todas tus tarjetas se guardan en la nube',
  'membership_selector.feature6.desc':
    'Puedes estudiarlas usando el sistema SRS integrado en cualquiera de tus dispositivos móviles (iOS o Android), así como directamente en un navegador web.',
  'membership_selector.comparison_title':
    'Diferencia entre la versión gratuita y Premium',
  'membership_selector.unlimited_translations': 'Traducciones ilimitadas',
  'membership_selector.unlimited_collections':
    'Colecciones de tarjetas ilimitadas',
  'membership_selector.unlimited_sessions': 'Sesiones de estudio ilimitadas',
  'membership_selector.unlimited_decks': 'Colecciones de idiomas ilimitadas',
  'membership_selector.cloud_storage':
    'Las tarjetas se guardan en la nube y están disponibles en todas las plataformas',
  'membership_selector.card_saving':
    'Cuando la colección alcanza {{count}} tarjetas,',
  'membership_selector.cards_per_day':
    'no puedes agregar más de {{count}} tarjetas por día',
  'membership_selector.unlimited':
    'puedes agregar todas las tarjetas que quieras',
  'membership_selector.previous_card':
    'Volver a la tarjeta anterior durante el estudio',
  'membership_selector.once_per_session': 'Una vez por sesión',
  'membership_selector.frequency_indicator': 'Indicador de frecuencia',
  'membership_selector.limited': 'Limitado',
  'membership_selector.unlimited_short': 'Ilimitado',
  'membership_selector.social_proof':
    'Vocably es la única herramienta que se enfoca completamente en las necesidades de las personas que aprenden idiomas activamente. Es un producto nuevo, pero ya cientos de personas lo usan para practicar idiomas en el mundo real.',
  'membership_selector.per_month': 'Por mes',
  'membership_selector.monthly': 'Mensual',
  'membership_selector.yearly': 'Anual',
  'membership_selector.billed_monthly': 'Facturado mensualmente',
  'membership_selector.billed_yearly': '{{total}} facturado anualmente',
  'membership_selector.start_trial': 'Comenzar prueba gratuita',
  'membership_selector.secure_payment': 'Pago seguro',
  'membership_selector.cancel_anytime': 'Cancela cuando quieras',
  'membership_selector.free_trial_3_days': '3 días de prueba gratis',
  'membership_selector.free_trial_7_days': '7 días de prueba gratis',
  'membership_selector.total': 'Total',
  'membership_selector.select': 'Seleccionar',
  'membership_selector.trial_3_days': 'Prueba 3 días gratis.',
  'membership_selector.trial_7_days': 'Prueba 7 días gratis.',
  'membership_selector.cancel': 'Cancela en cualquier momento.',
  'membership_selector.cards_stay':
    'Todas tus tarjetas guardadas permanecerán en tu colección si decides cancelar tu suscripción.',
  'membership_selector.best_value': 'Mejor valor',
  'membership_selector.save': 'Ahorra {{percent}}%',
  'membership_selector.free': 'Gratis',
  'membership_selector.premium': 'Premium',
  'membership_selector.features_title':
    'Aprende palabras dondequiera que las encuentres',

  // Settings
  'settings.title': 'Configuración',
  'settings.account': 'Cuenta',
  'settings.email': 'Correo electrónico',
  'settings.create_account_title': 'Crea una cuenta gratuita',
  'settings.create_account_desc':
    'Guarda palabras como tarjetas, estúdialas con repetición espaciada y sincronízalas entre la extensión del navegador y la aplicación móvil.',
  'settings.create_account': 'Crear una cuenta',
  'settings.have_account': '¿Ya tienes una cuenta?',
  'settings.sign_in': 'Iniciar sesión',
  'settings.help': 'Ayuda y soporte',
  'settings.getting_started': 'Primeros pasos',
  'settings.getting_started_desc': 'Una guía rápida para configurar Vocably.',
  'settings.open_guide': 'Abrir guía',
  'settings.mobile_app': 'Aplicación móvil',
  'settings.danger_zone': 'Zona de peligro',
  'settings.delete_account_desc':
    'Elimina permanentemente tu cuenta y todas tus tarjetas. Esta acción no se puede deshacer.',
  'settings.delete': 'Eliminar',
  'settings.need_help': '¿Necesitas ayuda?',
  'settings.contact': 'Contactar',
  'settings.respond_everyone': 'Respondo a todos.',
  'settings.study_settings': 'Configuración de estudio',
  'settings.max_cards': 'Máximo de tarjetas por sesión de estudio',
  'settings.max_new_cards_per_day': 'Máximo de tarjetas nuevas por día',
  'settings.max_new_cards_per_day_hint':
    'Esta opción solo tiene sentido para usuarios con experiencia que tengan muchas tarjetas nuevas acumuladas en el grupo «Nuevas».',
  'settings.random_select': 'Seleccionar tarjetas aleatoriamente para estudiar',
  'settings.random_warning':
    'Activar esta opción generalmente es una <strong>mala idea</strong>. Esta opción desactiva el algoritmo de estudio inteligente. Las personas que desactivan el algoritmo de estudio inteligente terminan frustrándose con su progreso.',
  'settings.read_how':
    'Lee cómo Vocably usa el algoritmo de estudio inteligente para ayudarte a aprender más palabras en menos tiempo.',
  'settings.sync_cards': 'Sincroniza tus tarjetas entre escritorio y móvil.',
  'settings.mobile_features':
    'La app móvil también incluye funciones exclusivas como:',
  'settings.feature_tags': 'Agrupar con etiquetas',
  'settings.feature_ai_dict': 'Diccionario con IA',
  'settings.feature_prompts': 'Generación de colecciones por indicaciones',
  'settings.scan_qr': 'Escanea el código QR para instalar:',
  'settings.interface_language': 'Idioma de la interfaz',
  'settings.signed_in_as': 'Sesión iniciada como {{email}}',
  'settings.delete_account': 'Eliminar mi cuenta',
  'settings.delete_dialog.title': 'Eliminar mi cuenta',
  'settings.delete_dialog.confirm':
    '¿Estás seguro de que quieres eliminar la cuenta {{email}}? Esta acción no se puede deshacer.',
  'settings.delete_dialog.yes': 'Sí',
  'settings.delete_dialog.no': 'No, gracias',
  'settings.study_steps.title': 'Pasos de estudio',
  'settings.study_steps.premium_only': 'Disponible solo para usuarios Premium.',
  'settings.study_steps.become_premium': 'Conviértete en miembro Premium.',
  'settings.study_steps.preview': 'Vista previa',
  'settings.study_steps.drag_to_reorder':
    'Arrastra para reordenar, activa o desactiva.',
  'settings.study_steps.mf': 'Elige la traducción correcta',
  'settings.study_steps.sf': 'Recuerda la traducción correcta',
  'settings.study_steps.mb': 'Elige la palabra o frase correcta',
  'settings.study_steps.ab': 'Forma la palabra o frase correcta con letras',
  'settings.study_steps.sb': 'Recuerda la palabra o frase correcta',

  // Feedback
  'feedback.title': 'Comentarios',
  'feedback.p1':
    '¿Falta alguna función? ¿Tienes preguntas o quieres compartir tu opinión sobre Vocably? ¡Me encantaría saber de ti!',
  'feedback.p2': 'Respondo a cada usuario. Normalmente me toma un par de días.',
  'feedback.p3': 'Te responderé a tu dirección de correo electrónico',
  'feedback.apple_email':
    'Parece un correo oculto de Apple que compartiste durante el registro, pero no te preocupes; debería funcionar perfectamente.',
  'feedback.placeholder': 'Por favor, escribe tu mensaje aquí...',
  'feedback.provide_email':
    'Por favor, indica tu correo electrónico para que pueda enviarte una respuesta personal.',
  'feedback.no_email':
    'Por favor, incluye tu dirección de correo en el mensaje para que pueda responderte.',
  'feedback.send_anyway': 'Enviar de todos modos',
  'feedback.submit': 'Enviar',
  'feedback.success':
    'Tu mensaje se ha enviado correctamente. Esto es lo que enviaste:',
  'feedback.error':
    'Desafortunadamente, ocurrió un error al enviar tus comentarios. ¿Podrías intentarlo de nuevo más tarde?',

  // Import
  'import.title': 'Importar tarjetas desde CSV',
  'import.loading_decks': 'Cargando colecciones...',
  'import.what_language': '¿Qué idioma quieres importar?',
  'import.import_cards_for': 'Idioma para las tarjetas a importar:',
  'import.csv_two_columns':
    'El archivo CSV debe incluir dos columnas, separadas por tabulaciones',
  'import.copy_paste': 'Copia y pega desde Google Sheets, archivo CSV, o',
  'import.upload_csv': 'Cargar archivo CSV',
  'import.placeholder': 'Pega aquí tus datos CSV de Google Sheets.',
  'import.dont_know': '¿No sabes por dónde empezar?',
  'import.download_example': 'Descarga un ejemplo de archivo CSV',
  'import.csv_error':
    'Cada línea de datos CSV debe contener dos valores: una palabra/frase y su traducción. Los valores deben estar separados por tabulación',
  'import.trouble': '¿Tienes problemas con la importación?',
  'import.let_me_know': 'Avísame',
  'import.help_best': '— haré todo lo posible para ayudar.',
  'import.preview': 'Vista previa',
  'import.add_tags': 'Agregar etiquetas',
  'import.analysing': 'Analizando',
  'import.import_cards': 'Importar tarjetas',
  'import.success.title': 'Tus tarjetas se han importado correctamente.',
  'import.success.import_more': 'Importar más tarjetas',
  'import.success.go_to_cards': 'Ir a tus tarjetas importadas',
  'import.failure.title': 'Error',
  'import.failure.error': 'Hubo un error durante la importación.',
  'import.failure.logged': 'El error ha sido registrado y lo revisaré.',
  'import.failure.try_again': 'Por favor, inténtalo de nuevo más tarde.',
  'import.failure.close': 'Cerrar',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'La página solicitada no se encontró.',

  // Preview Study Step
  'preview_step.loading': 'Sesión de estudio...',
  'preview_step.completed': 'Paso completado',
  'preview_step.completed_hint':
    'Así es como aparecerá este paso durante tus sesiones de estudio.',
  'preview_step.try_again': 'Intentar de nuevo',
  'preview_step.back_to_settings': 'Volver a la configuración',

  // Android Translate
  'android_translate.loading': 'Cargando texto de ejemplo...',
  'android_translate.how_to':
    'Para traducir cualquier palabra en cualquier sitio web o app:',
  'android_translate.step1': 'Selecciona la palabra',
  'android_translate.step2': 'Toca',
  'android_translate.step3': 'Toca "Traducir con Vocably"',
  'android_translate.try_it': 'Pruébalo en este texto',

  // Subscription
  'subscription.title': '¡Todo listo!',
  'subscription.subtitle':
    'Gracias por apoyar Vocably. Premium ya está activo en todos tus dispositivos.',
  'subscription.plan': 'Plan',
  'subscription.free_trial': 'Prueba gratuita',
  'subscription.trial_days': '{{days}} días',
  'subscription.status': 'Estado',
  'subscription.view_membership': 'Ver membresía',
  'subscription.start_learning': 'Empezar a aprender',
  'subscription.receipt': 'Te hemos enviado el recibo por correo electrónico.',

  // SRS
  'srs.card.space_hint': 'Espacio en el teclado',
  'srs.card.show_question': 'Mostrar la pregunta',
  'srs.card.show_answer': 'Mostrar la respuesta',
  'srs.card.clear_all': 'Borrar todo',
  'srs.card.left_arrow': 'Flecha izquierda o 1 en el teclado',
  'srs.card.weak': 'Débil',
  'srs.card.not_yet': 'Todavía no',
  'srs.card.down_arrow': 'Flecha abajo o 2 en el teclado',
  'srs.card.somewhat': 'Más o menos',
  'srs.card.almost': 'Casi',
  'srs.card.right_arrow': 'Flecha derecha o 3 en el teclado',
  'srs.card.strong': 'Bien',
  'srs.card.got_it': 'Lo sé',
  'srs.success.one_more': 'Una ronda más',
  'srs.success.finish': 'Finalizar',
  'srs.success.quote.0':
    'La fluidez no se alcanza de un salto, sino con un paso firme cada día.',
  'srs.success.quote.1':
    'Cada palabra que repasas hoy es una que no olvidarás mañana.',
  'srs.success.quote.2':
    'Aprender un idioma es un maratón, no un sprint; sigue a tu propio ritmo.',
  'srs.success.quote.3':
    'No cuentes los días sin estudiar; haz que cada día de estudio cuente.',
  'srs.success.quote.4':
    'La constancia vence al talento cuando el talento no es constante.',
  'srs.success.quote.5': 'Un idioma se conquista palabra a palabra, día a día.',
  'srs.success.quote.6':
    'Los pequeños esfuerzos diarios construyen una fluidez que dura toda la vida.',
  'srs.success.quote.7':
    'Cada error al hablar es una lección que te acerca a la fluidez.',
  'srs.success.quote.8':
    'No tienes que ser perfecto hoy; solo tienes que volver mañana.',
  'srs.success.quote.9':
    'La gota de agua, con su constancia, termina perforando la piedra.',
  'srs.success.quote.10':
    'El progreso lento sigue siendo progreso; nunca dejes de avanzar.',
  'srs.success.quote.11':
    'Quien practica un poco cada día llega más lejos que quien practica mucho una vez.',
  'srs.success.quote.12':
    'La motivación te hace empezar; el hábito te lleva a la fluidez.',
  'srs.success.quote.13':
    'Hoy una palabra, mañana una frase, algún día una conversación entera.',
  'srs.success.quote.14':
    'Aprender un idioma es plantar un árbol: riégalo cada día y dará sombra.',
  'srs.success.quote.15':
    'No te rindas; lo difícil de hoy será lo natural de mañana.',
  'srs.success.quote.16':
    'Tu cerebro aprende mientras tú insistes; la repetición es tu mejor aliada.',
  'srs.success.quote.17':
    'Cada repaso teje un hilo más en la red de tu memoria.',
  'srs.success.quote.18':
    'La perseverancia es el idioma que todo el mundo entiende.',
  'srs.success.quote.19':
    'Los días en que no quieres estudiar son los que más te hacen crecer.',
  'srs.success.quote.20':
    'La fluidez no es más que constancia sostenida en el tiempo.',
  'srs.success.quote.21':
    'No midas tu avance por lo que falta, sino por lo lejos que ya has llegado.',
  'srs.success.quote.22':
    'Una palabra nueva al día son trescientas sesenta y cinco al año.',
  'srs.success.quote.23':
    'Sigue ahí cada día: la dedicación silenciosa construye grandes resultados.',
  'srs.success.quote.24':
    'Cada sesión de estudio es una inversión en la persona que quieres llegar a ser.',
  'srs.success.quote.25':
    'El que persiste en aprender abre puertas que otros ni siquiera ven.',
  'srs.success.quote.26':
    'La fluidez pertenece a quienes se niegan a abandonar.',
  'srs.success.quote.27':
    'Confía en el proceso: cada repaso te acerca un poco más a tu meta.',
  'srs.streak.consecutive_day': 'día consecutivo.',
  'srs.streak.consecutive_days': 'días consecutivos.',
  'srs.streak.days.0': 'Dom',
  'srs.streak.days.1': 'Lun',
  'srs.streak.days.2': 'Mar',
  'srs.streak.days.3': 'Mié',
  'srs.streak.days.4': 'Jue',
  'srs.streak.days.5': 'Vie',
  'srs.streak.days.6': 'Sáb',
  'srs.reverse_front.guess_the': 'Adivina el',
  'srs.reverse_front.type_in_the': 'Escribe el',
  'srs.reverse_front.example': 'Ejemplo',
  'srs.reverse_front.examples': 'Ejemplos',
  'srs.front.present_tenses': '(presente: {{value}})',
  'srs.front.past_tenses': '(pasado: {{value}})',
  'srs.front.plural': '(plural: {{value}})',
  'srs.back.present': 'Tiempo presente',
  'srs.back.past': 'Tiempo pasado',
  'srs.back.plural': 'Forma plural',
  'srs.back.empty_card':
    'Esta tarjeta no tiene traducciones ni definiciones. Edítala.',

  // Header
  'header.menu': 'Menú',
  'header.your_cards': 'Tus tarjetas',
  'header.setup': 'Configurar extensión',
  'header.premium': 'Premium',
  'header.settings': 'Configuración del sistema',
  'header.import': 'Importar',
  'header.feedback': 'Comentarios',
  'header.pdf_reader': 'Lector de PDF',
  'header.sign_out': 'Cerrar sesión',
  'header.sign_in': 'Iniciar sesión',

  // Alert
  'alert.error': 'Error',

  // Back Button
  'back_button.back': 'Atrás',

  // Page Titles
  'page.sign_in': 'Iniciar sesión',
  'page.auto_sign_in': 'Inicio de sesión automático',
  'page.sign_up': 'Crear una cuenta',
  'page.verify_email': 'Confirmar correo',
  'page.forgot_password': 'Contraseña olvidada',
  'page.reset_password': 'Restablecer contraseña',
  'page.preview_study_step': 'Vista previa del paso de estudio',
  'page.settings': 'Configuración',
  'page.feedback': 'Comentarios',
  'page.import_cards': 'Importar tarjetas',
  'page.set_up': 'Configurar',
  'page.dashboard': 'Inicio',
  'page.study': 'Estudiar',
  'page.edit_deck': 'Editar colección',
  'page.export_deck': 'Exportar colección',
  'page.welcome': 'Bienvenido',
  'page.user_info': 'Información de usuario',
  'page.uninstall': 'Desinstalar',
  'page.ios_extension': 'Extensión Safari para iOS',
  'page.android_translate': 'Traducir con Android',
  'page.subscribe': 'Suscribirse',
  'page.subscription_success': 'Éxito',
  'page.try_out': 'Prueba Vocably',
  'page.membership': 'Membresía',

  // Uninstall Survey
  'uninstall.header': 'La extensión ha sido desinstalada.',
  'uninstall.intro':
    'Has desinstalado la extensión porque había algo que no te gustaba.\n¿Qué era? Quizás pueda solucionarlo en una futura versión.',
  'uninstall.reason.not_often': 'No la uso muy a menudo',
  'uninstall.reason.lost_motivation': 'He perdido la motivación',
  'uninstall.reason.dont_understand': 'No entiendo cómo usarla',
  'uninstall.reason.translation_quality':
    'No estoy satisfecho con la calidad de las traducciones',
  'uninstall.reason.use_something_else': 'Uso otra cosa',
  'uninstall.reason.other': 'Otro',
  'uninstall.use_something_else_placeholder':
    'Por favor, dime qué usas en su lugar',
  'uninstall.other_placeholder': 'Por favor, dime qué es',
  'uninstall.email_invite':
    'Mejoro Vocably constantemente y es muy probable que tu problema se resuelva en una futura versión. Deja tu correo electrónico y te avisaré personalmente cuando esté solucionado.',
  'uninstall.email_placeholder': 'Tu correo electrónico (opcional)',
  'uninstall.submit': 'Enviar',
  'uninstall.success': '¡Gracias por tus comentarios!',
  ...languageTranslations.es,
};
