import { languageTranslations } from '@vocably/i18n';

export const ru = {
  'common.redirecting': 'Перенаправление...',
  'welcome.install_extension': 'Установить или включить расширение',
  'welcome.install_title': 'Почти готово',
  'welcome.install_lead':
    'Добавьте Vocably в браузер, чтобы переводить слова и фразы на любом сайте и превращать их в карточки.',
  'welcome.add_to': 'Добавить в {{browser}}',
  'welcome.install_note': 'Уже установили? Убедитесь, что расширение включено.',
  'welcome.unsupported_title': 'Этот браузер пока не поддерживается',
  'welcome.unsupported_lead':
    'Расширение Vocably работает в Chrome, Edge и Safari. Откройте эту страницу в одном из них или продолжайте учиться в мобильном приложении Vocably.',
  'welcome.get_mobile_app': 'Скачать мобильное приложение',
  'welcome.scan_qr': 'Или отсканируйте QR-код телефоном:',
  'welcome.index.title': 'Добро пожаловать в Vocably',
  'welcome.index.lead':
    'Выберите язык, который вы изучаете, и попробуйте Vocably на коротком примере текста.',
  'welcome.index.mother_tongue': 'Мой родной язык',
  'welcome.index.i_study': 'Я изучаю',
  'welcome.index.show_more': 'Показать больше языков',
  'welcome.index.show_less': 'Показать меньше языков',
  'welcome.index.multilang': 'Я хочу учить несколько языков.',
  'welcome.second.loading': 'Загрузка примера текста...',
  'welcome.second.study_sentence':
    'Вы изучаете — <strong class="text-emphasize">{{sourceLanguage}}</strong>, а ваш родной язык — <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Изменить',
  'welcome.second.try_select':
    'Чтобы понять механику работы экстеншена, попробуйте выделить любое слово или фразу в тексте ниже.',
  'welcome.second.how_it_works': 'Как это работает —',
  'welcome.second.three_steps': 'всего 3 шага',
  'welcome.second.step1_heading': 'Выделите',
  'welcome.second.step1_desc': 'Любое слово или фразу на любом вебсайте.',
  'welcome.second.step2_heading': 'Узнайте значение',
  'welcome.second.step2_desc':
    'Vocably покажет перевод и примеры использования.',
  'welcome.second.step3_heading': 'Сохраните и выучите',
  'welcome.second.step3_desc':
    'Учите сохранённые слова прямо на этом сайте или в мобильном приложении.',
  'welcome.multilang.p1':
    'Vocably очень удобен для изучения нескольких языков.',
  'welcome.multilang.p2':
    'Расширение автоматически определяет язык сайта и использует правильный язык перевода.',
  'welcome.multilang.p3':
    'Чтобы изменить язык изучения и перевода, просто смените выпадающий список.',
  'welcome.multilang.p4':
    'Сейчас давайте сосредоточимся на языке, который вы хотите изучать в первую очередь.',
  'welcome.multilang.close': 'Закрыть',
  'welcome.generic.select_highlight': 'Выделите',
  'welcome.generic.select_rest':
    'любое слово или фразу на любом сайте, чтобы узнать значение.',

  // Auth
  'auth.carousel.slide1_text1':
    'Мгновенные контекстные переводы на любом сайте.',
  'auth.carousel.slide1_text2': 'Сохраняйте переводы как карточки.',
  'auth.carousel.with_extension': 'С расширением для {{browser}}',
  'auth.carousel.slide2':
    'Учите сохранённые слова с помощью интерактивных тестов и вопросов.',
  'auth.carousel.slide3': 'Переводите прямо из субтитров YouTube.',
  'auth.carousel.slide4':
    'Переводите и сохраняйте слова прямо во время видеозвонков.',
  'auth.carousel.slide5':
    'Не знаете нужное слово? Найдите его на родном языке.',
  'auth.carousel.welcome': 'Вас приветствует Vocably.',
  'auth.carousel.welcome_cta': 'Создайте аккаунт, чтобы продолжить.',
  'auth.sign_in.agree': 'Входя, вы соглашаетесь с нашими',
  'auth.sign_in.terms': 'условиями использования',
  'auth.sign_in.and': 'и',
  'auth.sign_in.privacy': 'политикой конфиденциальности',
  'auth.or': 'или',
  'auth.email': 'Эл. почта',
  'auth.password': 'Пароль',
  'auth.show_password': 'Показать',
  'auth.hide_password': 'Скрыть',
  'auth.social.google': 'Продолжить с Google',
  'auth.social.apple': 'Продолжить с Apple',
  'auth.sign_in.submit': 'Войти',
  'auth.sign_in.forgot_password': 'Забыли пароль?',
  'auth.sign_in.no_account': 'Нет аккаунта?',
  'auth.sign_in.create_account': 'Создать аккаунт',
  'auth.sign_in.email_confirmed':
    'Адрес электронной почты подтверждён. Войдите в аккаунт.',
  'auth.sign_up.submit': 'Создать аккаунт',
  'auth.sign_up.have_account': 'Уже есть аккаунт?',
  'auth.sign_up.sign_in': 'Войти',
  'auth.sign_up.agree': 'Создавая аккаунт, вы соглашаетесь с нашими',
  'auth.verify.title': 'Подтвердите адрес электронной почты',
  'auth.verify.intro':
    'Код подтверждения отправлен на {{email}}. Введите его ниже, чтобы продолжить.',
  'auth.verify.code': 'Код подтверждения',
  'auth.verify.submit': 'Подтвердить',
  'auth.verify.resend': 'Отправить новый код',
  'auth.verify.resend_in': 'Отправить новый код через {{seconds}} с',
  'auth.verify.resent': 'Новый код уже в пути.',
  'auth.verify.change_email': 'Указать другой адрес',
  'auth.forgot.title': 'Сброс пароля',
  'auth.forgot.intro':
    'Введите адрес электронной почты, который вы используете в Vocably, и на него придёт код для выбора нового пароля.',
  'auth.forgot.submit': 'Отправить код',
  'auth.forgot.back': 'Вернуться ко входу',
  'auth.reset.title': 'Выберите новый пароль',
  'auth.reset.intro':
    'Если для {{email}} есть аккаунт, код для сброса пароля уже в пути.',
  'auth.reset.code': 'Код для сброса пароля',
  'auth.reset.new_password': 'Новый пароль',
  'auth.reset.submit': 'Сохранить и войти',
  'auth.password_rules.min_length': 'Не менее 8 символов',
  'auth.password_rules.lowercase': 'Строчная буква',
  'auth.password_rules.uppercase': 'Заглавная буква',
  'auth.password_rules.digit': 'Цифра',
  'auth.password_rules.symbol': 'Специальный символ, например ! или ?',
  'auth.errors.invalid_credentials':
    'Неверный адрес электронной почты или пароль.',
  'auth.errors.user_not_confirmed':
    'Сначала подтвердите адрес электронной почты.',
  'auth.errors.username_exists': 'Аккаунт с этим адресом уже существует.',
  'auth.errors.email_taken_google':
    'Этот адрес уже используется аккаунтом, который входит через Google. Продолжите с Google.',
  'auth.errors.email_taken_apple':
    'Этот адрес уже используется аккаунтом, который входит через Apple. Продолжите с Apple.',
  'auth.errors.email_taken_google_or_apple':
    'Этот адрес уже используется аккаунтом, который входит через Google или Apple. Воспользуйтесь одним из этих способов.',
  'auth.errors.email_taken_password':
    'Этот адрес уже используется аккаунтом с паролем. Войдите с адресом электронной почты и паролем.',
  'auth.errors.invalid_email': 'Введите корректный адрес электронной почты.',
  'auth.errors.code_mismatch':
    'Неверный код. Проверьте его и попробуйте ещё раз.',
  'auth.errors.code_expired': 'Срок действия кода истёк. Запросите новый.',
  'auth.errors.too_many_attempts':
    'Слишком много попыток. Подождите несколько минут и попробуйте снова.',
  'auth.errors.invalid_password': 'Пароль не соответствует требованиям.',
  'auth.errors.network':
    'Не удалось подключиться. Проверьте подключение к интернету.',
  'auth.errors.cancelled': 'Вход отменён.',
  'auth.errors.unknown': 'Что-то пошло не так. Попробуйте ещё раз.',
  'auth.hands_free.not_installed':
    'Похоже, расширение браузера не установлено или не включено.',
  'auth.hands_free.please_install':
    'Установите или включите расширение для браузера и попробуйте снова.',
  'auth.hands_free.but_installed': 'Но у меня оно установлено',
  'auth.hands_free.safari_bug':
    'Вероятно, вы столкнулись с ошибкой Safari, которая мешает обнаружить расширение.',
  'auth.hands_free.ios_steps_title': 'Вот что нужно сделать:',
  'auth.hands_free.ios_step1':
    'Перейдите в Настройки iOS -> Safari -> Расширения -> Vocably for Safari',
  'auth.hands_free.ios_step2': 'Снимите отметку «Разрешить расширение»',
  'auth.hands_free.ios_step3': 'Закройте Safari',
  'auth.hands_free.ios_step4':
    'Снова откройте Настройки iOS и поставьте отметку «Разрешить расширение» для Vocably for Safari',
  'auth.hands_free.sorry':
    'Я прошу извинения за неудобства — я работаю над исправлением.',
  'auth.hands_free.restart_safari': 'Попробуйте перезапустить Safari.',
  'auth.hands_free.signing_in': 'Вход...',
  'auth.sign_in_success.loading': 'Загрузка данных профиля...',
  'auth.sign_in_success.signed_in': 'Вы успешно вошли в систему.',
  'auth.sign_in_success.tab_can_close': 'Эту вкладку можно закрыть.',
  'auth.sign_in_success.close_tab': 'Закрыть эту вкладку',
  'auth.sign_in_success.show_how': 'Покажи, как работает Vocably',
  'auth.sign_out.signed_out': 'Вы успешно вышли из системы.',
  'auth.sign_out.go_to_sign_in': 'Перейти на страницу входа',

  // Decks
  'decks.loading': 'Загрузка коллекций...',
  'decks.loading_cards': 'Загрузка карточек...',
  'decks.dashboard.study': 'Приступить к обучению',
  'decks.dashboard.edit_deck': 'Редактировать коллекцию',
  'decks.dashboard.cards_without_tags': 'Карточки без тегов',
  'decks.dashboard.tags': 'Теги',
  'decks.dashboard.due': 'На сегодня',
  'decks.dashboard.new': 'Новые',
  'decks.dashboard.total': 'Всего',
  'decks.dashboard.expired': 'Нужно наверстать',
  'decks.dashboard.tomorrow': 'На завтра',
  'decks.dashboard.study_section': 'Учить: {{section}}',
  'decks.dashboard.nothing_to_study':
    'Все карточки на сегодня пройдены. Возвращайтесь завтра, чтобы продолжить обучение.',
  'decks.dashboard.recently_added': 'Недавно добавленные',
  'decks.dashboard.view_all': 'Все карточки ({{count}})',
  'decks.edit.export_deck': 'Экспорт коллекции',
  'decks.edit.delete_deck': 'Удалить коллекцию',
  'decks.card_form.source': 'Слово/фраза',
  'decks.card_form.part_of_speech': 'Часть речи',
  'decks.card_form.examples': 'Примеры',
  'decks.card_form.side_a': 'Дополнительная лицевая сторона',
  'decks.card_form.side_b': 'Дополнительная обратная сторона',
  'decks.card_form.related_words': 'Связанные слова',
  'decks.card_form.translation': 'Перевод',
  'decks.card_form.definition': 'Определение',
  'decks.card_form.save': 'Сохранить',
  'decks.card_form.cancel': 'Отмена',
  'decks.edit_card.edit': 'Редактировать',
  'decks.edit_card.delete': 'Удалить',
  'decks.edit_card.restore': 'восстановить',
  'decks.card.related_words': 'Связанные:',
  'decks.delete_dialog.title': 'Удалить {{language}}?',
  'decks.delete_dialog.cannot_undo': 'Это действие нельзя отменить.',
  'decks.delete_dialog.yes': 'Да',
  'decks.delete_dialog.no': 'Нет, спасибо',
  'decks.export.between_columns': 'Между столбцами карточки',
  'decks.export.tab': 'Табуляция',
  'decks.export.comma': 'Запятая [ , ]',
  'decks.export.custom': 'Другой',
  'decks.export.between_cards': 'Между карточками',
  'decks.export.new_line': 'Новая строка',
  'decks.export.semicolon': 'Точка с запятой [ ; ]',
  'decks.export.old_cards_warning':
    'Карточки, созданные до 27 октября 2025 года, нельзя экспортировать.',
  'decks.export.why': 'Почему?',
  'decks.export.copy_csv': 'Скопируйте сгенерированный CSV.',
  'decks.export.copy_all': 'Копировать всё',
  'decks.export.download': 'Скачать {{fileName}}',
  'decks.lexicala_dialog.p1': 'Vocably был создан до эпохи ИИ.',
  'decks.lexicala_dialog.p2':
    'Тогда единственным способом предложить качественные карточки был платный словарный провайдер.',
  'decks.lexicala_dialog.p3':
    'В октябре 2025 года этот провайдер сообщил, что я нарушил их Условия использования, разрешив пользователям экспортировать карточки.',
  'decks.lexicala_dialog.p4':
    '27 октября 2025 года Vocably перешёл на полностью ИИ-генерированные карточки.',
  'decks.lexicala_dialog.p5':
    'Карточки, созданные до 27 октября 2025 года, нельзя экспортировать по юридическим причинам.',
  'decks.lexicala_dialog.close': 'Закрыть',
  'decks.no_decks.no_cards': 'В этой коллекции пока нет карточек.',
  'decks.study.previous_card': 'Предыдущая карточка',
  'decks.study.previous_card_locked':
    'В бесплатной версии можно вернуться к предыдущей карточке один раз за сессию. С Premium — сколько угодно.',
  'decks.study.next_card': 'Следующая карточка',
  'decks.study.loading': 'Учебная сессия...',
  'decks.study.reload':
    'Пожалуйста, перезагрузите страницу и попробуйте снова.',

  // Membership
  'membership.title': 'Подписка',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Активна',
  'membership.plan_desc': 'Вам доступны все возможности Vocably.',
  'membership.access': 'Доступ',
  'membership.complimentary': 'Бесплатный',
  'membership.renews_on': 'Продлевается',
  'membership.ends_on': 'Заканчивается',
  'membership.billed_through': 'Оплата через',
  'membership.included': 'Что входит',
  'membership.unlimited_cards':
    'Неограниченное количество новых карточек в день',
  'membership.retry': 'Повторить',
  'membership.loading': 'Проверка статуса подписки...',
  'membership.why': 'Почему?',
  'membership.manage': 'Управление подпиской',
  'membership.error': 'Не удалось загрузить статус подписки',
  'membership.why_paid.title': 'Я не знаю',
  'membership.why_paid.possible_reasons': 'Возможные причины:',
  'membership.why_paid.first_users':
    'Вы один из первых активных пользователей Vocably',
  'membership.why_paid.like_you': 'Вы мне нравитесь',
  'membership.why_paid.enjoy': 'В любом случае, наслаждайтесь Premium.',
  'membership.why_paid.rate': 'Хотите помочь проекту? Оцените его на',
  'membership.why_paid.close': 'Закрыть',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Создан для людей, изучающих язык через активное использование',
  'membership_selector.feature1.title':
    'Увидели новое слово в браузере на компьютере?',
  'membership_selector.feature1.desc1':
    'Используйте расширения Chrome или Safari, чтобы быстро выделить, перевести и создать карточку одним кликом.',
  'membership_selector.feature1.desc2':
    'Пользователи iOS также могут использовать расширение Safari для iPhone и iPad.',
  'membership_selector.feature2.title':
    'Увидели новое слово в любом Android приложении?',
  'membership_selector.feature2.desc1':
    'Выделите его и поделитесь с Vocably для перевода и создания карточки.',
  'membership_selector.feature2.desc2': 'Выдлите и нажмите',
  'membership_selector.feature3.title': 'Увидели новое слово в реальной жизни?',
  'membership_selector.feature3.desc':
    'Используйте мобильное приложение Vocably для iOS и Android вместо Google Translate для перевода и автоматического создания карточек.',
  'membership_selector.feature4.title':
    'Хотите что-то сказать, но не знаете слово?',
  'membership_selector.feature4.desc':
    'Найдите нужное слово на родном языке в мобильном приложении Vocably для iOS и Android. Сохраните его как карточку для повторения.',
  'membership_selector.feature5.title':
    'Отлично работает с большинством читалок для Android',
  'membership_selector.feature5.desc':
    'Нажмите на любое слово в электронной книге, чтобы увидеть перевод и сохранить его как карточку.',
  'membership_selector.feature6.title': 'Все ваши карточки хранятся в облаке',
  'membership_selector.feature6.desc':
    'Вы можете изучать их с помощью встроенной системы интервального повторения на любом мобильном устройстве (iOS или Android), а так же прямо в веб браузере.',
  'membership_selector.comparison_title':
    'Разница между бесплатной и Premium версиями',
  'membership_selector.unlimited_translations': 'Неограниченные переводы',
  'membership_selector.unlimited_collections':
    'Неограниченные коллекции карточек',
  'membership_selector.unlimited_sessions': 'Неограниченные учебные сессии',
  'membership_selector.unlimited_decks': 'Неограниченные языковые коллекции',
  'membership_selector.cloud_storage':
    'Карточки хранятся в облаке и доступны на всех платформах',
  'membership_selector.card_saving':
    'Если коллекция достигла {{count}} карточек, то',
  'membership_selector.cards_per_day':
    'можно добавлять не больше {{count}} карточек в день',
  'membership_selector.unlimited': 'можно добавлять сколько угодно карточек',
  'membership_selector.previous_card':
    'Возврат к предыдущей карточке во время обучения',
  'membership_selector.once_per_session': 'Один раз за сессию',
  'membership_selector.frequency_indicator': 'Индикатор частотности',
  'membership_selector.limited': 'Ограничено',
  'membership_selector.unlimited_short': 'Без ограничений',
  'membership_selector.social_proof':
    'Vocably — единственный инструмент, полностью ориентированный на нужды людей, активно изучающих языки. Это новый продукт, но уже сотни людей используют его для практики языка в реальных условиях.',
  'membership_selector.per_month': 'В месяц',
  'membership_selector.monthly': 'Ежемесячно',
  'membership_selector.yearly': 'Ежегодно',
  'membership_selector.billed_monthly': 'Оплата каждый месяц',
  'membership_selector.billed_yearly': '{{total}} в год',
  'membership_selector.start_trial': 'Начать бесплатный период',
  'membership_selector.secure_payment': 'Безопасная оплата',
  'membership_selector.cancel_anytime': 'Отмена в любое время',
  'membership_selector.free_trial_3_days': '3 дня бесплатно',
  'membership_selector.free_trial_7_days': '7 дней бесплатно',
  'membership_selector.total': 'Итого',
  'membership_selector.select': 'Выбрать',
  'membership_selector.trial_3_days': 'Попробуйте 3 дня бесплатно.',
  'membership_selector.trial_7_days': 'Попробуйте 7 дней бесплатно.',
  'membership_selector.cancel': 'Отмена в любое время.',
  'membership_selector.cards_stay':
    'Все сохранённые карточки останутся в вашей коллекции, если вы решите отменить подписку.',
  'membership_selector.best_value': 'Выгоднее всего',
  'membership_selector.save': 'Экономия {{percent}}%',
  'membership_selector.free': 'Бесплатно',
  'membership_selector.premium': 'Премиум',
  'membership_selector.features_title': 'Учите слова там, где их встречаете',

  // Settings
  'settings.title': 'Настройки',
  'settings.account': 'Аккаунт',
  'settings.email': 'Эл. почта',
  'settings.create_account_title': 'Создайте бесплатный аккаунт',
  'settings.create_account_desc':
    'Сохраняйте слова в карточки, учите их с интервальными повторениями и синхронизируйте между расширением для браузера и мобильным приложением.',
  'settings.create_account': 'Создать аккаунт',
  'settings.have_account': 'Уже есть аккаунт?',
  'settings.sign_in': 'Войти',
  'settings.help': 'Помощь и поддержка',
  'settings.getting_started': 'С чего начать',
  'settings.getting_started_desc': 'Краткое руководство по настройке Vocably.',
  'settings.open_guide': 'Открыть',
  'settings.mobile_app': 'Мобильное приложение',
  'settings.danger_zone': 'Опасная зона',
  'settings.delete_account_desc':
    'Аккаунт и все ваши карточки будут удалены навсегда. Это действие нельзя отменить.',
  'settings.delete': 'Удалить',
  'settings.need_help': 'Нужна помощь?',
  'settings.contact': 'Написать',
  'settings.respond_everyone': 'Я отвечаю всем.',
  'settings.study_settings': 'Настройки учёбы',
  'settings.max_cards': 'Максимум карточек за учебную сессию',
  'settings.max_new_cards_per_day': 'Максимум новых карточек в день',
  'settings.max_new_cards_per_day_hint':
    'Этот параметр имеет смысл только для опытных пользователей, у которых накопилось много новых карточек в группе «Новые».',
  'settings.random_select': 'Случайный выбор карточек для изучения',
  'settings.random_warning':
    'Включение этой опции в целом является <strong>плохой идеей</strong>. Она отключает алгоритм умного обучения. Люди, отключившие его, в итоге разочаровываются в своих результатах.',
  'settings.read_how':
    'Узнайте, как Vocably использует алгоритм умного обучения, чтобы помочь вам выучить больше слов за меньшее время.',
  'settings.sync_cards':
    'Синхронизируйте карточки между компьютером и телефоном.',
  'settings.mobile_features':
    'Мобильное приложение также включает эксклюзивные функции:',
  'settings.feature_tags': 'Группировка по тегам',
  'settings.feature_ai_dict': 'ИИ-словарь',
  'settings.feature_prompts': 'Генерация коллекций по запросу',
  'settings.scan_qr': 'Отсканируйте QR-код для установки:',
  'settings.interface_language': 'Язык интерфейса',
  'settings.signed_in_as': 'Вы вошли как {{email}}',
  'settings.delete_account': 'Удалить мой аккаунт',
  'settings.delete_dialog.title': 'Удалить аккаунт',
  'settings.delete_dialog.confirm':
    'Вы уверены, что хотите удалить аккаунт {{email}}? Это действие нельзя отменить.',
  'settings.delete_dialog.yes': 'Да',
  'settings.delete_dialog.no': 'Нет, спасибо',
  'settings.study_steps.title': 'Этапы обучения',
  'settings.study_steps.premium_only':
    'Доступно только для Premium-пользователей.',
  'settings.study_steps.become_premium': 'Стать Premium-участником.',
  'settings.study_steps.preview': 'Предпросмотр',
  'settings.study_steps.drag_to_reorder':
    'Перетащите для изменения порядка, переключите для включения или отключения.',
  'settings.study_steps.mf': 'Выберите правильный перевод',
  'settings.study_steps.sf': 'Вспомните правильный перевод',
  'settings.study_steps.mb': 'Выберите правильное слово или фразу',
  'settings.study_steps.ab': 'Составьте правильное слово или фразу по буквам',
  'settings.study_steps.sb': 'Вспомните правильное слово или фразу',

  // Feedback
  'feedback.title': 'Обратная связь',
  'feedback.p1':
    'Не хватает каких-то функций? Есть вопросы или вы хотите поделиться мнением о Vocably? Буду рад получить от вас сообщение!',
  'feedback.p2':
    'Я отвечаю каждому пользователю. Обычно, в течение нескольких дней.',
  'feedback.p3': 'Я отвечу вам на ваш email-адрес',
  'feedback.apple_email':
    'Похоже, это секретный email Apple, который вы предоставили при регистрации, но не беспокойтесь — он работает.',
  'feedback.placeholder': 'Пожалуйста, введите ваше сообщение здесь...',
  'feedback.provide_email':
    'Пожалуйста, укажите ваш адрес электронной почты, чтобы я мог ответить вам.',
  'feedback.no_email':
    'Пожалуйста, укажите адрес электронной почты прямо в сообщении, чтобы я мог вам ответить.',
  'feedback.send_anyway': 'Всё равно отправить',
  'feedback.submit': 'Отправить',
  'feedback.success': 'Ваше сообщение успешно отправлено. Вот что вы написали:',
  'feedback.error':
    'К сожалению, при отправке отзыва произошла ошибка. Попробуйте позже.',

  // Import
  'import.title': 'Импорт карточек из CSV',
  'import.loading_decks': 'Загрузка коллекций...',
  'import.what_language': 'Какой язык вы хотите импортировать?',
  'import.import_cards_for': 'Язык карточек для импорта:',
  'import.csv_two_columns':
    'CSV-файл должен содержать два столбца, разделённых табуляцией',
  'import.copy_paste': 'Скопируйте и вставьте из Google Sheets, CSV-файла или',
  'import.upload_csv': 'Загрузить CSV-файл',
  'import.placeholder': 'Вставьте CSV-данные из Google Sheets сюда.',
  'import.dont_know': 'Не знаете, с чего начать?',
  'import.download_example': 'Скачайте пример CSV-файла',
  'import.csv_error':
    'Каждая строка CSV должна содержать два значения: слово/фразу и её перевод. Значения должны быть разделены табуляцией',
  'import.trouble': 'Проблемы с импортом?',
  'import.let_me_know': 'Дайте знать',
  'import.help_best': '— постараюсь помочь.',
  'import.preview': 'Предпросмотр',
  'import.add_tags': 'Добавить теги',
  'import.analysing': 'Анализ',
  'import.import_cards': 'Импортировать карточки',
  'import.success.title': 'Карточки успешно импортированы.',
  'import.success.import_more': 'Импортировать ещё карточки',
  'import.success.go_to_cards': 'Перейти к импортированным карточкам',
  'import.failure.title': 'Ошибка',
  'import.failure.error': 'Произошла ошибка при импорте.',
  'import.failure.logged': 'Ошибка зафиксирована, я разберусь с ней.',
  'import.failure.try_again': 'Попробуйте позже.',
  'import.failure.close': 'Закрыть',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'Запрашиваемая страница не найдена.',

  // Preview Study Step
  'preview_step.loading': 'Учебная сессия...',
  'preview_step.completed': 'Этап завершён',
  'preview_step.completed_hint':
    'Так этот этап будет выглядеть во время ваших занятий.',
  'preview_step.try_again': 'Попробовать снова',
  'preview_step.back_to_settings': 'Вернуться к настройкам',

  // Android Translate
  'android_translate.loading': 'Загрузка примера текста...',
  'android_translate.how_to':
    'Чтобы перевести любое слово на любом сайте или в приложении:',
  'android_translate.step1': 'Выделите слово',
  'android_translate.step2': 'Нажмите',
  'android_translate.step3': 'Нажмите «Перевести с Vocably»',
  'android_translate.try_it': 'Попробуйте на этом тексте',

  // Subscription
  'subscription.title': 'Всё готово!',
  'subscription.subtitle':
    'Спасибо, что поддерживаете Vocably. Premium уже доступен на всех ваших устройствах.',
  'subscription.plan': 'Тариф',
  'subscription.free_trial': 'Бесплатный период',
  'subscription.trial_days': 'Дней: {{days}}',
  'subscription.status': 'Статус',
  'subscription.view_membership': 'Открыть подписку',
  'subscription.start_learning': 'Начать учиться',
  'subscription.receipt': 'Квитанция отправлена на вашу почту.',

  // SRS
  'srs.card.space_hint': 'Пробел на клавиатуре',
  'srs.card.show_question': 'Показать вопрос',
  'srs.card.show_answer': 'Показать ответ',
  'srs.card.clear_all': 'Очистить всё',
  'srs.card.left_arrow': 'Стрелка влево или 1 на клавиатуре',
  'srs.card.weak': 'Слабо',
  'srs.card.not_yet': 'Не знаю',
  'srs.card.down_arrow': 'Стрелка вниз или 2 на клавиатуре',
  'srs.card.somewhat': 'Частично',
  'srs.card.almost': 'Почти',
  'srs.card.right_arrow': 'Стрелка вправо или 3 на клавиатуре',
  'srs.card.strong': 'Хорошо',
  'srs.card.got_it': 'Знаю',
  'srs.success.one_more': 'Ещё один раунд',
  'srs.success.finish': 'Завершить',
  'srs.success.quote.0':
    'Язык покоряется не тем, кто спешит, а тем, кто не останавливается.',
  'srs.success.quote.1':
    'Каждое выученное слово — это маленькая победа над вчерашним собой.',
  'srs.success.quote.2':
    'Свободное владение языком рождается не из таланта, а из упорного повторения.',
  'srs.success.quote.3':
    'Не бойтесь говорить с ошибками — молчание учит куда медленнее.',
  'srs.success.quote.4':
    'Капля за каплей наполняется сосуд, слово за словом — ваш язык.',
  'srs.success.quote.5':
    'Тот, кто занимается каждый день понемногу, обгонит того, кто ждёт вдохновения.',
  'srs.success.quote.6':
    'Трудный язык — это просто язык, которому вы ещё не уделили достаточно времени.',
  'srs.success.quote.7':
    'Сегодняшнее «непонятно» завтра станет вашим «само собой разумеется».',
  'srs.success.quote.8':
    'Прогресс незаметен день ото дня, но очевиден от месяца к месяцу.',
  'srs.success.quote.9':
    'Настойчивость — это талант, доступный каждому, кто решит не сдаваться.',
  'srs.success.quote.10':
    'Каждая забытая фраза, выученная заново, въедается в память крепче прежнего.',
  'srs.success.quote.11':
    'Вы не теряете время на язык — вы вкладываете его в нового себя.',
  'srs.success.quote.12':
    'Маленький шаг каждый день приведёт дальше, чем большой рывок раз в месяц.',
  'srs.success.quote.13':
    'Язык открывается тому, кто стучится в его дверь снова и снова.',
  'srs.success.quote.14':
    'Усталость пройдёт, а выученные слова останутся с вами навсегда.',
  'srs.success.quote.15':
    'Не сравнивайте себя с другими — сравнивайте себя с собой месяц назад.',
  'srs.success.quote.16':
    'Терпение в изучении языка — это и есть короткий путь к нему.',
  'srs.success.quote.17':
    'Каждое занятие, даже самое короткое, делает следующее немного легче.',
  'srs.success.quote.18':
    'Ошибки — это не провалы, а ступени, по которым вы поднимаетесь к свободному владению языком.',
  'srs.success.quote.19':
    'Тысяча повторений превращает чужое слово в ваше собственное.',
  'srs.success.quote.20':
    'Не важно, как медленно вы идёте, важно, что вы не останавливаетесь.',
  'srs.success.quote.21':
    'Сегодня трудно, завтра привычно, послезавтра легко — продолжайте.',
  'srs.success.quote.22':
    'Дисциплина проведёт вас там, где мотивация уже выдохлась.',
  'srs.success.quote.23':
    'Каждая карточка, которую вы повторили сегодня, — это кирпичик в стене вашего свободного владения языком.',
  'srs.success.quote.24':
    'Язык не учится за день. Он учится понемногу каждый день.',
  'srs.success.quote.25':
    'Вы ближе к цели, чем были вчера, — это уже причина продолжать.',
  'srs.success.quote.26':
    'Настоящий прогресс — это просто отказ сдаваться, повторённый много раз.',
  'srs.success.quote.27':
    'Язык — это путь длиною в годы, и каждый ваш шаг по нему уже достоин гордости.',
  'srs.streak.consecutive_day': 'день подряд.',
  'srs.streak.consecutive_days': 'дней подряд.',
  'srs.streak.days.0': 'Вс',
  'srs.streak.days.1': 'Пн',
  'srs.streak.days.2': 'Вт',
  'srs.streak.days.3': 'Ср',
  'srs.streak.days.4': 'Чт',
  'srs.streak.days.5': 'Пт',
  'srs.streak.days.6': 'Сб',
  'srs.reverse_front.guess_the': 'Угадай',
  'srs.reverse_front.type_in_the': 'Введи',
  'srs.reverse_front.example': 'Пример',
  'srs.reverse_front.examples': 'Примеры',
  'srs.front.present_tenses': '(настоящее: {{value}})',
  'srs.front.past_tenses': '(прошедшее: {{value}})',
  'srs.front.plural': '(мн.ч.: {{value}})',
  'srs.back.present': 'Настоящее время',
  'srs.back.past': 'Прошедшее время',
  'srs.back.plural': 'Множественное число',
  'srs.back.empty_card':
    'Эта карточка не содержит перевода или определения. Отредактируйте её.',

  // Header
  'header.menu': 'Меню',
  'header.your_cards': 'Ваши карточки',
  'header.setup': 'Настроить экстеншн',
  'header.premium': 'Premium',
  'header.settings': 'Настройки системы',
  'header.import': 'Импорт',
  'header.feedback': 'Обратная связь',
  'header.pdf_reader': 'PDF-читалка',
  'header.sign_out': 'Выйти',
  'header.sign_in': 'Войти',

  // Alert
  'alert.error': 'Ошибка',

  // Back Button
  'back_button.back': 'Назад',

  // Page Titles
  'page.sign_in': 'Войти',
  'page.auto_sign_in': 'Автоматический вход',
  'page.sign_up': 'Создание аккаунта',
  'page.verify_email': 'Подтверждение почты',
  'page.forgot_password': 'Восстановление пароля',
  'page.reset_password': 'Сброс пароля',
  'page.preview_study_step': 'Предпросмотр шага обучения',
  'page.settings': 'Настройки',
  'page.feedback': 'Обратная связь',
  'page.import_cards': 'Импорт карточек',
  'page.set_up': 'Настройка',
  'page.dashboard': 'Главная',
  'page.study': 'Обучение',
  'page.edit_deck': 'Редактировать коллекцию',
  'page.export_deck': 'Экспорт коллекции',
  'page.welcome': 'Добро пожаловать',
  'page.user_info': 'Информация о пользователе',
  'page.uninstall': 'Удаление',
  'page.ios_extension': 'Safari Extension для iOS',
  'page.android_translate': 'Перевод через Android',
  'page.subscribe': 'Подписка',
  'page.subscription_success': 'Успешно',
  'page.try_out': 'Попробуй Vocably',
  'page.membership': 'Членство',

  // Uninstall Survey
  'uninstall.header': 'Расширение было удалено.',
  'uninstall.intro':
    'Вы удалили расширение, потому что вам что-то не понравилось.\nЧто именно? Возможно, я смогу исправить это в будущей версии.',
  'uninstall.reason.not_often': 'Я пользуюсь им не очень часто',
  'uninstall.reason.lost_motivation': 'Я потерял мотивацию',
  'uninstall.reason.dont_understand': 'Я не понимаю, как им пользоваться',
  'uninstall.reason.translation_quality':
    'Меня не устраивает качество переводов',
  'uninstall.reason.use_something_else': 'Я пользуюсь чем-то другим',
  'uninstall.reason.other': 'Другое',
  'uninstall.use_something_else_placeholder':
    'Пожалуйста, напишите, чем вы пользуетесь вместо этого',
  'uninstall.other_placeholder': 'Пожалуйста, напишите, что именно',
  'uninstall.email_invite':
    'Я постоянно улучшаю Вокебли, и есть большая вероятность, что ваша проблема будет решена в одной из будущих версий. Оставьте свой email, и я лично сообщу вам, когда всё будет исправлено.',
  'uninstall.email_placeholder': 'Ваш email (необязательно)',
  'uninstall.submit': 'Отправить',
  'uninstall.success': 'Спасибо за ваш отзыв!',
  ...languageTranslations.ru,
};
