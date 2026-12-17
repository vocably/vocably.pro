import { languageTranslations } from '@vocably/i18n';

export const en = {
  'common.redirecting': 'Redirecting...',
  'welcome.install_extension': 'Install or enable the extension',
  'welcome.install_title': "You're almost there",
  'welcome.install_lead':
    'Add Vocably to your browser to translate words and phrases on any website and turn them into flashcards.',
  'welcome.add_to': 'Add to {{browser}}',
  'welcome.install_note':
    'Already installed? Make sure the extension is enabled.',
  'welcome.unsupported_title': "This browser isn't supported yet",
  'welcome.unsupported_lead':
    'The Vocably extension works in Chrome, Edge and Safari. Open this page in one of them, or keep learning on the go with the Vocably mobile app.',
  'welcome.get_mobile_app': 'Get the mobile app',
  'welcome.scan_qr': 'Or scan the QR code with your phone:',
  'welcome.index.title': 'Welcome to Vocably',
  'welcome.index.lead':
    "Choose the language you're learning, then try Vocably on a short sample text.",
  'welcome.index.mother_tongue': 'My mother tongue is',
  'welcome.index.i_study': 'I study',
  'welcome.index.show_more': 'Show more languages',
  'welcome.index.show_less': 'Show fewer languages',
  'welcome.index.multilang': "I'd like to learn multiple languages.",
  'welcome.second.loading': 'Loading example text...',
  'welcome.second.study_sentence':
    'You study <strong class="text-emphasize">{{sourceLanguage}}</strong> and your mother tongue is <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Change',
  'welcome.second.try_select':
    'To understand how the extension works, try selecting any word or phrase in the text below.',
  'welcome.second.how_it_works': 'How it works —',
  'welcome.second.three_steps': 'just 3 steps',
  'welcome.second.step1_heading': 'Select',
  'welcome.second.step1_desc': 'Any word or phrase on any website.',
  'welcome.second.step2_heading': 'Discover its meaning',
  'welcome.second.step2_desc':
    'Vocably will show the translation and usage examples.',
  'welcome.second.step3_heading': 'Save and learn',
  'welcome.second.step3_desc':
    'Study your saved words right on this site or in the mobile app.',
  'welcome.multilang.p1':
    'Vocably makes it super convenient to study multiple languages.',
  'welcome.multilang.p2':
    "The extension automatically detects the language of the website you're on and uses the correct translation language.",
  'welcome.multilang.p3':
    'To update your study and translation language, just change the dropdown.',
  'welcome.multilang.p4':
    "For now, let's focus on the language you'd like to study the most.",
  'welcome.multilang.close': 'Close',
  'welcome.generic.select_highlight': 'Select',
  'welcome.generic.select_rest':
    'any word or phrase on any website to see its meaning.',

  // Auth
  'auth.carousel.slide1_text1':
    'Instant context-aware translations on any website.',
  'auth.carousel.slide1_text2': 'Save your translations as flashcards.',
  'auth.carousel.with_extension': 'With {{browser}} extension',
  'auth.carousel.slide2':
    'Master your saved words with interactive quizzes and questions.',
  'auth.carousel.slide3': 'Translate directly from YouTube subtitles.',
  'auth.carousel.slide4': 'Translate and save words during your video calls.',
  'auth.carousel.slide5':
    "Don't know the right word? Search for it in your native language.",
  'auth.carousel.welcome': 'Welcome to Vocably.',
  'auth.carousel.welcome_cta': 'Create an account to continue.',
  'auth.sign_in.agree': 'By signing in, you agree to our',
  'auth.sign_in.terms': 'Terms and Conditions',
  'auth.sign_in.and': 'and',
  'auth.sign_in.privacy': 'Privacy Policy',
  'auth.or': 'or',
  'auth.email': 'Email',
  'auth.password': 'Password',
  'auth.show_password': 'Show',
  'auth.hide_password': 'Hide',
  'auth.social.google': 'Continue with Google',
  'auth.social.apple': 'Continue with Apple',
  'auth.sign_in.submit': 'Sign in',
  'auth.sign_in.forgot_password': 'Forgot password?',
  'auth.sign_in.no_account': "Don't have an account?",
  'auth.sign_in.create_account': 'Create an account',
  'auth.sign_in.email_confirmed': 'Your email is confirmed. Please sign in.',
  'auth.sign_up.submit': 'Create account',
  'auth.sign_up.have_account': 'Already have an account?',
  'auth.sign_up.sign_in': 'Sign in',
  'auth.sign_up.agree': 'By creating an account, you agree to our',
  'auth.verify.title': 'Confirm your email',
  'auth.verify.intro':
    'I sent a confirmation code to {{email}}. Enter it below to continue.',
  'auth.verify.code': 'Confirmation code',
  'auth.verify.submit': 'Confirm',
  'auth.verify.resend': 'Send a new code',
  'auth.verify.resend_in': 'Send a new code in {{seconds}}s',
  'auth.verify.resent': 'A new code is on its way.',
  'auth.verify.change_email': 'Use a different email',
  'auth.forgot.title': 'Reset your password',
  'auth.forgot.intro':
    "Enter the email you use for Vocably and I'll send you a code to choose a new password.",
  'auth.forgot.submit': 'Send code',
  'auth.forgot.back': 'Back to sign in',
  'auth.reset.title': 'Choose a new password',
  'auth.reset.intro':
    'If there is an account for {{email}}, a reset code is on its way.',
  'auth.reset.code': 'Reset code',
  'auth.reset.new_password': 'New password',
  'auth.reset.submit': 'Save and sign in',
  'auth.password_rules.min_length': 'At least 8 characters',
  'auth.password_rules.lowercase': 'A lowercase letter',
  'auth.password_rules.uppercase': 'An uppercase letter',
  'auth.password_rules.digit': 'A number',
  'auth.password_rules.symbol': 'A symbol, such as ! or ?',
  'auth.errors.invalid_credentials': 'The email or password is incorrect.',
  'auth.errors.user_not_confirmed': 'Please confirm your email first.',
  'auth.errors.username_exists': 'An account with this email already exists.',
  'auth.errors.email_taken_google':
    'This email is already used by an account that signs in with Google. Please continue with Google.',
  'auth.errors.email_taken_apple':
    'This email is already used by an account that signs in with Apple. Please continue with Apple.',
  'auth.errors.email_taken_google_or_apple':
    'This email is already used by an account that signs in with Google or Apple. Please continue with one of them.',
  'auth.errors.email_taken_password':
    'This email is already used by an account with a password. Please sign in with your email and password.',
  'auth.errors.invalid_email': 'Please enter a valid email address.',
  'auth.errors.code_mismatch':
    "That code isn't right. Please check it and try again.",
  'auth.errors.code_expired':
    'That code has expired. Please request a new one.',
  'auth.errors.too_many_attempts':
    'Too many attempts. Please wait a few minutes and try again.',
  'auth.errors.invalid_password':
    "This password doesn't meet the requirements.",
  'auth.errors.network':
    'Unable to connect. Please check your internet connection.',
  'auth.errors.cancelled': 'Sign-in was cancelled.',
  'auth.errors.unknown': 'Something went wrong. Please try again.',
  'auth.hands_free.not_installed':
    "It seems like the browser extension isn't installed or enabled.",
  'auth.hands_free.please_install':
    'Please install or enable the extension and try again.',
  'auth.hands_free.but_installed': 'But I have it installed',
  'auth.hands_free.safari_bug':
    "You're likely encountering a Safari bug that's preventing the extension from being detected.",
  'auth.hands_free.ios_steps_title': "Here's what you need to do:",
  'auth.hands_free.ios_step1':
    'Go to the iOS Settings -> Safari -> Extensions -> Vocably for Safari',
  'auth.hands_free.ios_step2': 'Uncheck the "Allow Extension"',
  'auth.hands_free.ios_step3': 'Quit Safari',
  'auth.hands_free.ios_step4':
    'Go to the iOS Settings again and check the "Allow Extension" for Vocably for Safari',
  'auth.hands_free.sorry':
    "I apologize for the inconvenience — I'm working on a fix.",
  'auth.hands_free.restart_safari': 'Please try restarting Safari.',
  'auth.hands_free.signing_in': 'Signing in...',
  'auth.sign_in_success.loading': 'Loading profile data...',
  'auth.sign_in_success.signed_in': 'You have been successfully signed in.',
  'auth.sign_in_success.tab_can_close': 'This tab can be closed now.',
  'auth.sign_in_success.close_tab': 'Close this tab',
  'auth.sign_in_success.show_how': 'Show me how Vocably works',
  'auth.sign_out.signed_out': 'You have been successfully signed out.',
  'auth.sign_out.go_to_sign_in': 'Go to sign in page',

  // Decks
  'decks.loading': 'Loading collections...',
  'decks.loading_cards': 'Loading cards...',
  'decks.dashboard.study': 'Study',
  'decks.dashboard.edit_deck': 'Edit collection',
  'decks.dashboard.cards_without_tags': 'Cards without tags',
  'decks.dashboard.tags': 'Tags',
  'decks.dashboard.due': 'Due today',
  'decks.dashboard.new': 'New',
  'decks.dashboard.total': 'Total',
  'decks.dashboard.expired': 'To catch up',
  'decks.dashboard.tomorrow': 'Tomorrow',
  'decks.dashboard.study_section': 'Study: {{section}}',
  'decks.dashboard.nothing_to_study':
    'All cards for today are done. Come back tomorrow to keep learning.',
  'decks.dashboard.recently_added': 'Recently added',
  'decks.dashboard.view_all': 'View all {{count}} cards',
  'decks.edit.export_deck': 'Export Collection',
  'decks.edit.delete_deck': 'Delete Collection',
  'decks.card_form.source': 'Word or phrase',
  'decks.card_form.part_of_speech': 'Part of Speech',
  'decks.card_form.examples': 'Examples',
  'decks.card_form.side_a': 'Extra Card Front',
  'decks.card_form.side_b': 'Extra Card Back',
  'decks.card_form.related_words': 'Related words',
  'decks.card_form.translation': 'Translation',
  'decks.card_form.definition': 'Definition',
  'decks.card_form.save': 'Save',
  'decks.card_form.cancel': 'Cancel',
  'decks.edit_card.edit': 'Edit',
  'decks.edit_card.delete': 'Delete',
  'decks.edit_card.restore': 'restore',
  'decks.card.related_words': 'Related:',
  'decks.delete_dialog.title': 'Delete {{language}}?',
  'decks.delete_dialog.cannot_undo': 'This action cannot be undone.',
  'decks.delete_dialog.yes': 'Yes',
  'decks.delete_dialog.no': 'No, thanks',
  'decks.export.between_columns': 'Between card columns',
  'decks.export.tab': 'Tab',
  'decks.export.comma': 'Comma [ , ]',
  'decks.export.custom': 'Custom',
  'decks.export.between_cards': 'Between cards',
  'decks.export.new_line': 'New line',
  'decks.export.semicolon': 'Semicolon [ ; ]',
  'decks.export.old_cards_warning':
    "Cards created before October 27, 2025 can't be exported.",
  'decks.export.why': 'Why?',
  'decks.export.copy_csv': 'Copy the generated CSV.',
  'decks.export.copy_all': 'Copy all',
  'decks.export.download': 'Download {{fileName}}',
  'decks.lexicala_dialog.p1': 'Vocably was built before the AI era.',
  'decks.lexicala_dialog.p2':
    'Back then, the only way to offer quality flashcards was through a paid dictionary provider.',
  'decks.lexicala_dialog.p3':
    'In October 2025, that provider informed me that I violated their Terms of Service by letting users export cards.',
  'decks.lexicala_dialog.p4':
    'On October 27, 2025, Vocably switched to fully AI-generated flashcards.',
  'decks.lexicala_dialog.p5':
    "Cards created before October 27, 2025 can't be exported due to legal restrictions.",
  'decks.lexicala_dialog.close': 'Close',
  'decks.no_decks.no_cards': 'There are no cards in this collection yet.',
  'decks.study.previous_card': 'Previous card',
  'decks.study.previous_card_locked':
    'On the free plan, you can go back to a previous card once per session. With Premium, you can go back as often as you like.',
  'decks.study.next_card': 'Next card',
  'decks.study.loading': 'Study session...',
  'decks.study.reload': 'Please reload the page to try again.',

  // Membership
  'membership.title': 'Membership',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Active',
  'membership.plan_desc': 'You have full access to every Vocably feature.',
  'membership.access': 'Access',
  'membership.complimentary': 'Complimentary',
  'membership.renews_on': 'Renews on',
  'membership.ends_on': 'Ends on',
  'membership.billed_through': 'Billed through',
  'membership.included': "What's included",
  'membership.unlimited_cards': 'Unlimited new cards per day',
  'membership.retry': 'Try again',
  'membership.loading': 'Checking membership status...',
  'membership.why': 'Why?',
  'membership.manage': 'Manage your subscription',
  'membership.error': 'Unable to load your membership status',
  'membership.why_paid.title': "I don't know",
  'membership.why_paid.possible_reasons': 'Possible reasons are:',
  'membership.why_paid.first_users':
    'You are one of the first active users of Vocably',
  'membership.why_paid.like_you': 'I like you',
  'membership.why_paid.enjoy': 'Anyway, enjoy your Premium.',
  'membership.why_paid.rate': 'Want to help this project? Rate it on',
  'membership.why_paid.close': 'Close',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Created for people who learn languages through active use',
  'membership_selector.feature1.title': 'See a new word in a desktop browser?',
  'membership_selector.feature1.desc1':
    'Use Chrome or Safari extensions to quickly select, translate, and generate flashcards with a single click.',
  'membership_selector.feature1.desc2':
    'iOS users can also take advantage of the iOS Safari extension for iPhone and iPad.',
  'membership_selector.feature2.title': 'See a new word in any Android app?',
  'membership_selector.feature2.desc1':
    'Select it and share with Vocably to translate and generate flashcards.',
  'membership_selector.feature2.desc2': 'Select and tap',
  'membership_selector.feature3.title': 'See a new word in real life?',
  'membership_selector.feature3.desc':
    'Use Vocably Mobile App for iOS and Android instead of Google Translate to translate and automatically generate a flashcard.',
  'membership_selector.feature4.title':
    "Want to say something but don't know a word?",
  'membership_selector.feature4.desc':
    'Find the right word in your native language using the Vocably Mobile App for iOS and Android. Save it as a flashcard to review later.',
  'membership_selector.feature5.title':
    'Seamlessly works with most e-book readers for Android',
  'membership_selector.feature5.desc':
    'Tap any word in an e-book to see its translations and save it as a high-quality flashcard.',
  'membership_selector.feature6.title':
    'All of your cards are saved in the cloud',
  'membership_selector.feature6.desc':
    'You can study them using an integrated SRS system on any of your mobile devices (iOS or Android), as well as directly in a web browser.',
  'membership_selector.comparison_title':
    'Difference between the Free and Premium',
  'membership_selector.unlimited_translations': 'Unlimited translations',
  'membership_selector.unlimited_collections': 'Unlimited card collections',
  'membership_selector.unlimited_sessions': 'Unlimited study sessions',
  'membership_selector.unlimited_decks': 'Unlimited language collections',
  'membership_selector.cloud_storage':
    'Cards are stored in the cloud and available on all the platforms',
  'membership_selector.card_saving':
    'When the collection reaches {{count}} cards,',
  'membership_selector.cards_per_day':
    'you can add no more than {{count}} cards per day',
  'membership_selector.unlimited': 'you can add as many cards as you want',
  'membership_selector.previous_card':
    'Go back to a previous card while studying',
  'membership_selector.once_per_session': 'Once per session',
  'membership_selector.frequency_indicator': 'Frequency indicator',
  'membership_selector.limited': 'Limited',
  'membership_selector.unlimited_short': 'Unlimited',
  'membership_selector.social_proof':
    "Vocably is the only tool that fully focuses on the needs of people who are actively learning languages. It's a new product, but hundreds of people already use it for real-world language practice.",
  'membership_selector.per_month': 'Per month',
  'membership_selector.monthly': 'Monthly',
  'membership_selector.yearly': 'Yearly',
  'membership_selector.billed_monthly': 'Billed monthly',
  'membership_selector.billed_yearly': '{{total}} billed yearly',
  'membership_selector.start_trial': 'Start free trial',
  'membership_selector.secure_payment': 'Secure payment',
  'membership_selector.cancel_anytime': 'Cancel anytime',
  'membership_selector.free_trial_3_days': '3-day free trial',
  'membership_selector.free_trial_7_days': '7-day free trial',
  'membership_selector.total': 'Total',
  'membership_selector.select': 'Select',
  'membership_selector.trial_3_days': 'Try 3 days for free.',
  'membership_selector.trial_7_days': 'Try 7 days for free.',
  'membership_selector.cancel': 'Cancel any time.',
  'membership_selector.cards_stay':
    'All your saved cards will stay in your collection if you decide to cancel your subscription.',
  'membership_selector.best_value': 'Best value',
  'membership_selector.save': 'Save {{percent}}%',
  'membership_selector.free': 'Free',
  'membership_selector.premium': 'Premium',
  'membership_selector.features_title': 'Learn words wherever you meet them',

  // Settings
  'settings.title': 'Settings',
  'settings.account': 'Account',
  'settings.email': 'Email',
  'settings.create_account_title': 'Create a free account',
  'settings.create_account_desc':
    'Save words as flashcards, study them with spaced repetition and sync them between the browser extension and the mobile app.',
  'settings.create_account': 'Create an account',
  'settings.have_account': 'Already have an account?',
  'settings.sign_in': 'Sign in',
  'settings.help': 'Help & support',
  'settings.getting_started': 'Getting started',
  'settings.getting_started_desc': 'A quick walkthrough to set up Vocably.',
  'settings.open_guide': 'Open guide',
  'settings.mobile_app': 'Mobile app',
  'settings.danger_zone': 'Danger zone',
  'settings.delete_account_desc':
    'Permanently delete your account and all your cards. This action cannot be undone.',
  'settings.delete': 'Delete',
  'settings.need_help': 'Need help?',
  'settings.contact': 'Contact',
  'settings.respond_everyone': 'I respond to everyone.',
  'settings.study_settings': 'Study settings',
  'settings.max_cards': 'Maximum cards per study session',
  'settings.max_new_cards_per_day': 'Maximum new cards per day',
  'settings.max_new_cards_per_day_hint':
    'This option only makes sense for experienced users who have a lot of new cards stacked in the "New" group.',
  'settings.random_select': 'Randomly select cards to study',
  'settings.random_warning':
    'Enabling this option is generally a <strong>bad idea</strong>. This option disables the smart study algorithm. People who disable the smart study algorithm eventually get frustrated with their study progress.',
  'settings.read_how':
    'Read how Vocably uses the smart study algorithm to help you learn more words in a shorter time.',
  'settings.sync_cards': 'Sync your cards across desktop and mobile.',
  'settings.mobile_features':
    'The mobile app also includes exclusive features like:',
  'settings.feature_tags': 'Group with Tags',
  'settings.feature_ai_dict': 'AI Dictionary',
  'settings.feature_prompts': 'Prompt-Based Collections Generation',
  'settings.scan_qr': 'Scan the QR code to install:',
  'settings.interface_language': 'Interface language',
  'settings.signed_in_as': 'Signed in as {{email}}',
  'settings.delete_account': 'Delete my account',
  'settings.delete_dialog.title': 'Delete My Account',
  'settings.delete_dialog.confirm':
    'Are you sure you want to delete the account {{email}}? This action cannot be undone.',
  'settings.delete_dialog.yes': 'Yes',
  'settings.delete_dialog.no': 'No, thanks',
  'settings.study_steps.title': 'Study Steps',
  'settings.study_steps.premium_only': 'Available only for premium users.',
  'settings.study_steps.become_premium': 'Become a premium member.',
  'settings.study_steps.preview': 'Preview',
  'settings.study_steps.drag_to_reorder':
    'Drag to reorder, toggle to enable or disable.',
  'settings.study_steps.mf': 'Choose the correct translation',
  'settings.study_steps.sf': 'Recall the correct translation',
  'settings.study_steps.mb': 'Choose the correct word or phrase',
  'settings.study_steps.ab': 'Arrange the correct word or phrase by letters',
  'settings.study_steps.sb': 'Recall the correct word or phrase',

  // Feedback
  'feedback.title': 'Feedback',
  'feedback.p1':
    "Missing any features? Do you have questions, or would you like to share your thoughts about Vocably? I'd love to hear from you!",
  'feedback.p2':
    'I respond to every user. Typically it takes me a couple of days.',
  'feedback.p3': 'I will respond to you at your email address',
  'feedback.apple_email':
    'This seems like a secret Apple email you shared with me during registration, but no worries; it should work just fine.',
  'feedback.placeholder': 'Please type your message here...',
  'feedback.provide_email':
    'Please provide your email address so I can send a personal reply to your feedback.',
  'feedback.no_email':
    'Please include an email address right in the message so I can get back to you with an answer.',
  'feedback.send_anyway': 'Send anyway',
  'feedback.submit': 'Submit',
  'feedback.success':
    'Your message has been successfully sent. Here is what you sent:',
  'feedback.error':
    'Unfortunately, an error occurred while submitting your feedback. Could you please try again later?',

  // Import
  'import.title': 'Import Cards from CSV',
  'import.loading_decks': 'Loading collections...',
  'import.what_language': 'What language would you like to import?',
  'import.import_cards_for': 'Language for cards to import:',
  'import.csv_two_columns':
    'The CSV file must include two columns, separated by tabs',
  'import.copy_paste': 'Copy and paste from the Google Sheets, CSV file, or',
  'import.upload_csv': 'Upload CSV file',
  'import.placeholder': 'Paste your Google Sheets CSV data here.',
  'import.dont_know': "Don't know where to start?",
  'import.download_example': 'Download an example of CSV file',
  'import.csv_error':
    'Each line of CSV data must contain two values: a word/phrase and its translation. Values should be separated by tab',
  'import.trouble': 'Having trouble with the import?',
  'import.let_me_know': 'Let me know',
  'import.help_best': "— I'll do my best to help.",
  'import.preview': 'Preview',
  'import.add_tags': 'Add tags',
  'import.analysing': 'Analysing',
  'import.import_cards': 'Import Cards',
  'import.success.title': 'Your cards have been imported successfully.',
  'import.success.import_more': 'Import more cards',
  'import.success.go_to_cards': 'Go to your imported cards',
  'import.failure.title': 'Failure',
  'import.failure.error': 'There was an error during the import.',
  'import.failure.logged': "The error has been logged, and I'll check it out.",
  'import.failure.try_again': 'Please try again later.',
  'import.failure.close': 'Close',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'The requested page is not found.',

  // Preview Study Step
  'preview_step.loading': 'Study session...',
  'preview_step.completed': 'Step completed',
  'preview_step.completed_hint':
    'This is how the step will appear during your study sessions.',
  'preview_step.try_again': 'Try Again',
  'preview_step.back_to_settings': 'Back to Settings',

  // Android Translate
  'android_translate.loading': 'Loading example text...',
  'android_translate.how_to': 'To translate any word on any website or app:',
  'android_translate.step1': 'Select the word',
  'android_translate.step2': 'Click',
  'android_translate.step3': 'Click "Translate with Vocably"',
  'android_translate.try_it': 'Try it on this text',

  // Subscription
  'subscription.title': "You're all set!",
  'subscription.subtitle':
    'Thank you for supporting Vocably. Premium is now unlocked on all your devices.',
  'subscription.plan': 'Plan',
  'subscription.free_trial': 'Free trial',
  'subscription.trial_days': '{{days}} days',
  'subscription.status': 'Status',
  'subscription.view_membership': 'View membership',
  'subscription.start_learning': 'Start learning',
  'subscription.receipt': 'A receipt has been sent to your email.',

  // SRS
  'srs.card.space_hint': 'Space on the keyboard',
  'srs.card.show_question': 'Show the question',
  'srs.card.show_answer': 'Show the answer',
  'srs.card.clear_all': 'Clear all',
  'srs.card.left_arrow': 'Left arrow or 1 on the keyboard',
  'srs.card.weak': 'Weak',
  'srs.card.not_yet': 'Not yet',
  'srs.card.down_arrow': 'Bottom arrow or 2 on the keyboard',
  'srs.card.somewhat': 'Somewhat',
  'srs.card.almost': 'Almost',
  'srs.card.right_arrow': 'Right arrow or 3 on the keyboard',
  'srs.card.strong': 'Strong',
  'srs.card.got_it': 'Got it',
  'srs.success.one_more': 'Take one more round',
  'srs.success.finish': 'Finish',
  'srs.success.quote.0':
    'Perseverance is not a long race; it is many short races one after the other.',
  'srs.success.quote.1':
    'A river cuts through rock not because of its power, but because of its persistence.',
  'srs.success.quote.2': 'Persistence guarantees that results are inevitable.',
  'srs.success.quote.3':
    'Patience and persistence are the keys to unlocking greatness.',
  'srs.success.quote.4':
    'Every step forward, no matter how small, is progress.',
  'srs.success.quote.5':
    'Persistence turns dreams into reality; every effort is a seed for success.',
  'srs.success.quote.6':
    'Every time you push forward, you rewrite your story to include success.',
  'srs.success.quote.7':
    'Keep believing in yourself — your persistence is your superpower.',
  'srs.success.quote.8':
    'Success is built on the bricks of persistence, laid one by one.',
  'srs.success.quote.9':
    'The universe moves for those who never stop moving forward.',
  'srs.success.quote.10':
    'The energy you put in today fuels the success of tomorrow.',
  'srs.success.quote.11':
    'Persistence transforms the impossible into the inevitable.',
  'srs.success.quote.12':
    'Each word you learn brings you closer to understanding a new culture.',
  'srs.success.quote.13':
    "Language learning is a marathon, not a sprint. You're doing great!",
  'srs.success.quote.14':
    'Persistence is the secret ingredient in becoming fluent. Keep going!',
  'srs.success.quote.15':
    'Practice is the key to success in language learning. You are on the right track!',
  'srs.success.quote.16':
    'A second language is not just a skill, but a gift that keeps giving.',
  'srs.success.quote.17':
    "Each time you study, you're rewriting your brain for success.",
  'srs.success.quote.18': 'A language learner is a world explorer in disguise.',
  'srs.success.quote.19':
    "Every mistake you make while learning is proof that you're growing.",
  'srs.success.quote.20':
    'Languages are the keys to the world; every word you master unlocks new doors.',
  'srs.success.quote.21':
    "Fluency is not about speed; it's about showing up and practicing every day.",
  'srs.success.quote.22':
    "A new language doesn't just teach you words; it teaches you new ways of thinking.",
  'srs.success.quote.23':
    'Small, consistent efforts lead to big, life-changing results in language learning.',
  'srs.success.quote.24':
    "You'll never regret the time you spend learning a language — it's an investment in yourself.",
  'srs.success.quote.25':
    'Every language you learn adds a new dimension to your identity.',
  'srs.success.quote.26':
    'Even if it feels hard today, tomorrow your efforts will make you smile.',
  'srs.success.quote.27':
    'The journey to fluency is a story worth telling — keep writing it.',
  'srs.streak.consecutive_day': 'consecutive day.',
  'srs.streak.consecutive_days': 'consecutive days.',
  'srs.streak.days.0': 'Sun',
  'srs.streak.days.1': 'Mon',
  'srs.streak.days.2': 'Tue',
  'srs.streak.days.3': 'Wed',
  'srs.streak.days.4': 'Thu',
  'srs.streak.days.5': 'Fri',
  'srs.streak.days.6': 'Sat',
  'srs.reverse_front.guess_the': 'Guess the',
  'srs.reverse_front.type_in_the': 'Type in the',
  'srs.reverse_front.example': 'Example',
  'srs.reverse_front.examples': 'Examples',
  'srs.front.present_tenses': '(present: {{value}})',
  'srs.front.past_tenses': '(past: {{value}})',
  'srs.front.plural': '(plural: {{value}})',
  'srs.back.present': 'Present tense',
  'srs.back.past': 'Past tense',
  'srs.back.plural': 'Plural form',
  'srs.back.empty_card':
    'This card has no translations or definitions. Edit this card.',

  // Header
  'header.menu': 'Menu',
  'header.your_cards': 'Your cards',
  'header.setup': 'Setup Extension',
  'header.premium': 'Premium',
  'header.settings': 'System Settings',
  'header.import': 'Import',
  'header.feedback': 'Feedback',
  'header.pdf_reader': 'PDF Reader',
  'header.sign_out': 'Sign Out',
  'header.sign_in': 'Sign in',

  // Alert
  'alert.error': 'Error',

  // Back Button
  'back_button.back': 'Back',

  // Page Titles
  'page.sign_in': 'Sign In',
  'page.auto_sign_in': 'Auto Sign In',
  'page.sign_up': 'Create an Account',
  'page.verify_email': 'Confirm Email',
  'page.forgot_password': 'Forgot Password',
  'page.reset_password': 'Reset Password',
  'page.preview_study_step': 'Preview Study Step',
  'page.settings': 'Settings',
  'page.feedback': 'Feedback',
  'page.import_cards': 'Import Cards',
  'page.set_up': 'Set Up',
  'page.dashboard': 'Dashboard',
  'page.study': 'Study',
  'page.edit_deck': 'Edit Deck',
  'page.export_deck': 'Export Deck',
  'page.welcome': 'Welcome',
  'page.user_info': 'User Info',
  'page.uninstall': 'Uninstall',
  'page.ios_extension': 'iOS Safari Extension',
  'page.android_translate': 'Translate with Android',
  'page.subscribe': 'Subscribe',
  'page.subscription_success': 'Success',
  'page.try_out': 'Try out Vocably',
  'page.membership': 'Membership',

  // Uninstall Survey
  'uninstall.header': 'The extension has been uninstalled.',
  'uninstall.intro':
    "You've uninstalled the extension because there was something you didn't like.\nWhat was it? Maybe I can fix it in a future release.",
  'uninstall.reason.not_often': "I don't use it very often",
  'uninstall.reason.lost_motivation': 'I have lost my motivation',
  'uninstall.reason.dont_understand': "I don't understand how to use it",
  'uninstall.reason.translation_quality':
    "I'm not satisfied with the quality of translations",
  'uninstall.reason.use_something_else': 'I use something else',
  'uninstall.reason.other': 'Other',
  'uninstall.use_something_else_placeholder':
    'Please tell me what you use instead',
  'uninstall.other_placeholder': 'Please tell me what it is',
  'uninstall.email_invite':
    "I'm constantly improving Vocably, and there's a good chance your problem will be solved in a future release. Leave your email and I'll personally let you know once it's fixed.",
  'uninstall.email_placeholder': 'Your email (optional)',
  'uninstall.submit': 'Submit',
  'uninstall.success': 'Thank you for your feedback!',
  ...languageTranslations.en,
};
