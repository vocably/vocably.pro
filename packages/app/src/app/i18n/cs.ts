import { languageTranslations } from '@vocably/i18n';

export const cs = {
  'common.redirecting': 'Přesměrovávám...',
  'welcome.install_extension': 'Nainstalujte nebo zapněte rozšíření',
  'welcome.install_title': 'Už jste skoro tam',
  'welcome.install_lead':
    'Přidejte si Vocably do prohlížeče a překládejte slova a fráze na jakémkoli webu a měňte je v kartičky.',
  'welcome.add_to': 'Přidat do {{browser}}',
  'welcome.install_note':
    'Rozšíření už máte nainstalované? Ujistěte se, že je zapnuté.',
  'welcome.unsupported_title': 'Tento prohlížeč zatím není podporován',
  'welcome.unsupported_lead':
    'Rozšíření Vocably funguje v Chromu, Edgi a Safari. Otevřete tuto stránku v jednom z nich, nebo se učte kdekoli s mobilní aplikací Vocably.',
  'welcome.get_mobile_app': 'Stáhnout mobilní aplikaci',
  'welcome.scan_qr': 'Nebo naskenujte QR kód telefonem:',
  'welcome.index.title': 'Vítejte ve Vocably',
  'welcome.index.lead':
    'Vyberte jazyk, který se učíte, a pak si Vocably vyzkoušejte na krátkém ukázkovém textu.',
  'welcome.index.mother_tongue': 'Můj mateřský jazyk',
  'welcome.index.i_study': 'Učím se',
  'welcome.index.show_more': 'Zobrazit více jazyků',
  'welcome.index.show_less': 'Zobrazit méně jazyků',
  'welcome.index.multilang': 'Chci se učit více jazyků.',
  'welcome.second.loading': 'Načítám ukázkový text...',
  'welcome.second.study_sentence':
    'Jazyk, který se učíte: <strong class="text-emphasize">{{sourceLanguage}}</strong>, váš mateřský jazyk: <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Změnit',
  'welcome.second.try_select':
    'Abyste viděli, jak rozšíření funguje, označte v textu níže jakékoli slovo nebo frázi.',
  'welcome.second.how_it_works': 'Jak to funguje —',
  'welcome.second.three_steps': 'jen 3 kroky',
  'welcome.second.step1_heading': 'Označte',
  'welcome.second.step1_desc': 'Jakékoli slovo nebo frázi na jakémkoli webu.',
  'welcome.second.step2_heading': 'Zjistěte význam',
  'welcome.second.step2_desc': 'Vocably ukáže překlad a příklady použití.',
  'welcome.second.step3_heading': 'Uložte a učte se',
  'welcome.second.step3_desc':
    'Učte se uložená slova přímo na tomto webu nebo v mobilní aplikaci.',
  'welcome.multilang.p1': 'S Vocably je učení více jazyků velmi pohodlné.',
  'welcome.multilang.p2':
    'Rozšíření automaticky rozpozná jazyk webu, na kterém jste, a použije správný jazyk překladu.',
  'welcome.multilang.p3':
    'Jazyk učení a překladu změníte jednoduše v rozbalovacím seznamu.',
  'welcome.multilang.p4':
    'Teď se zaměřte na jazyk, který se chcete učit nejvíc.',
  'welcome.multilang.close': 'Zavřít',
  'welcome.generic.select_highlight': 'Označte',
  'welcome.generic.select_rest':
    'jakékoli slovo nebo frázi na jakémkoli webu a uvidíte jejich význam.',

  // Auth
  'auth.carousel.slide1_text1':
    'Okamžité překlady s ohledem na kontext na jakémkoli webu.',
  'auth.carousel.slide1_text2': 'Ukládejte si překlady jako kartičky.',
  'auth.carousel.with_extension': 'S rozšířením pro {{browser}}',
  'auth.carousel.slide2':
    'Zvládněte uložená slova pomocí interaktivních kvízů a otázek.',
  'auth.carousel.slide3': 'Překládejte přímo z titulků na YouTube.',
  'auth.carousel.slide4': 'Překládejte a ukládejte slova během videohovorů.',
  'auth.carousel.slide5':
    'Neznáte správné slovo? Vyhledejte ho ve svém mateřském jazyce.',
  'auth.carousel.welcome': 'Vítejte ve Vocably.',
  'auth.carousel.welcome_cta': 'Pro pokračování si vytvořte účet.',
  'auth.sign_in.agree': 'Přihlášením souhlasíte s',
  'auth.sign_in.terms': 'Obchodními podmínkami',
  'auth.sign_in.and': 'a',
  'auth.sign_in.privacy': 'Zásadami ochrany osobních údajů',
  'auth.or': 'nebo',
  'auth.email': 'E-mail',
  'auth.password': 'Heslo',
  'auth.show_password': 'Zobrazit',
  'auth.hide_password': 'Skrýt',
  'auth.social.google': 'Pokračovat přes Google',
  'auth.social.apple': 'Pokračovat přes Apple',
  'auth.sign_in.submit': 'Přihlásit se',
  'auth.sign_in.forgot_password': 'Nepamatujete si heslo?',
  'auth.sign_in.no_account': 'Nemáte účet?',
  'auth.sign_in.create_account': 'Vytvořit účet',
  'auth.sign_in.email_confirmed':
    'Váš e-mail je potvrzen. Přihlaste se prosím.',
  'auth.sign_up.submit': 'Vytvořit účet',
  'auth.sign_up.have_account': 'Už máte účet?',
  'auth.sign_up.sign_in': 'Přihlásit se',
  'auth.sign_up.agree': 'Vytvořením účtu souhlasíte s',
  'auth.verify.title': 'Potvrďte svůj e-mail',
  'auth.verify.intro':
    'Na adresu {{email}} byl odeslán potvrzovací kód. Zadejte ho níže a pokračujte.',
  'auth.verify.code': 'Potvrzovací kód',
  'auth.verify.submit': 'Potvrdit',
  'auth.verify.resend': 'Poslat nový kód',
  'auth.verify.resend_in': 'Poslat nový kód za {{seconds}} s',
  'auth.verify.resent': 'Nový kód je na cestě.',
  'auth.verify.change_email': 'Použít jiný e-mail',
  'auth.forgot.title': 'Obnovení hesla',
  'auth.forgot.intro':
    'Zadejte e-mail, který používáte pro Vocably, a pošlu vám kód pro nastavení nového hesla.',
  'auth.forgot.submit': 'Poslat kód',
  'auth.forgot.back': 'Zpět na přihlášení',
  'auth.reset.title': 'Nastavte nové heslo',
  'auth.reset.intro':
    'Pokud existuje účet pro {{email}}, kód pro obnovení je na cestě.',
  'auth.reset.code': 'Kód pro obnovení',
  'auth.reset.new_password': 'Nové heslo',
  'auth.reset.submit': 'Uložit a přihlásit se',
  'auth.password_rules.min_length': 'Alespoň 8 znaků',
  'auth.password_rules.lowercase': 'Malé písmeno',
  'auth.password_rules.uppercase': 'Velké písmeno',
  'auth.password_rules.digit': 'Číslice',
  'auth.password_rules.symbol': 'Symbol, například ! nebo ?',
  'auth.errors.invalid_credentials': 'E-mail nebo heslo není správné.',
  'auth.errors.user_not_confirmed': 'Nejprve prosím potvrďte svůj e-mail.',
  'auth.errors.username_exists': 'Účet s tímto e-mailem už existuje.',
  'auth.errors.email_taken_google':
    'Tento e-mail už používá účet, který se přihlašuje přes Google. Pokračujte prosím přes Google.',
  'auth.errors.email_taken_apple':
    'Tento e-mail už používá účet, který se přihlašuje přes Apple. Pokračujte prosím přes Apple.',
  'auth.errors.email_taken_google_or_apple':
    'Tento e-mail už používá účet, který se přihlašuje přes Google nebo Apple. Pokračujte prosím jedním z nich.',
  'auth.errors.email_taken_password':
    'Tento e-mail už používá účet s heslem. Přihlaste se prosím e-mailem a heslem.',
  'auth.errors.invalid_email': 'Zadejte prosím platnou e-mailovou adresu.',
  'auth.errors.code_mismatch':
    'Tento kód není správný. Zkontrolujte ho a zkuste to znovu.',
  'auth.errors.code_expired':
    'Platnost kódu vypršela. Vyžádejte si prosím nový.',
  'auth.errors.too_many_attempts':
    'Příliš mnoho pokusů. Počkejte pár minut a zkuste to znovu.',
  'auth.errors.invalid_password': 'Toto heslo nesplňuje požadavky.',
  'auth.errors.network':
    'Nelze se připojit. Zkontrolujte prosím připojení k internetu.',
  'auth.errors.cancelled': 'Přihlášení bylo zrušeno.',
  'auth.errors.unknown': 'Něco se pokazilo. Zkuste to prosím znovu.',
  'auth.hands_free.not_installed':
    'Zdá se, že rozšíření prohlížeče není nainstalované nebo zapnuté.',
  'auth.hands_free.please_install':
    'Nainstalujte nebo zapněte prosím rozšíření a zkuste to znovu.',
  'auth.hands_free.but_installed': 'Ale já ho mám nainstalované',
  'auth.hands_free.safari_bug':
    'Nejspíš jde o chybu Safari, která brání rozpoznání rozšíření.',
  'auth.hands_free.ios_steps_title': 'Postupujte takto:',
  'auth.hands_free.ios_step1':
    'Otevřete Nastavení iOS -> Safari -> Rozšíření -> Vocably for Safari',
  'auth.hands_free.ios_step2': 'Vypněte „Povolit rozšíření“',
  'auth.hands_free.ios_step3': 'Ukončete Safari',
  'auth.hands_free.ios_step4':
    'Znovu otevřete Nastavení iOS a zapněte „Povolit rozšíření“ pro Vocably for Safari',
  'auth.hands_free.sorry': 'Omlouvám se za potíže — pracuji na opravě.',
  'auth.hands_free.restart_safari': 'Zkuste prosím restartovat Safari.',
  'auth.hands_free.signing_in': 'Přihlašuji...',
  'auth.sign_in_success.loading': 'Načítám data profilu...',
  'auth.sign_in_success.signed_in': 'Přihlášení proběhlo úspěšně.',
  'auth.sign_in_success.tab_can_close': 'Tuto kartu teď můžete zavřít.',
  'auth.sign_in_success.close_tab': 'Zavřít tuto kartu',
  'auth.sign_in_success.show_how': 'Ukažte mi, jak Vocably funguje',
  'auth.sign_out.signed_out': 'Odhlášení proběhlo úspěšně.',
  'auth.sign_out.go_to_sign_in': 'Přejít na přihlášení',

  // Decks
  'decks.loading': 'Načítám sbírky...',
  'decks.loading_cards': 'Načítám kartičky...',
  'decks.dashboard.study': 'Učit se',
  'decks.dashboard.edit_deck': 'Upravit sbírku',
  'decks.dashboard.cards_without_tags': 'Kartičky bez štítků',
  'decks.dashboard.tags': 'Štítky',
  'decks.dashboard.due': 'Na dnes',
  'decks.dashboard.new': 'Nové',
  'decks.dashboard.total': 'Celkem',
  'decks.dashboard.expired': 'K dohnání',
  'decks.dashboard.tomorrow': 'Zítra',
  'decks.dashboard.study_section': 'Učit se: {{section}}',
  'decks.dashboard.nothing_to_study':
    'Všechny kartičky na dnes jsou hotové. Vraťte se zítra a učte se dál.',
  'decks.dashboard.recently_added': 'Nedávno přidané',
  'decks.dashboard.view_all': 'Zobrazit všechny kartičky ({{count}})',
  'decks.edit.export_deck': 'Exportovat sbírku',
  'decks.edit.delete_deck': 'Smazat sbírku',
  'decks.card_form.source': 'Slovo nebo fráze',
  'decks.card_form.part_of_speech': 'Slovní druh',
  'decks.card_form.examples': 'Příklady',
  'decks.card_form.side_a': 'Doplňující přední strana kartičky',
  'decks.card_form.side_b': 'Doplňující zadní strana kartičky',
  'decks.card_form.related_words': 'Související slova',
  'decks.card_form.translation': 'Překlad',
  'decks.card_form.definition': 'Definice',
  'decks.card_form.save': 'Uložit',
  'decks.card_form.cancel': 'Zrušit',
  'decks.edit_card.edit': 'Upravit',
  'decks.edit_card.delete': 'Smazat',
  'decks.edit_card.restore': 'obnovit',
  'decks.card.related_words': 'Související:',
  'decks.delete_dialog.title': 'Smazat: {{language}}?',
  'decks.delete_dialog.cannot_undo': 'Tuto akci nelze vrátit zpět.',
  'decks.delete_dialog.yes': 'Ano',
  'decks.delete_dialog.no': 'Ne, děkuji',
  'decks.export.between_columns': 'Mezi sloupci kartičky',
  'decks.export.tab': 'Tabulátor',
  'decks.export.comma': 'Čárka [ , ]',
  'decks.export.custom': 'Vlastní',
  'decks.export.between_cards': 'Mezi kartičkami',
  'decks.export.new_line': 'Nový řádek',
  'decks.export.semicolon': 'Středník [ ; ]',
  'decks.export.old_cards_warning':
    'Kartičky vytvořené před 27. říjnem 2025 nelze exportovat.',
  'decks.export.why': 'Proč?',
  'decks.export.copy_csv': 'Zkopírujte vygenerované CSV.',
  'decks.export.copy_all': 'Kopírovat vše',
  'decks.export.download': 'Stáhnout {{fileName}}',
  'decks.lexicala_dialog.p1': 'Vocably vzniklo ještě před érou AI.',
  'decks.lexicala_dialog.p2':
    'Tehdy byl jedinou cestou ke kvalitním kartičkám placený poskytovatel slovníku.',
  'decks.lexicala_dialog.p3':
    'V říjnu 2025 mi tento poskytovatel oznámil, že export kartiček uživateli porušuje jeho Podmínky služby.',
  'decks.lexicala_dialog.p4':
    '27. října 2025 přešlo Vocably na kartičky plně generované pomocí AI.',
  'decks.lexicala_dialog.p5':
    'Kartičky vytvořené před 27. říjnem 2025 nelze z právních důvodů exportovat.',
  'decks.lexicala_dialog.close': 'Zavřít',
  'decks.no_decks.no_cards': 'V této sbírce zatím nejsou žádné kartičky.',
  'decks.study.previous_card': 'Předchozí kartička',
  'decks.study.previous_card_locked':
    'V bezplatném tarifu se můžete k předchozí kartičce vrátit jednou za učení. S Premium se můžete vracet, kolikrát chcete.',
  'decks.study.next_card': 'Další kartička',
  'decks.study.loading': 'Učení...',
  'decks.study.reload': 'Pro nový pokus prosím obnovte stránku.',

  // Membership
  'membership.title': 'Členství',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Aktivní',
  'membership.plan_desc': 'Máte plný přístup ke všem funkcím Vocably.',
  'membership.access': 'Přístup',
  'membership.complimentary': 'Zdarma',
  'membership.renews_on': 'Obnovení',
  'membership.ends_on': 'Konec',
  'membership.billed_through': 'Platba přes',
  'membership.included': 'Co je součástí',
  'membership.unlimited_cards': 'Neomezeně nových kartiček denně',
  'membership.retry': 'Zkusit znovu',
  'membership.loading': 'Kontroluji stav členství...',
  'membership.why': 'Proč?',
  'membership.manage': 'Spravovat předplatné',
  'membership.error': 'Stav členství se nepodařilo načíst',
  'membership.why_paid.title': 'Nevím',
  'membership.why_paid.possible_reasons': 'Možné důvody:',
  'membership.why_paid.first_users':
    'Patříte mezi první aktivní uživatele Vocably',
  'membership.why_paid.like_you': 'Líbíte se mi',
  'membership.why_paid.enjoy': 'Každopádně si Premium užijte.',
  'membership.why_paid.rate': 'Chcete pomoct tomuto projektu? Ohodnoťte ho v',
  'membership.why_paid.close': 'Zavřít',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Pro ty, kdo se učí jazyky jejich aktivním používáním',
  'membership_selector.feature1.title':
    'Vidíte nové slovo v prohlížeči na počítači?',
  'membership_selector.feature1.desc1':
    'Pomocí rozšíření pro Chrome nebo Safari slovo rychle označíte, přeložíte a jedním kliknutím z něj vytvoříte kartičku.',
  'membership_selector.feature1.desc2':
    'Na iPhonu a iPadu můžete využít také rozšíření Safari pro iOS.',
  'membership_selector.feature2.title':
    'Vidíte nové slovo v jakékoli aplikaci pro Android?',
  'membership_selector.feature2.desc1':
    'Označte ho a sdílejte do Vocably, které ho přeloží a vytvoří kartičky.',
  'membership_selector.feature2.desc2': 'Označte a klepněte',
  'membership_selector.feature3.title':
    'Vidíte nové slovo ve skutečném životě?',
  'membership_selector.feature3.desc':
    'Místo Překladače Google používejte mobilní aplikaci Vocably pro iOS a Android, která přeloží slovo a automaticky vytvoří kartičku.',
  'membership_selector.feature4.title': 'Chcete něco říct, ale neznáte slovo?',
  'membership_selector.feature4.desc':
    'Najděte správné slovo ve svém mateřském jazyce v mobilní aplikaci Vocably pro iOS a Android. Uložte si ho jako kartičku a zopakujte později.',
  'membership_selector.feature5.title':
    'Funguje s většinou čteček e-knih pro Android',
  'membership_selector.feature5.desc':
    'Klepněte na jakékoli slovo v e-knize, zobrazte jeho překlady a uložte ho jako kvalitní kartičku.',
  'membership_selector.feature6.title': 'Všechny vaše kartičky jsou v cloudu',
  'membership_selector.feature6.desc':
    'Můžete se je učit pomocí vestavěného systému SRS na jakémkoli mobilním zařízení (iOS nebo Android) i přímo ve webovém prohlížeči.',
  'membership_selector.comparison_title': 'Rozdíl mezi Free a Premium',
  'membership_selector.unlimited_translations': 'Neomezené překlady',
  'membership_selector.unlimited_collections': 'Neomezené sbírky kartiček',
  'membership_selector.unlimited_sessions': 'Neomezené učení',
  'membership_selector.unlimited_decks': 'Neomezené jazykové sbírky',
  'membership_selector.cloud_storage':
    'Kartičky jsou uložené v cloudu a dostupné na všech platformách',
  'membership_selector.card_saving': 'Když sbírka dosáhne {{count}} kartiček,',
  'membership_selector.cards_per_day':
    'můžete přidat nejvýše {{count}} kartiček denně',
  'membership_selector.unlimited': 'můžete přidat libovolný počet kartiček',
  'membership_selector.previous_card':
    'Návrat k předchozí kartičce během učení',
  'membership_selector.once_per_session': 'Jednou za učení',
  'membership_selector.frequency_indicator': 'Ukazatel frekvence',
  'membership_selector.limited': 'Omezeně',
  'membership_selector.unlimited_short': 'Neomezeně',
  'membership_selector.social_proof':
    'Vocably je jediný nástroj, který se plně soustředí na potřeby lidí, kteří se aktivně učí jazyky. Je to nový produkt, ale už ho používají stovky lidí ke skutečnému procvičování jazyka.',
  'membership_selector.per_month': 'Měsíčně',
  'membership_selector.monthly': 'Měsíční',
  'membership_selector.yearly': 'Roční',
  'membership_selector.billed_monthly': 'Platba měsíčně',
  'membership_selector.billed_yearly': '{{total}} placeno ročně',
  'membership_selector.start_trial': 'Začít zkušební verzi zdarma',
  'membership_selector.secure_payment': 'Bezpečná platba',
  'membership_selector.cancel_anytime': 'Zrušení kdykoli',
  'membership_selector.free_trial_3_days': '3 dny zdarma',
  'membership_selector.free_trial_7_days': '7 dní zdarma',
  'membership_selector.total': 'Celkem',
  'membership_selector.select': 'Vybrat',
  'membership_selector.trial_3_days': 'Vyzkoušejte 3 dny zdarma.',
  'membership_selector.trial_7_days': 'Vyzkoušejte 7 dní zdarma.',
  'membership_selector.cancel': 'Zrušit můžete kdykoli.',
  'membership_selector.cards_stay':
    'Pokud předplatné zrušíte, všechny uložené kartičky ve vaší sbírce zůstanou.',
  'membership_selector.best_value': 'Nejvýhodnější',
  'membership_selector.save': 'Ušetříte {{percent}} %',
  'membership_selector.free': 'Free',
  'membership_selector.premium': 'Premium',
  'membership_selector.features_title':
    'Učte se slova všude, kde na ně narazíte',

  // Settings
  'settings.title': 'Nastavení',
  'settings.account': 'Účet',
  'settings.email': 'E-mail',
  'settings.create_account_title': 'Vytvořte si účet zdarma',
  'settings.create_account_desc':
    'Ukládejte si slova jako kartičky, učte se je metodou rozloženého opakování a synchronizujte je mezi rozšířením prohlížeče a mobilní aplikací.',
  'settings.create_account': 'Vytvořit účet',
  'settings.have_account': 'Už máte účet?',
  'settings.sign_in': 'Přihlásit se',
  'settings.help': 'Nápověda a podpora',
  'settings.getting_started': 'Začínáme',
  'settings.getting_started_desc': 'Rychlý průvodce nastavením Vocably.',
  'settings.open_guide': 'Otevřít průvodce',
  'settings.mobile_app': 'Mobilní aplikace',
  'settings.danger_zone': 'Nebezpečná zóna',
  'settings.delete_account_desc':
    'Trvale smazat účet a všechny kartičky. Tuto akci nelze vrátit zpět.',
  'settings.delete': 'Smazat',
  'settings.need_help': 'Potřebujete pomoct?',
  'settings.contact': 'Kontakt',
  'settings.respond_everyone': 'Odpovídám každému.',
  'settings.study_settings': 'Nastavení učení',
  'settings.max_cards': 'Maximální počet kartiček na jedno učení',
  'settings.max_new_cards_per_day': 'Maximální počet nových kartiček za den',
  'settings.max_new_cards_per_day_hint':
    'Tato možnost dává smysl jen zkušeným uživatelům, kteří mají ve skupině „Nové“ nahromaděno hodně kartiček.',
  'settings.random_select': 'Vybírat kartičky k učení náhodně',
  'settings.random_warning':
    'Zapnout tuto možnost je obvykle <strong>špatný nápad</strong>. Vypíná chytrý algoritmus učení. Lidé, kteří ho vypnou, nakonec ztrácejí chuť, když vidí svůj pokrok.',
  'settings.read_how':
    'Přečtěte si, jak Vocably používá chytrý algoritmus učení, aby vám pomohl naučit se více slov za kratší dobu.',
  'settings.sync_cards': 'Synchronizujte kartičky mezi počítačem a mobilem.',
  'settings.mobile_features':
    'Mobilní aplikace navíc nabízí exkluzivní funkce, například:',
  'settings.feature_tags': 'Seskupení pomocí štítků',
  'settings.feature_ai_dict': 'Slovník s AI',
  'settings.feature_prompts': 'Generování sbírek podle zadání',
  'settings.scan_qr': 'Naskenujte QR kód a nainstalujte:',
  'settings.interface_language': 'Jazyk rozhraní',
  'settings.signed_in_as': 'Přihlášeno jako {{email}}',
  'settings.delete_account': 'Smazat můj účet',
  'settings.delete_dialog.title': 'Smazat můj účet',
  'settings.delete_dialog.confirm':
    'Opravdu chcete smazat účet {{email}}? Tuto akci nelze vrátit zpět.',
  'settings.delete_dialog.yes': 'Ano',
  'settings.delete_dialog.no': 'Ne, děkuji',
  'settings.study_steps.title': 'Kroky učení',
  'settings.study_steps.premium_only': 'Dostupné pouze pro uživatele Premium.',
  'settings.study_steps.become_premium': 'Přejděte na Premium.',
  'settings.study_steps.preview': 'Náhled',
  'settings.study_steps.drag_to_reorder':
    'Přetažením změníte pořadí, přepínačem krok zapnete nebo vypnete.',
  'settings.study_steps.mf': 'Vyberte správný překlad',
  'settings.study_steps.sf': 'Vybavte si správný překlad',
  'settings.study_steps.mb': 'Vyberte správné slovo nebo frázi',
  'settings.study_steps.ab': 'Poskládejte správné slovo nebo frázi z písmen',
  'settings.study_steps.sb': 'Vybavte si správné slovo nebo frázi',

  // Feedback
  'feedback.title': 'Zpětná vazba',
  'feedback.p1':
    'Chybí vám nějaké funkce? Máte otázky nebo se chcete podělit o svůj názor na Vocably? Vaše zpráva mě potěší!',
  'feedback.p2': 'Odpovídám každému uživateli. Obvykle mi to trvá pár dní.',
  'feedback.p3': 'Odpovím vám na vaši e-mailovou adresu',
  'feedback.apple_email':
    'Zdá se, že jde o soukromý e-mail Apple použitý při registraci, ale nemějte obavy — mělo by to fungovat bez problémů.',
  'feedback.placeholder': 'Sem napište svou zprávu...',
  'feedback.provide_email':
    'Uveďte prosím svou e-mailovou adresu, abyste dostali osobní odpověď na svou zpětnou vazbu.',
  'feedback.no_email':
    'Uveďte prosím e-mailovou adresu přímo ve zprávě, aby se k vám mohla dostat odpověď.',
  'feedback.send_anyway': 'Přesto odeslat',
  'feedback.submit': 'Odeslat',
  'feedback.success': 'Vaše zpráva byla odeslána. Toto jste poslali:',
  'feedback.error':
    'Při odesílání zpětné vazby bohužel došlo k chybě. Zkuste to prosím později.',

  // Import
  'import.title': 'Import kartiček z CSV',
  'import.loading_decks': 'Načítám sbírky...',
  'import.what_language': 'Jaký jazyk chcete importovat?',
  'import.import_cards_for': 'Jazyk importovaných kartiček:',
  'import.csv_two_columns':
    'Soubor CSV musí obsahovat dva sloupce oddělené tabulátory',
  'import.copy_paste':
    'Zkopírujte a vložte data z Tabulek Google, souboru CSV nebo',
  'import.upload_csv': 'Nahrát soubor CSV',
  'import.placeholder': 'Sem vložte data CSV z Tabulek Google.',
  'import.dont_know': 'Nevíte, kde začít?',
  'import.download_example': 'Stáhnout ukázkový soubor CSV',
  'import.csv_error':
    'Každý řádek dat CSV musí obsahovat dvě hodnoty: slovo nebo frázi a jejich překlad. Hodnoty musí být oddělené tabulátorem',
  'import.trouble': 'Máte potíže s importem?',
  'import.let_me_know': 'Dejte mi vědět',
  'import.help_best': '— pokusím se ze všech sil pomoct.',
  'import.preview': 'Náhled',
  'import.add_tags': 'Přidat štítky',
  'import.analysing': 'Analyzuji',
  'import.import_cards': 'Importovat kartičky',
  'import.success.title': 'Vaše kartičky byly úspěšně importovány.',
  'import.success.import_more': 'Importovat další kartičky',
  'import.success.go_to_cards': 'Přejít na importované kartičky',
  'import.failure.title': 'Chyba',
  'import.failure.error': 'Při importu došlo k chybě.',
  'import.failure.logged': 'Chyba byla zaznamenána a podívám se na ni.',
  'import.failure.try_again': 'Zkuste to prosím později.',
  'import.failure.close': 'Zavřít',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'Požadovaná stránka nebyla nalezena.',

  // Preview Study Step
  'preview_step.loading': 'Učení...',
  'preview_step.completed': 'Krok dokončen',
  'preview_step.completed_hint': 'Takto bude krok vypadat během učení.',
  'preview_step.try_again': 'Zkusit znovu',
  'preview_step.back_to_settings': 'Zpět do nastavení',

  // Android Translate
  'android_translate.loading': 'Načítám ukázkový text...',
  'android_translate.how_to':
    'Jak přeložit jakékoli slovo na jakémkoli webu nebo v aplikaci:',
  'android_translate.step1': 'Označte slovo',
  'android_translate.step2': 'Klepněte na',
  'android_translate.step3': 'Klepněte na „Přeložit pomocí Vocably“',
  'android_translate.try_it': 'Vyzkoušejte to na tomto textu',

  // Subscription
  'subscription.title': 'Vše je připraveno!',
  'subscription.subtitle':
    'Děkuji za podporu Vocably. Premium je teď odemčené na všech vašich zařízeních.',
  'subscription.plan': 'Tarif',
  'subscription.free_trial': 'Zkušební verze zdarma',
  'subscription.trial_days': 'Počet dní: {{days}}',
  'subscription.status': 'Stav',
  'subscription.view_membership': 'Zobrazit členství',
  'subscription.start_learning': 'Začít se učit',
  'subscription.receipt': 'Doklad o platbě byl odeslán na váš e-mail.',

  // SRS
  'srs.card.space_hint': 'Mezerník na klávesnici',
  'srs.card.show_question': 'Ukázat otázku',
  'srs.card.show_answer': 'Ukázat odpověď',
  'srs.card.clear_all': 'Vymazat vše',
  'srs.card.left_arrow': 'Šipka vlevo nebo 1 na klávesnici',
  'srs.card.weak': 'Slabě',
  'srs.card.not_yet': 'Ještě ne',
  'srs.card.down_arrow': 'Šipka dolů nebo 2 na klávesnici',
  'srs.card.somewhat': 'Částečně',
  'srs.card.almost': 'Skoro',
  'srs.card.right_arrow': 'Šipka vpravo nebo 3 na klávesnici',
  'srs.card.strong': 'Dobře',
  'srs.card.got_it': 'Mám to',
  'srs.success.one_more': 'Ještě jedno kolo',
  'srs.success.finish': 'Dokončit',
  'srs.success.quote.0':
    'Vytrvalost není jeden dlouhý závod, ale mnoho krátkých závodů jeden za druhým.',
  'srs.success.quote.1':
    'Řeka prořízne skálu ne díky své síle, ale díky své vytrvalosti.',
  'srs.success.quote.2': 'Vytrvalost zaručuje, že výsledky jsou nevyhnutelné.',
  'srs.success.quote.3': 'Trpělivost a vytrvalost jsou klíčem k velikosti.',
  'srs.success.quote.4': 'Každý krok vpřed, i ten nejmenší, je pokrok.',
  'srs.success.quote.5':
    'Vytrvalost mění sny ve skutečnost; každé úsilí je semínkem úspěchu.',
  'srs.success.quote.6':
    'Pokaždé, když jdete vpřed, přepisujete svůj příběh tak, aby v něm byl úspěch.',
  'srs.success.quote.7': 'Věřte si — vaše vytrvalost je vaše superschopnost.',
  'srs.success.quote.8':
    'Úspěch se staví z cihel vytrvalosti, kladených jedna po druhé.',
  'srs.success.quote.9':
    'Svět se hýbe pro ty, kdo se nikdy nepřestanou posouvat vpřed.',
  'srs.success.quote.10':
    'Energie, kterou vložíte dnes, pohání zítřejší úspěch.',
  'srs.success.quote.11': 'Vytrvalost mění nemožné v nevyhnutelné.',
  'srs.success.quote.12':
    'Každé slovo, které se naučíte, vás přibližuje k pochopení nové kultury.',
  'srs.success.quote.13':
    'Učení jazyka je maraton, ne sprint. Vede se vám skvěle!',
  'srs.success.quote.14':
    'Vytrvalost je tajnou přísadou plynulosti. Jen tak dál!',
  'srs.success.quote.15':
    'Praxe je klíčem k úspěchu v učení jazyků. Jste na správné cestě!',
  'srs.success.quote.16':
    'Druhý jazyk není jen dovednost, ale dar, který stále obdarovává.',
  'srs.success.quote.17':
    'Pokaždé, když se učíte, přeprogramováváte svůj mozek na úspěch.',
  'srs.success.quote.18': 'Kdo se učí jazyk, je převlečený objevitel světa.',
  'srs.success.quote.19': 'Každá chyba při učení je důkazem, že rostete.',
  'srs.success.quote.20':
    'Jazyky jsou klíče ke světu; každé zvládnuté slovo otevírá nové dveře.',
  'srs.success.quote.21':
    'Plynulost není o rychlosti; jde o to, procvičovat každý den.',
  'srs.success.quote.22':
    'Nový jazyk vás nenaučí jen slova; naučí vás nové způsoby myšlení.',
  'srs.success.quote.23':
    'Malé, pravidelné úsilí vede při učení jazyka k velkým výsledkům, které mění život.',
  'srs.success.quote.24':
    'Čas strávený učením jazyka nikdy nebudete litovat — je to investice do sebe.',
  'srs.success.quote.25':
    'Každý jazyk, který se naučíte, přidává vaší identitě nový rozměr.',
  'srs.success.quote.26':
    'I když je to dnes těžké, zítra vám vaše úsilí vykouzlí úsměv.',
  'srs.success.quote.27':
    'Cesta k plynulosti je příběh, který stojí za vyprávění — pište ho dál.',
  'srs.streak.consecutive_day': 'den v řadě.',
  'srs.streak.consecutive_days': 'dní v řadě.',
  'srs.streak.days.0': 'Ne',
  'srs.streak.days.1': 'Po',
  'srs.streak.days.2': 'Út',
  'srs.streak.days.3': 'St',
  'srs.streak.days.4': 'Čt',
  'srs.streak.days.5': 'Pá',
  'srs.streak.days.6': 'So',
  'srs.reverse_front.guess_the': 'Uhodněte',
  'srs.reverse_front.type_in_the': 'Napište',
  'srs.reverse_front.example': 'Příklad',
  'srs.reverse_front.examples': 'Příklady',
  'srs.front.present_tenses': '(přítomný čas: {{value}})',
  'srs.front.past_tenses': '(minulý čas: {{value}})',
  'srs.front.plural': '(množné číslo: {{value}})',
  'srs.back.present': 'Přítomný čas',
  'srs.back.past': 'Minulý čas',
  'srs.back.plural': 'Množné číslo',
  'srs.back.empty_card':
    'Tato kartička nemá žádné překlady ani definice. Upravte ji.',

  // Header
  'header.menu': 'Menu',
  'header.your_cards': 'Vaše kartičky',
  'header.setup': 'Nastavení rozšíření',
  'header.premium': 'Premium',
  'header.settings': 'Nastavení',
  'header.import': 'Import',
  'header.feedback': 'Zpětná vazba',
  'header.pdf_reader': 'Čtečka PDF',
  'header.sign_out': 'Odhlásit se',
  'header.sign_in': 'Přihlásit se',

  // Alert
  'alert.error': 'Chyba',

  // Back Button
  'back_button.back': 'Zpět',

  // Page Titles
  'page.sign_in': 'Přihlášení',
  'page.auto_sign_in': 'Automatické přihlášení',
  'page.sign_up': 'Vytvoření účtu',
  'page.verify_email': 'Potvrzení e-mailu',
  'page.forgot_password': 'Zapomenuté heslo',
  'page.reset_password': 'Obnovení hesla',
  'page.preview_study_step': 'Náhled kroku učení',
  'page.settings': 'Nastavení',
  'page.feedback': 'Zpětná vazba',
  'page.import_cards': 'Import kartiček',
  'page.set_up': 'Nastavení',
  'page.dashboard': 'Přehled',
  'page.study': 'Učení',
  'page.edit_deck': 'Úprava sbírky',
  'page.export_deck': 'Export sbírky',
  'page.welcome': 'Vítejte',
  'page.user_info': 'Informace o uživateli',
  'page.uninstall': 'Odinstalace',
  'page.ios_extension': 'Rozšíření Safari pro iOS',
  'page.android_translate': 'Překlad v Androidu',
  'page.subscribe': 'Předplatné',
  'page.subscription_success': 'Hotovo',
  'page.try_out': 'Vyzkoušejte Vocably',
  'page.membership': 'Členství',

  // Uninstall Survey
  'uninstall.header': 'Rozšíření bylo odinstalováno.',
  'uninstall.intro':
    'Rozšíření bylo odinstalováno, protože se vám na něm něco nelíbilo.\nCo to bylo? Možná to v příští verzi dokážu opravit.',
  'uninstall.reason.not_often': 'Nepoužívám ho moc často',
  'uninstall.reason.lost_motivation': 'Chybí mi motivace',
  'uninstall.reason.dont_understand': 'Nerozumím, jak ho používat',
  'uninstall.reason.translation_quality': 'Kvalita překladů mi nevyhovuje',
  'uninstall.reason.use_something_else': 'Používám něco jiného',
  'uninstall.reason.other': 'Jiné',
  'uninstall.use_something_else_placeholder':
    'Napište mi prosím, co používáte místo toho',
  'uninstall.other_placeholder': 'Napište mi prosím, co to je',
  'uninstall.email_invite':
    'Vocably neustále vylepšuji a je velká šance, že váš problém bude v příští verzi vyřešen. Zanechte mi svůj e-mail a osobně vám dám vědět, až bude opraven.',
  'uninstall.email_placeholder': 'Váš e-mail (nepovinné)',
  'uninstall.submit': 'Odeslat',
  'uninstall.success': 'Děkuji za zpětnou vazbu!',
  ...languageTranslations.cs,
};
