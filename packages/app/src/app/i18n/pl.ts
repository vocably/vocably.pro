import { languageTranslations } from '@vocably/i18n';

export const pl = {
  'common.redirecting': 'Przekierowywanie...',
  'welcome.install_extension': 'Zainstaluj lub włącz rozszerzenie',
  'welcome.install_title': 'Już prawie gotowe',
  'welcome.install_lead':
    'Dodaj Vocably do przeglądarki, aby tłumaczyć słowa i frazy na dowolnej stronie i zamieniać je w fiszki.',
  'welcome.add_to': 'Dodaj do {{browser}}',
  'welcome.install_note':
    'Rozszerzenie jest już zainstalowane? Upewnij się, że jest włączone.',
  'welcome.unsupported_title': 'Ta przeglądarka nie jest jeszcze obsługiwana',
  'welcome.unsupported_lead':
    'Rozszerzenie Vocably działa w Chrome, Edge i Safari. Otwórz tę stronę w jednej z nich albo ucz się w drodze z aplikacją mobilną Vocably.',
  'welcome.get_mobile_app': 'Pobierz aplikację mobilną',
  'welcome.scan_qr': 'Albo zeskanuj kod QR telefonem:',
  'welcome.index.title': 'Witaj w Vocably',
  'welcome.index.lead':
    'Wybierz język, którego się uczysz, a potem wypróbuj Vocably na krótkim tekście.',
  'welcome.index.mother_tongue': 'Mój język ojczysty',
  'welcome.index.i_study': 'Uczę się',
  'welcome.index.show_more': 'Pokaż więcej języków',
  'welcome.index.show_less': 'Pokaż mniej języków',
  'welcome.index.multilang': 'Chcę uczyć się wielu języków.',
  'welcome.second.loading': 'Wczytywanie przykładowego tekstu...',
  'welcome.second.study_sentence':
    'Język, którego się uczysz: <strong class="text-emphasize">{{sourceLanguage}}</strong>, twój język ojczysty: <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Zmień',
  'welcome.second.try_select':
    'Aby zobaczyć, jak działa rozszerzenie, zaznacz dowolne słowo lub frazę w tekście poniżej.',
  'welcome.second.how_it_works': 'Jak to działa —',
  'welcome.second.three_steps': 'tylko 3 kroki',
  'welcome.second.step1_heading': 'Zaznacz',
  'welcome.second.step1_desc': 'Dowolne słowo lub frazę na dowolnej stronie.',
  'welcome.second.step2_heading': 'Poznaj znaczenie',
  'welcome.second.step2_desc': 'Vocably pokaże tłumaczenie i przykłady użycia.',
  'welcome.second.step3_heading': 'Zapisz i ucz się',
  'welcome.second.step3_desc':
    'Ucz się zapisanych słów bezpośrednio na tej stronie lub w aplikacji mobilnej.',
  'welcome.multilang.p1': 'Z Vocably nauka wielu języków jest bardzo wygodna.',
  'welcome.multilang.p2':
    'Rozszerzenie automatycznie rozpoznaje język odwiedzanej strony i wybiera właściwy język tłumaczenia.',
  'welcome.multilang.p3':
    'Aby zmienić język nauki i tłumaczenia, wystarczy wybrać go z listy.',
  'welcome.multilang.p4':
    'Na razie skup się na języku, którego najbardziej chcesz się uczyć.',
  'welcome.multilang.close': 'Zamknij',
  'welcome.generic.select_highlight': 'Zaznacz',
  'welcome.generic.select_rest':
    'dowolne słowo lub frazę na dowolnej stronie, aby zobaczyć ich znaczenie.',

  // Auth
  'auth.carousel.slide1_text1':
    'Błyskawiczne tłumaczenia uwzględniające kontekst na dowolnej stronie.',
  'auth.carousel.slide1_text2': 'Zapisuj tłumaczenia jako fiszki.',
  'auth.carousel.with_extension': 'Z rozszerzeniem dla {{browser}}',
  'auth.carousel.slide2':
    'Opanuj zapisane słowa dzięki interaktywnym quizom i pytaniom.',
  'auth.carousel.slide3': 'Tłumacz bezpośrednio z napisów na YouTube.',
  'auth.carousel.slide4': 'Tłumacz i zapisuj słowa podczas rozmów wideo.',
  'auth.carousel.slide5':
    'Nie znasz właściwego słowa? Wyszukaj je w swoim języku ojczystym.',
  'auth.carousel.welcome': 'Witaj w Vocably.',
  'auth.carousel.welcome_cta': 'Załóż konto, aby kontynuować.',
  'auth.sign_in.agree': 'Logując się, akceptujesz',
  'auth.sign_in.terms': 'Regulamin',
  'auth.sign_in.and': 'i',
  'auth.sign_in.privacy': 'Politykę prywatności',
  'auth.or': 'lub',
  'auth.email': 'E-mail',
  'auth.password': 'Hasło',
  'auth.show_password': 'Pokaż',
  'auth.hide_password': 'Ukryj',
  'auth.social.google': 'Kontynuuj z Google',
  'auth.social.apple': 'Kontynuuj z Apple',
  'auth.sign_in.submit': 'Zaloguj się',
  'auth.sign_in.forgot_password': 'Nie pamiętasz hasła?',
  'auth.sign_in.no_account': 'Nie masz konta?',
  'auth.sign_in.create_account': 'Załóż konto',
  'auth.sign_in.email_confirmed':
    'Twój e-mail został potwierdzony. Zaloguj się.',
  'auth.sign_up.submit': 'Załóż konto',
  'auth.sign_up.have_account': 'Masz już konto?',
  'auth.sign_up.sign_in': 'Zaloguj się',
  'auth.sign_up.agree': 'Zakładając konto, akceptujesz',
  'auth.verify.title': 'Potwierdź swój e-mail',
  'auth.verify.intro':
    'Kod potwierdzający został wysłany na adres {{email}}. Wpisz go poniżej, aby kontynuować.',
  'auth.verify.code': 'Kod potwierdzający',
  'auth.verify.submit': 'Potwierdź',
  'auth.verify.resend': 'Wyślij nowy kod',
  'auth.verify.resend_in': 'Wyślij nowy kod za {{seconds}} s',
  'auth.verify.resent': 'Nowy kod jest już w drodze.',
  'auth.verify.change_email': 'Użyj innego adresu e-mail',
  'auth.forgot.title': 'Zresetuj hasło',
  'auth.forgot.intro':
    'Wpisz e-mail, którego używasz w Vocably, a wyślę ci kod do ustawienia nowego hasła.',
  'auth.forgot.submit': 'Wyślij kod',
  'auth.forgot.back': 'Wróć do logowania',
  'auth.reset.title': 'Ustaw nowe hasło',
  'auth.reset.intro':
    'Jeśli istnieje konto dla {{email}}, kod resetujący jest już w drodze.',
  'auth.reset.code': 'Kod resetujący',
  'auth.reset.new_password': 'Nowe hasło',
  'auth.reset.submit': 'Zapisz i zaloguj się',
  'auth.password_rules.min_length': 'Co najmniej 8 znaków',
  'auth.password_rules.lowercase': 'Mała litera',
  'auth.password_rules.uppercase': 'Wielka litera',
  'auth.password_rules.digit': 'Cyfra',
  'auth.password_rules.symbol': 'Symbol, np. ! lub ?',
  'auth.errors.invalid_credentials': 'Nieprawidłowy e-mail lub hasło.',
  'auth.errors.user_not_confirmed': 'Najpierw potwierdź swój e-mail.',
  'auth.errors.username_exists': 'Konto z tym adresem e-mail już istnieje.',
  'auth.errors.email_taken_google':
    'Ten e-mail jest już używany przez konto logujące się przez Google. Kontynuuj z Google.',
  'auth.errors.email_taken_apple':
    'Ten e-mail jest już używany przez konto logujące się przez Apple. Kontynuuj z Apple.',
  'auth.errors.email_taken_google_or_apple':
    'Ten e-mail jest już używany przez konto logujące się przez Google lub Apple. Kontynuuj z jednym z nich.',
  'auth.errors.email_taken_password':
    'Ten e-mail jest już używany przez konto z hasłem. Zaloguj się, podając e-mail i hasło.',
  'auth.errors.invalid_email': 'Wpisz prawidłowy adres e-mail.',
  'auth.errors.code_mismatch':
    'Ten kod jest nieprawidłowy. Sprawdź go i spróbuj ponownie.',
  'auth.errors.code_expired': 'Ten kod wygasł. Poproś o nowy.',
  'auth.errors.too_many_attempts':
    'Zbyt wiele prób. Odczekaj kilka minut i spróbuj ponownie.',
  'auth.errors.invalid_password': 'To hasło nie spełnia wymagań.',
  'auth.errors.network':
    'Nie można nawiązać połączenia. Sprawdź połączenie z internetem.',
  'auth.errors.cancelled': 'Logowanie zostało anulowane.',
  'auth.errors.unknown': 'Coś poszło nie tak. Spróbuj ponownie.',
  'auth.hands_free.not_installed':
    'Wygląda na to, że rozszerzenie przeglądarki nie jest zainstalowane lub włączone.',
  'auth.hands_free.please_install':
    'Zainstaluj lub włącz rozszerzenie i spróbuj ponownie.',
  'auth.hands_free.but_installed': 'Ale mam je zainstalowane',
  'auth.hands_free.safari_bug':
    'Prawdopodobnie to błąd Safari, który uniemożliwia wykrycie rozszerzenia.',
  'auth.hands_free.ios_steps_title': 'Oto, co trzeba zrobić:',
  'auth.hands_free.ios_step1':
    'Przejdź do Ustawień iOS -> Safari -> Rozszerzenia -> Vocably for Safari',
  'auth.hands_free.ios_step2': 'Wyłącz opcję „Zezwalaj na rozszerzenie”',
  'auth.hands_free.ios_step3': 'Zamknij Safari',
  'auth.hands_free.ios_step4':
    'Wróć do Ustawień iOS i ponownie włącz opcję „Zezwalaj na rozszerzenie” dla Vocably for Safari',
  'auth.hands_free.sorry': 'Przepraszam za utrudnienia — pracuję nad poprawką.',
  'auth.hands_free.restart_safari': 'Spróbuj ponownie uruchomić Safari.',
  'auth.hands_free.signing_in': 'Logowanie...',
  'auth.sign_in_success.loading': 'Wczytywanie danych profilu...',
  'auth.sign_in_success.signed_in': 'Logowanie zakończyło się pomyślnie.',
  'auth.sign_in_success.tab_can_close': 'Możesz już zamknąć tę kartę.',
  'auth.sign_in_success.close_tab': 'Zamknij tę kartę',
  'auth.sign_in_success.show_how': 'Pokaż mi, jak działa Vocably',
  'auth.sign_out.signed_out': 'Wylogowanie zakończyło się pomyślnie.',
  'auth.sign_out.go_to_sign_in': 'Przejdź do logowania',

  // Decks
  'decks.loading': 'Wczytywanie kolekcji...',
  'decks.loading_cards': 'Wczytywanie fiszek...',
  'decks.dashboard.study': 'Ucz się',
  'decks.dashboard.edit_deck': 'Edytuj kolekcję',
  'decks.dashboard.cards_without_tags': 'Fiszki bez tagów',
  'decks.dashboard.tags': 'Tagi',
  'decks.dashboard.due': 'Na dziś',
  'decks.dashboard.new': 'Nowe',
  'decks.dashboard.total': 'Razem',
  'decks.dashboard.expired': 'Do nadrobienia',
  'decks.dashboard.tomorrow': 'Jutro',
  'decks.dashboard.study_section': 'Ucz się: {{section}}',
  'decks.dashboard.nothing_to_study':
    'Wszystkie fiszki na dziś są gotowe. Wróć jutro, aby uczyć się dalej.',
  'decks.dashboard.recently_added': 'Ostatnio dodane',
  'decks.dashboard.view_all': 'Zobacz wszystkie fiszki ({{count}})',
  'decks.edit.export_deck': 'Eksportuj kolekcję',
  'decks.edit.delete_deck': 'Usuń kolekcję',
  'decks.card_form.source': 'Słowo lub fraza',
  'decks.card_form.part_of_speech': 'Część mowy',
  'decks.card_form.examples': 'Przykłady',
  'decks.card_form.side_a': 'Dodatkowy przód fiszki',
  'decks.card_form.side_b': 'Dodatkowy tył fiszki',
  'decks.card_form.related_words': 'Powiązane słowa',
  'decks.card_form.translation': 'Tłumaczenie',
  'decks.card_form.definition': 'Definicja',
  'decks.card_form.save': 'Zapisz',
  'decks.card_form.cancel': 'Anuluj',
  'decks.edit_card.edit': 'Edytuj',
  'decks.edit_card.delete': 'Usuń',
  'decks.edit_card.restore': 'przywróć',
  'decks.card.related_words': 'Powiązane:',
  'decks.delete_dialog.title': 'Usunąć: {{language}}?',
  'decks.delete_dialog.cannot_undo': 'Tej czynności nie można cofnąć.',
  'decks.delete_dialog.yes': 'Tak',
  'decks.delete_dialog.no': 'Nie, dziękuję',
  'decks.export.between_columns': 'Między kolumnami fiszki',
  'decks.export.tab': 'Tabulator',
  'decks.export.comma': 'Przecinek [ , ]',
  'decks.export.custom': 'Własny',
  'decks.export.between_cards': 'Między fiszkami',
  'decks.export.new_line': 'Nowa linia',
  'decks.export.semicolon': 'Średnik [ ; ]',
  'decks.export.old_cards_warning':
    'Fiszek utworzonych przed 27 października 2025 r. nie można eksportować.',
  'decks.export.why': 'Dlaczego?',
  'decks.export.copy_csv': 'Skopiuj wygenerowany plik CSV.',
  'decks.export.copy_all': 'Kopiuj wszystko',
  'decks.export.download': 'Pobierz {{fileName}}',
  'decks.lexicala_dialog.p1': 'Vocably powstało przed erą AI.',
  'decks.lexicala_dialog.p2':
    'Wtedy jedynym sposobem na dobre fiszki był płatny dostawca słownika.',
  'decks.lexicala_dialog.p3':
    'W październiku 2025 r. ten dostawca poinformował mnie, że umożliwienie użytkownikom eksportu fiszek narusza jego Warunki korzystania z usługi.',
  'decks.lexicala_dialog.p4':
    '27 października 2025 r. Vocably przeszło na fiszki w pełni generowane przez AI.',
  'decks.lexicala_dialog.p5':
    'Fiszek utworzonych przed 27 października 2025 r. nie można eksportować z powodu ograniczeń prawnych.',
  'decks.lexicala_dialog.close': 'Zamknij',
  'decks.no_decks.no_cards': 'W tej kolekcji nie ma jeszcze fiszek.',
  'decks.study.previous_card': 'Poprzednia fiszka',
  'decks.study.previous_card_locked':
    'W planie darmowym możesz wrócić do poprzedniej fiszki raz na sesję. Z Premium możesz wracać, ile razy chcesz.',
  'decks.study.next_card': 'Następna fiszka',
  'decks.study.loading': 'Sesja nauki...',
  'decks.study.reload': 'Odśwież stronę, aby spróbować ponownie.',

  // Membership
  'membership.title': 'Członkostwo',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Aktywne',
  'membership.plan_desc': 'Masz pełny dostęp do wszystkich funkcji Vocably.',
  'membership.access': 'Dostęp',
  'membership.complimentary': 'Bezpłatny',
  'membership.renews_on': 'Odnowienie',
  'membership.ends_on': 'Koniec',
  'membership.billed_through': 'Płatność przez',
  'membership.included': 'Co obejmuje',
  'membership.unlimited_cards': 'Bez limitu nowych fiszek dziennie',
  'membership.retry': 'Spróbuj ponownie',
  'membership.loading': 'Sprawdzanie statusu członkostwa...',
  'membership.why': 'Dlaczego?',
  'membership.manage': 'Zarządzaj subskrypcją',
  'membership.error': 'Nie udało się wczytać statusu członkostwa',
  'membership.why_paid.title': 'Nie wiem',
  'membership.why_paid.possible_reasons': 'Możliwe powody:',
  'membership.why_paid.first_users':
    'Należysz do pierwszych aktywnych użytkowników Vocably',
  'membership.why_paid.like_you': 'Lubię cię',
  'membership.why_paid.enjoy': 'Tak czy inaczej, ciesz się Premium.',
  'membership.why_paid.rate': 'Chcesz pomóc temu projektowi? Oceń go w',
  'membership.why_paid.close': 'Zamknij',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Stworzone dla osób, które uczą się języków, aktywnie ich używając',
  'membership_selector.feature1.title':
    'Widzisz nowe słowo w przeglądarce na komputerze?',
  'membership_selector.feature1.desc1':
    'Używaj rozszerzeń dla Chrome lub Safari, aby szybko zaznaczać, tłumaczyć i tworzyć fiszki jednym kliknięciem.',
  'membership_selector.feature1.desc2':
    'Na iPhonie i iPadzie możesz też korzystać z rozszerzenia Safari dla iOS.',
  'membership_selector.feature2.title':
    'Widzisz nowe słowo w dowolnej aplikacji na Androidzie?',
  'membership_selector.feature2.desc1':
    'Zaznacz je i udostępnij do Vocably, aby je przetłumaczyć i utworzyć fiszki.',
  'membership_selector.feature2.desc2': 'Zaznacz i dotknij',
  'membership_selector.feature3.title':
    'Widzisz nowe słowo w prawdziwym życiu?',
  'membership_selector.feature3.desc':
    'Zamiast Tłumacza Google używaj aplikacji mobilnej Vocably na iOS i Androida, aby tłumaczyć i automatycznie tworzyć fiszki.',
  'membership_selector.feature4.title':
    'Chcesz coś powiedzieć, ale nie znasz słowa?',
  'membership_selector.feature4.desc':
    'Znajdź właściwe słowo w swoim języku ojczystym w aplikacji mobilnej Vocably na iOS i Androida. Zapisz je jako fiszkę, aby powtórzyć je później.',
  'membership_selector.feature5.title':
    'Działa z większością czytników e-booków na Androida',
  'membership_selector.feature5.desc':
    'Dotknij dowolnego słowa w e-booku, aby zobaczyć jego tłumaczenia i zapisać je jako dopracowaną fiszkę.',
  'membership_selector.feature6.title':
    'Wszystkie twoje fiszki są zapisane w chmurze',
  'membership_selector.feature6.desc':
    'Możesz uczyć się ich dzięki wbudowanemu systemowi SRS na dowolnym urządzeniu mobilnym (iOS lub Android) oraz bezpośrednio w przeglądarce.',
  'membership_selector.comparison_title':
    'Różnice między planem Free a Premium',
  'membership_selector.unlimited_translations': 'Nieograniczone tłumaczenia',
  'membership_selector.unlimited_collections': 'Nieograniczone kolekcje fiszek',
  'membership_selector.unlimited_sessions': 'Nieograniczone sesje nauki',
  'membership_selector.unlimited_decks': 'Nieograniczone kolekcje językowe',
  'membership_selector.cloud_storage':
    'Fiszki są przechowywane w chmurze i dostępne na wszystkich platformach',
  'membership_selector.card_saving': 'Gdy kolekcja osiągnie {{count}} fiszek,',
  'membership_selector.cards_per_day':
    'możesz dodawać nie więcej niż {{count}} fiszek dziennie',
  'membership_selector.unlimited': 'możesz dodawać dowolnie dużo fiszek',
  'membership_selector.previous_card':
    'Powrót do poprzedniej fiszki podczas nauki',
  'membership_selector.once_per_session': 'Raz na sesję',
  'membership_selector.frequency_indicator': 'Wskaźnik częstotliwości',
  'membership_selector.limited': 'Ograniczony',
  'membership_selector.unlimited_short': 'Bez limitu',
  'membership_selector.social_proof':
    'Vocably to jedyne narzędzie w pełni skupione na potrzebach osób, które aktywnie uczą się języków. To nowy produkt, ale setki osób już używają go do praktyki językowej w prawdziwym życiu.',
  'membership_selector.per_month': 'Miesięcznie',
  'membership_selector.monthly': 'Miesięczny',
  'membership_selector.yearly': 'Roczny',
  'membership_selector.billed_monthly': 'Płatność co miesiąc',
  'membership_selector.billed_yearly': '{{total}} płatne raz w roku',
  'membership_selector.start_trial': 'Rozpocznij bezpłatny okres próbny',
  'membership_selector.secure_payment': 'Bezpieczna płatność',
  'membership_selector.cancel_anytime': 'Anuluj w dowolnej chwili',
  'membership_selector.free_trial_3_days': '3 dni za darmo',
  'membership_selector.free_trial_7_days': '7 dni za darmo',
  'membership_selector.total': 'Razem',
  'membership_selector.select': 'Wybierz',
  'membership_selector.trial_3_days': 'Wypróbuj 3 dni za darmo.',
  'membership_selector.trial_7_days': 'Wypróbuj 7 dni za darmo.',
  'membership_selector.cancel': 'Anuluj w dowolnej chwili.',
  'membership_selector.cards_stay':
    'Jeśli zrezygnujesz z subskrypcji, wszystkie zapisane fiszki zostaną w twojej kolekcji.',
  'membership_selector.best_value': 'Najlepsza oferta',
  'membership_selector.save': 'Oszczędzasz {{percent}}%',
  'membership_selector.free': 'Free',
  'membership_selector.premium': 'Premium',
  'membership_selector.features_title': 'Ucz się słów tam, gdzie je spotykasz',

  // Settings
  'settings.title': 'Ustawienia',
  'settings.account': 'Konto',
  'settings.email': 'E-mail',
  'settings.create_account_title': 'Załóż darmowe konto',
  'settings.create_account_desc':
    'Zapisuj słowa jako fiszki, ucz się ich metodą powtórek w odstępach i synchronizuj je między rozszerzeniem przeglądarki a aplikacją mobilną.',
  'settings.create_account': 'Załóż konto',
  'settings.have_account': 'Masz już konto?',
  'settings.sign_in': 'Zaloguj się',
  'settings.help': 'Pomoc i wsparcie',
  'settings.getting_started': 'Pierwsze kroki',
  'settings.getting_started_desc': 'Krótki przewodnik po konfiguracji Vocably.',
  'settings.open_guide': 'Otwórz przewodnik',
  'settings.mobile_app': 'Aplikacja mobilna',
  'settings.danger_zone': 'Strefa zagrożenia',
  'settings.delete_account_desc':
    'Trwale usuń konto i wszystkie fiszki. Tej czynności nie można cofnąć.',
  'settings.delete': 'Usuń',
  'settings.need_help': 'Potrzebujesz pomocy?',
  'settings.contact': 'Kontakt',
  'settings.respond_everyone': 'Odpowiadam każdemu.',
  'settings.study_settings': 'Ustawienia nauki',
  'settings.max_cards': 'Maksymalna liczba fiszek na sesję nauki',
  'settings.max_new_cards_per_day': 'Maksymalna liczba nowych fiszek dziennie',
  'settings.max_new_cards_per_day_hint':
    'Ta opcja ma sens tylko dla doświadczonych użytkowników, którzy mają dużo fiszek w grupie „Nowe”.',
  'settings.random_select': 'Losowo wybieraj fiszki do nauki',
  'settings.random_warning':
    'Włączenie tej opcji to zazwyczaj <strong>zły pomysł</strong>. Wyłącza ona inteligentny algorytm nauki. Osoby, które go wyłączają, z czasem tracą zapał, widząc swoje postępy.',
  'settings.read_how':
    'Przeczytaj, jak Vocably wykorzystuje inteligentny algorytm nauki, aby pomóc ci zapamiętać więcej słów w krótszym czasie.',
  'settings.sync_cards': 'Synchronizuj fiszki między komputerem a telefonem.',
  'settings.mobile_features':
    'Aplikacja mobilna ma też wyjątkowe funkcje, takie jak:',
  'settings.feature_tags': 'Grupowanie za pomocą tagów',
  'settings.feature_ai_dict': 'Słownik AI',
  'settings.feature_prompts': 'Generowanie kolekcji na podstawie poleceń',
  'settings.scan_qr': 'Zeskanuj kod QR, aby zainstalować:',
  'settings.interface_language': 'Język interfejsu',
  'settings.signed_in_as': 'Zalogowano jako {{email}}',
  'settings.delete_account': 'Usuń moje konto',
  'settings.delete_dialog.title': 'Usuń moje konto',
  'settings.delete_dialog.confirm':
    'Czy na pewno chcesz usunąć konto {{email}}? Tej czynności nie można cofnąć.',
  'settings.delete_dialog.yes': 'Tak',
  'settings.delete_dialog.no': 'Nie, dziękuję',
  'settings.study_steps.title': 'Kroki nauki',
  'settings.study_steps.premium_only':
    'Dostępne tylko dla użytkowników Premium.',
  'settings.study_steps.become_premium': 'Przejdź na Premium.',
  'settings.study_steps.preview': 'Podgląd',
  'settings.study_steps.drag_to_reorder':
    'Przeciągnij, aby zmienić kolejność; przełącz, aby włączyć lub wyłączyć.',
  'settings.study_steps.mf': 'Wybierz poprawne tłumaczenie',
  'settings.study_steps.sf': 'Przypomnij sobie poprawne tłumaczenie',
  'settings.study_steps.mb': 'Wybierz poprawne słowo lub frazę',
  'settings.study_steps.ab': 'Ułóż poprawne słowo lub frazę z liter',
  'settings.study_steps.sb': 'Przypomnij sobie poprawne słowo lub frazę',

  // Feedback
  'feedback.title': 'Opinia',
  'feedback.p1':
    'Brakuje ci jakichś funkcji? Masz pytania albo chcesz podzielić się opinią o Vocably? Chętnie się dowiem!',
  'feedback.p2':
    'Odpowiadam każdemu użytkownikowi. Zwykle zajmuje mi to kilka dni.',
  'feedback.p3': 'Odpowiem na twój adres e-mail',
  'feedback.apple_email':
    'Wygląda na to, że to prywatny adres e-mail Apple podany podczas rejestracji, ale bez obaw — powinien działać bez problemu.',
  'feedback.placeholder': 'Wpisz tutaj swoją wiadomość...',
  'feedback.provide_email':
    'Podaj swój adres e-mail, aby otrzymać osobistą odpowiedź na swoją opinię.',
  'feedback.no_email':
    'Podaj adres e-mail bezpośrednio w wiadomości, aby odpowiedź mogła do ciebie dotrzeć.',
  'feedback.send_anyway': 'Wyślij mimo to',
  'feedback.submit': 'Wyślij',
  'feedback.success': 'Wiadomość została wysłana. Oto jej treść:',
  'feedback.error':
    'Niestety podczas wysyłania opinii wystąpił błąd. Spróbuj ponownie później.',

  // Import
  'import.title': 'Import fiszek z CSV',
  'import.loading_decks': 'Wczytywanie kolekcji...',
  'import.what_language': 'Jaki język chcesz zaimportować?',
  'import.import_cards_for': 'Język importowanych fiszek:',
  'import.csv_two_columns':
    'Plik CSV musi zawierać dwie kolumny oddzielone tabulatorami',
  'import.copy_paste': 'Skopiuj i wklej dane z Arkuszy Google, pliku CSV lub',
  'import.upload_csv': 'Prześlij plik CSV',
  'import.placeholder': 'Wklej tutaj dane CSV z Arkuszy Google.',
  'import.dont_know': 'Nie wiesz, od czego zacząć?',
  'import.download_example': 'Pobierz przykładowy plik CSV',
  'import.csv_error':
    'Każdy wiersz danych CSV musi zawierać dwie wartości: słowo lub frazę i jej tłumaczenie. Wartości powinny być oddzielone tabulatorem',
  'import.trouble': 'Masz problem z importem?',
  'import.let_me_know': 'Daj mi znać',
  'import.help_best': '— zrobię wszystko, co w mojej mocy, aby pomóc.',
  'import.preview': 'Podgląd',
  'import.add_tags': 'Dodaj tagi',
  'import.analysing': 'Analizowanie',
  'import.import_cards': 'Importuj fiszki',
  'import.success.title': 'Fiszki zostały zaimportowane.',
  'import.success.import_more': 'Importuj więcej fiszek',
  'import.success.go_to_cards': 'Przejdź do zaimportowanych fiszek',
  'import.failure.title': 'Błąd',
  'import.failure.error': 'Podczas importu wystąpił błąd.',
  'import.failure.logged': 'Błąd został zapisany i sprawdzę go.',
  'import.failure.try_again': 'Spróbuj ponownie później.',
  'import.failure.close': 'Zamknij',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'Nie znaleziono strony.',

  // Preview Study Step
  'preview_step.loading': 'Sesja nauki...',
  'preview_step.completed': 'Krok ukończony',
  'preview_step.completed_hint': 'Tak ten krok będzie wyglądał podczas nauki.',
  'preview_step.try_again': 'Spróbuj ponownie',
  'preview_step.back_to_settings': 'Wróć do ustawień',

  // Android Translate
  'android_translate.loading': 'Wczytywanie przykładowego tekstu...',
  'android_translate.how_to':
    'Aby przetłumaczyć dowolne słowo na dowolnej stronie lub w aplikacji:',
  'android_translate.step1': 'Zaznacz słowo',
  'android_translate.step2': 'Kliknij',
  'android_translate.step3': 'Kliknij „Przetłumacz z Vocably”',
  'android_translate.try_it': 'Wypróbuj na tym tekście',

  // Subscription
  'subscription.title': 'Wszystko gotowe!',
  'subscription.subtitle':
    'Dziękuję za wsparcie Vocably. Premium jest teraz odblokowane na wszystkich twoich urządzeniach.',
  'subscription.plan': 'Plan',
  'subscription.free_trial': 'Bezpłatny okres próbny',
  'subscription.trial_days': 'Liczba dni: {{days}}',
  'subscription.status': 'Status',
  'subscription.view_membership': 'Zobacz członkostwo',
  'subscription.start_learning': 'Zacznij naukę',
  'subscription.receipt': 'Potwierdzenie płatności zostało wysłane e-mailem.',

  // SRS
  'srs.card.space_hint': 'Spacja na klawiaturze',
  'srs.card.show_question': 'Pokaż pytanie',
  'srs.card.show_answer': 'Pokaż odpowiedź',
  'srs.card.clear_all': 'Wyczyść wszystko',
  'srs.card.left_arrow': 'Strzałka w lewo lub 1 na klawiaturze',
  'srs.card.weak': 'Słabo',
  'srs.card.not_yet': 'Jeszcze nie',
  'srs.card.down_arrow': 'Strzałka w dół lub 2 na klawiaturze',
  'srs.card.somewhat': 'Średnio',
  'srs.card.almost': 'Prawie',
  'srs.card.right_arrow': 'Strzałka w prawo lub 3 na klawiaturze',
  'srs.card.strong': 'Dobrze',
  'srs.card.got_it': 'Mam to',
  'srs.success.one_more': 'Jeszcze jedna runda',
  'srs.success.finish': 'Zakończ',
  'srs.success.quote.0':
    'Wytrwałość to nie jeden długi bieg, lecz wiele krótkich biegów, jeden po drugim.',
  'srs.success.quote.1':
    'Rzeka przecina skałę nie dzięki swojej sile, lecz dzięki wytrwałości.',
  'srs.success.quote.2': 'Wytrwałość sprawia, że rezultaty są nieuniknione.',
  'srs.success.quote.3': 'Cierpliwość i wytrwałość to klucze do wielkości.',
  'srs.success.quote.4': 'Każdy krok naprzód, nawet najmniejszy, to postęp.',
  'srs.success.quote.5':
    'Wytrwałość zamienia marzenia w rzeczywistość; każdy wysiłek to ziarno sukcesu.',
  'srs.success.quote.6':
    'Za każdym razem, gdy idziesz naprzód, dopisujesz sukces do swojej historii.',
  'srs.success.quote.7': 'Wierz w siebie — twoja wytrwałość to twoja supermoc.',
  'srs.success.quote.8':
    'Sukces buduje się z cegieł wytrwałości, układanych jedna po drugiej.',
  'srs.success.quote.9':
    'Świat sprzyja tym, którzy nigdy nie przestają iść naprzód.',
  'srs.success.quote.10':
    'Energia, którą wkładasz dziś, napędza jutrzejszy sukces.',
  'srs.success.quote.11': 'Wytrwałość zamienia niemożliwe w nieuniknione.',
  'srs.success.quote.12':
    'Każde poznane słowo przybliża cię do zrozumienia nowej kultury.',
  'srs.success.quote.13':
    'Nauka języka to maraton, nie sprint. Świetnie ci idzie!',
  'srs.success.quote.14':
    'Wytrwałość to sekretny składnik płynności. Tak trzymaj!',
  'srs.success.quote.15':
    'Praktyka to klucz do sukcesu w nauce języków. Jesteś na dobrej drodze!',
  'srs.success.quote.16':
    'Drugi język to nie tylko umiejętność, ale dar, który wciąż procentuje.',
  'srs.success.quote.17':
    'Za każdym razem, gdy się uczysz, programujesz swój mózg na sukces.',
  'srs.success.quote.18':
    'Osoba ucząca się języka to odkrywca świata w przebraniu.',
  'srs.success.quote.19':
    'Każdy błąd popełniony podczas nauki to dowód, że się rozwijasz.',
  'srs.success.quote.20':
    'Języki to klucze do świata; każde opanowane słowo otwiera nowe drzwi.',
  'srs.success.quote.21':
    'Płynność to nie kwestia szybkości, lecz codziennej obecności i praktyki.',
  'srs.success.quote.22':
    'Nowy język uczy nie tylko słów, ale też nowych sposobów myślenia.',
  'srs.success.quote.23':
    'Małe, regularne wysiłki prowadzą do wielkich, zmieniających życie rezultatów w nauce języka.',
  'srs.success.quote.24':
    'Nigdy nie pożałujesz czasu spędzonego na nauce języka — to inwestycja w siebie.',
  'srs.success.quote.25':
    'Każdy nowy język dodaje nowy wymiar twojej tożsamości.',
  'srs.success.quote.26':
    'Nawet jeśli dziś jest trudno, jutro twój wysiłek wywoła uśmiech na twojej twarzy.',
  'srs.success.quote.27':
    'Droga do płynności to historia warta opowiedzenia — pisz ją dalej.',
  'srs.streak.consecutive_day': 'dzień z rzędu.',
  'srs.streak.consecutive_days': 'dni z rzędu.',
  'srs.streak.days.0': 'Nd',
  'srs.streak.days.1': 'Pn',
  'srs.streak.days.2': 'Wt',
  'srs.streak.days.3': 'Śr',
  'srs.streak.days.4': 'Cz',
  'srs.streak.days.5': 'Pt',
  'srs.streak.days.6': 'Sb',
  'srs.reverse_front.guess_the': 'Zgadnij',
  'srs.reverse_front.type_in_the': 'Wpisz',
  'srs.reverse_front.example': 'Przykład',
  'srs.reverse_front.examples': 'Przykłady',
  'srs.front.present_tenses': '(czas teraźniejszy: {{value}})',
  'srs.front.past_tenses': '(czas przeszły: {{value}})',
  'srs.front.plural': '(liczba mnoga: {{value}})',
  'srs.back.present': 'Czas teraźniejszy',
  'srs.back.past': 'Czas przeszły',
  'srs.back.plural': 'Liczba mnoga',
  'srs.back.empty_card':
    'Ta fiszka nie ma tłumaczeń ani definicji. Edytuj tę fiszkę.',

  // Header
  'header.menu': 'Menu',
  'header.your_cards': 'Twoje fiszki',
  'header.setup': 'Konfiguracja rozszerzenia',
  'header.premium': 'Premium',
  'header.settings': 'Ustawienia',
  'header.import': 'Import',
  'header.feedback': 'Opinia',
  'header.pdf_reader': 'Czytnik PDF',
  'header.sign_out': 'Wyloguj się',
  'header.sign_in': 'Zaloguj się',

  // Alert
  'alert.error': 'Błąd',

  // Back Button
  'back_button.back': 'Wstecz',

  // Page Titles
  'page.sign_in': 'Logowanie',
  'page.auto_sign_in': 'Automatyczne logowanie',
  'page.sign_up': 'Zakładanie konta',
  'page.verify_email': 'Potwierdzenie e-maila',
  'page.forgot_password': 'Nie pamiętasz hasła',
  'page.reset_password': 'Resetowanie hasła',
  'page.preview_study_step': 'Podgląd kroku nauki',
  'page.settings': 'Ustawienia',
  'page.feedback': 'Opinia',
  'page.import_cards': 'Import fiszek',
  'page.set_up': 'Konfiguracja',
  'page.dashboard': 'Pulpit',
  'page.study': 'Nauka',
  'page.edit_deck': 'Edycja kolekcji',
  'page.export_deck': 'Eksport kolekcji',
  'page.welcome': 'Witaj',
  'page.user_info': 'Informacje o użytkowniku',
  'page.uninstall': 'Odinstalowanie',
  'page.ios_extension': 'Rozszerzenie Safari na iOS',
  'page.android_translate': 'Tłumaczenie na Androidzie',
  'page.subscribe': 'Subskrypcja',
  'page.subscription_success': 'Gotowe',
  'page.try_out': 'Wypróbuj Vocably',
  'page.membership': 'Członkostwo',

  // Uninstall Survey
  'uninstall.header': 'Rozszerzenie zostało odinstalowane.',
  'uninstall.intro':
    'Rozszerzenie zostało odinstalowane, bo coś się nie spodobało.\nCo to było? Może uda mi się to poprawić w kolejnej wersji.',
  'uninstall.reason.not_often': 'Nie używam go zbyt często',
  'uninstall.reason.lost_motivation': 'Brak mi motywacji',
  'uninstall.reason.dont_understand': 'Nie rozumiem, jak go używać',
  'uninstall.reason.translation_quality': 'Jakość tłumaczeń mnie nie zadowala',
  'uninstall.reason.use_something_else': 'Używam czegoś innego',
  'uninstall.reason.other': 'Inny powód',
  'uninstall.use_something_else_placeholder':
    'Napisz, czego używasz zamiast tego',
  'uninstall.other_placeholder': 'Napisz, co to jest',
  'uninstall.email_invite':
    'Stale ulepszam Vocably i jest duża szansa, że twój problem zostanie rozwiązany w kolejnej wersji. Zostaw swój e-mail, a osobiście dam ci znać, gdy to naprawię.',
  'uninstall.email_placeholder': 'Twój e-mail (opcjonalnie)',
  'uninstall.submit': 'Wyślij',
  'uninstall.success': 'Dziękuję za opinię!',
  ...languageTranslations.pl,
};
