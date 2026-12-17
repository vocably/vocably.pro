import { languageTranslations } from '@vocably/i18n';

export const tr = {
  'common.redirecting': 'Yönlendiriliyor...',
  'welcome.install_extension': 'Uzantıyı yükle veya etkinleştir',
  'welcome.install_title': 'Neredeyse hazırsınız',
  'welcome.install_lead':
    "Herhangi bir web sitesindeki kelime ve ifadeleri çevirmek ve bunları kartlara dönüştürmek için Vocably'yi tarayıcınıza ekleyin.",
  'welcome.add_to': '{{browser}} tarayıcısına ekle',
  'welcome.install_note':
    'Zaten yüklü mü? Uzantının etkin olduğundan emin olun.',
  'welcome.unsupported_title': 'Bu tarayıcı henüz desteklenmiyor',
  'welcome.unsupported_lead':
    "Vocably uzantısı Chrome, Edge ve Safari'de çalışır. Bu sayfayı bunlardan birinde açın ya da Vocably mobil uygulamasıyla her yerde öğrenmeye devam edin.",
  'welcome.get_mobile_app': 'Mobil uygulamayı edinin',
  'welcome.scan_qr': 'Ya da QR kodunu telefonunuzla tarayın:',
  'welcome.index.title': "Vocably'ye hoş geldiniz",
  'welcome.index.lead':
    "Öğrendiğiniz dili seçin ve Vocably'yi kısa bir örnek metinde deneyin.",
  'welcome.index.mother_tongue': 'Anadilim',
  'welcome.index.i_study': 'Öğreniyorum',
  'welcome.index.show_more': 'Daha fazla dil göster',
  'welcome.index.show_less': 'Daha az dil göster',
  'welcome.index.multilang': 'Birden fazla dil öğrenmek istiyorum.',
  'welcome.second.loading': 'Örnek metin yükleniyor...',
  'welcome.second.study_sentence':
    '<strong class="text-emphasize">{{sourceLanguage}}</strong> öğreniyorsunuz ve anadiliniz <strong class="text-emphasize">{{targetLanguage}}</strong>.',
  'welcome.second.change': 'Değiştir',
  'welcome.second.try_select':
    'Uzantının nasıl çalıştığını anlamak için aşağıdaki metindeki herhangi bir kelime veya ifadeyi işaretlemeyi deneyin.',
  'welcome.second.how_it_works': 'Nasıl çalışır —',
  'welcome.second.three_steps': 'sadece 3 adım',
  'welcome.second.step1_heading': 'İşaretleyin',
  'welcome.second.step1_desc':
    'Herhangi bir web sitesinde herhangi bir kelime veya ifadeyi.',
  'welcome.second.step2_heading': 'Anlamını öğrenin',
  'welcome.second.step2_desc':
    'Vocably çeviriyi ve kullanım örneklerini gösterecek.',
  'welcome.second.step3_heading': 'Kaydedin ve öğrenin',
  'welcome.second.step3_desc':
    'Kaydettiğiniz kelimeleri doğrudan bu sitede veya mobil uygulamada çalışın.',
  'welcome.multilang.p1':
    'Vocably, birden fazla dil öğrenmek için çok uygundur.',
  'welcome.multilang.p2':
    'Uzantı, bulunduğunuz web sitesinin dilini otomatik olarak algılar ve doğru çeviri dilini kullanır.',
  'welcome.multilang.p3':
    'Öğrenme ve çeviri dilinizi güncellemek için açılır listeyi değiştirmeniz yeterli.',
  'welcome.multilang.p4':
    'Şimdilik en çok öğrenmek istediğiniz dile odaklanalım.',
  'welcome.multilang.close': 'Kapat',
  'welcome.generic.select_highlight': 'İşaretleyin',
  'welcome.generic.select_rest':
    'anlamını görmek için herhangi bir web sitesinde herhangi bir kelime veya ifadeyi.',

  // Auth
  'auth.carousel.slide1_text1':
    'Her web sitesinde anlık bağlama duyarlı çeviriler.',
  'auth.carousel.slide1_text2': 'Çevirilerinizi flash kart olarak kaydedin.',
  'auth.carousel.with_extension': '{{browser}} uzantısıyla',
  'auth.carousel.slide2':
    'Kaydedilen kelimeleri interaktif testler ve sorularla öğrenin.',
  'auth.carousel.slide3': 'Doğrudan YouTube altyazılarından çevirin.',
  'auth.carousel.slide4':
    'Video görüşmeleri sırasında kelimeleri çevirin ve kaydedin.',
  'auth.carousel.slide5':
    'Doğru kelimeyi bilmiyor musunuz? Ana dilinizde arayın.',
  'auth.carousel.welcome': "Vocably'ye hoş geldiniz.",
  'auth.carousel.welcome_cta': 'Devam etmek için bir hesap oluşturun.',
  'auth.sign_in.agree': 'Giriş yaparak şunları kabul etmiş olursunuz:',
  'auth.sign_in.terms': 'Kullanım Koşulları',
  'auth.sign_in.and': 've',
  'auth.sign_in.privacy': 'Gizlilik Politikası',
  'auth.or': 'veya',
  'auth.email': 'E-posta',
  'auth.password': 'Şifre',
  'auth.show_password': 'Göster',
  'auth.hide_password': 'Gizle',
  'auth.social.google': 'Google ile devam et',
  'auth.social.apple': 'Apple ile devam et',
  'auth.sign_in.submit': 'Giriş yap',
  'auth.sign_in.forgot_password': 'Şifrenizi mi unuttunuz?',
  'auth.sign_in.no_account': 'Hesabınız yok mu?',
  'auth.sign_in.create_account': 'Hesap oluştur',
  'auth.sign_in.email_confirmed':
    'E-posta adresiniz doğrulandı. Lütfen giriş yapın.',
  'auth.sign_up.submit': 'Hesap oluştur',
  'auth.sign_up.have_account': 'Zaten bir hesabınız var mı?',
  'auth.sign_up.sign_in': 'Giriş yap',
  'auth.sign_up.agree': 'Hesap oluşturarak şunları kabul etmiş olursunuz:',
  'auth.verify.title': 'E-posta adresinizi doğrulayın',
  'auth.verify.intro':
    '{{email}} adresine bir doğrulama kodu gönderdim. Devam etmek için kodu aşağıya girin.',
  'auth.verify.code': 'Doğrulama kodu',
  'auth.verify.submit': 'Doğrula',
  'auth.verify.resend': 'Yeni kod gönder',
  'auth.verify.resend_in': '{{seconds}} sn sonra yeni kod gönder',
  'auth.verify.resent': 'Yeni kod yolda.',
  'auth.verify.change_email': 'Başka bir e-posta kullan',
  'auth.forgot.title': 'Şifrenizi sıfırlayın',
  'auth.forgot.intro':
    'Vocably için kullandığınız e-posta adresini girin, yeni bir şifre belirlemeniz için size bir kod göndereyim.',
  'auth.forgot.submit': 'Kod gönder',
  'auth.forgot.back': 'Girişe dön',
  'auth.reset.title': 'Yeni bir şifre belirleyin',
  'auth.reset.intro': '{{email}} için bir hesap varsa sıfırlama kodu yolda.',
  'auth.reset.code': 'Sıfırlama kodu',
  'auth.reset.new_password': 'Yeni şifre',
  'auth.reset.submit': 'Kaydet ve giriş yap',
  'auth.password_rules.min_length': 'En az 8 karakter',
  'auth.password_rules.lowercase': 'Bir küçük harf',
  'auth.password_rules.uppercase': 'Bir büyük harf',
  'auth.password_rules.digit': 'Bir rakam',
  'auth.password_rules.symbol': '! veya ? gibi bir sembol',
  'auth.errors.invalid_credentials': 'E-posta veya şifre hatalı.',
  'auth.errors.user_not_confirmed':
    'Lütfen önce e-posta adresinizi doğrulayın.',
  'auth.errors.username_exists': 'Bu e-posta ile zaten bir hesap var.',
  'auth.errors.email_taken_google':
    'Bu e-posta, Google ile giriş yapan bir hesaba ait. Lütfen Google ile devam edin.',
  'auth.errors.email_taken_apple':
    'Bu e-posta, Apple ile giriş yapan bir hesaba ait. Lütfen Apple ile devam edin.',
  'auth.errors.email_taken_google_or_apple':
    'Bu e-posta, Google veya Apple ile giriş yapan bir hesaba ait. Lütfen bunlardan biriyle devam edin.',
  'auth.errors.email_taken_password':
    'Bu e-posta, şifreli bir hesaba ait. Lütfen e-posta adresiniz ve şifrenizle giriş yapın.',
  'auth.errors.invalid_email': 'Lütfen geçerli bir e-posta adresi girin.',
  'auth.errors.code_mismatch':
    'Kod hatalı. Lütfen kontrol edip tekrar deneyin.',
  'auth.errors.code_expired':
    'Kodun süresi doldu. Lütfen yeni bir kod isteyin.',
  'auth.errors.too_many_attempts':
    'Çok fazla deneme. Lütfen birkaç dakika bekleyip tekrar deneyin.',
  'auth.errors.invalid_password': 'Bu şifre gereksinimleri karşılamıyor.',
  'auth.errors.network':
    'Bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.',
  'auth.errors.cancelled': 'Giriş iptal edildi.',
  'auth.errors.unknown': 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
  'auth.hands_free.not_installed':
    'Tarayıcı uzantısının yüklü veya etkin olmadığı görünüyor.',
  'auth.hands_free.please_install':
    'Lütfen uzantıyı yükleyin veya etkinleştirin ve tekrar deneyin.',
  'auth.hands_free.but_installed': 'Ama bende yüklü',
  'auth.hands_free.safari_bug':
    'Uzantının algılanmasını engelleyen bir Safari hatasıyla karşılaşıyor olabilirsiniz.',
  'auth.hands_free.ios_steps_title': 'Yapmanız gerekenler:',
  'auth.hands_free.ios_step1':
    'iOS Ayarlar -> Safari -> Uzantılar -> Vocably for Safari yolunu izleyin',
  'auth.hands_free.ios_step2':
    '"Uzantıya İzin Ver" seçeneğinin işaretini kaldırın',
  'auth.hands_free.ios_step3': "Safari'yi kapatın",
  'auth.hands_free.ios_step4':
    'iOS Ayarlar\'a tekrar gidip Vocably for Safari için "Uzantıya İzin Ver" seçeneğini işaretleyin',
  'auth.hands_free.sorry':
    'Yaşanan rahatsızlık için özür diliyorum — üzerinde çalışıyorum.',
  'auth.hands_free.restart_safari':
    "Lütfen Safari'yi yeniden başlatmayı deneyin.",
  'auth.hands_free.signing_in': 'Giriş yapılıyor...',
  'auth.sign_in_success.loading': 'Profil verileri yükleniyor...',
  'auth.sign_in_success.signed_in': 'Başarıyla giriş yaptınız.',
  'auth.sign_in_success.tab_can_close': 'Bu sekme artık kapatılabilir.',
  'auth.sign_in_success.close_tab': 'Bu sekmeyi kapat',
  'auth.sign_in_success.show_how': "Vocably'nin nasıl çalıştığını göster",
  'auth.sign_out.signed_out': 'Başarıyla çıkış yaptınız.',
  'auth.sign_out.go_to_sign_in': 'Giriş sayfasına git',

  // Decks
  'decks.loading': 'Koleksiyonlar yükleniyor...',
  'decks.loading_cards': 'Kartlar yükleniyor...',
  'decks.dashboard.study': 'Çalış',
  'decks.dashboard.edit_deck': 'Koleksiyonu düzenle',
  'decks.dashboard.cards_without_tags': 'Etiketsiz kartlar',
  'decks.dashboard.tags': 'Etiketler',
  'decks.dashboard.due': 'Bugün',
  'decks.dashboard.new': 'Yeni',
  'decks.dashboard.total': 'Toplam',
  'decks.dashboard.expired': 'Yetiştirmek için',
  'decks.dashboard.tomorrow': 'Yarın',
  'decks.dashboard.study_section': 'Çalış: {{section}}',
  'decks.dashboard.nothing_to_study':
    'Bugünün tüm kartlarını bitirdin. Öğrenmeye devam etmek için yarın tekrar gel.',
  'decks.dashboard.recently_added': 'Son eklenenler',
  'decks.dashboard.view_all': '{{count}} kartın tümünü gör',
  'decks.edit.export_deck': 'Koleksiyonu dışa aktar',
  'decks.edit.delete_deck': 'Koleksiyonu sil',
  'decks.card_form.source': 'Kelime veya ifade',
  'decks.card_form.part_of_speech': 'Sözcük türü',
  'decks.card_form.examples': 'Örnekler',
  'decks.card_form.side_a': 'Ek kart ön yüzü',
  'decks.card_form.side_b': 'Ek kart arka yüzü',
  'decks.card_form.related_words': 'İlgili kelimeler',
  'decks.card_form.translation': 'Çeviri',
  'decks.card_form.definition': 'Tanım',
  'decks.card_form.save': 'Kaydet',
  'decks.card_form.cancel': 'İptal',
  'decks.edit_card.edit': 'Düzenle',
  'decks.edit_card.delete': 'Sil',
  'decks.edit_card.restore': 'geri yükle',
  'decks.card.related_words': 'İlgili:',
  'decks.delete_dialog.title': '{{language}} silinsin mi?',
  'decks.delete_dialog.cannot_undo': 'Bu işlem geri alınamaz.',
  'decks.delete_dialog.yes': 'Evet',
  'decks.delete_dialog.no': 'Hayır, teşekkürler',
  'decks.export.between_columns': 'Kart sütunları arasında',
  'decks.export.tab': 'Sekme',
  'decks.export.comma': 'Virgül [ , ]',
  'decks.export.custom': 'Özel',
  'decks.export.between_cards': 'Kartlar arasında',
  'decks.export.new_line': 'Yeni satır',
  'decks.export.semicolon': 'Noktalı virgül [ ; ]',
  'decks.export.old_cards_warning':
    '27 Ekim 2025 öncesinde oluşturulan kartlar dışa aktarılamaz.',
  'decks.export.why': 'Neden?',
  'decks.export.copy_csv': "Oluşturulan CSV'yi kopyalayın.",
  'decks.export.copy_all': 'Tümünü kopyala',
  'decks.export.download': '{{fileName}} indir',
  'decks.lexicala_dialog.p1': 'Vocably, yapay zeka çağından önce oluşturuldu.',
  'decks.lexicala_dialog.p2':
    'O dönemde kaliteli flash kart sunmanın tek yolu ücretli bir sözlük sağlayıcısıydı.',
  'decks.lexicala_dialog.p3':
    "Ekim 2025'te, bu sağlayıcı kullanıcıların kart dışa aktarmasına izin vererek Hizmet Şartlarını ihlal ettiğimi bildirdi.",
  'decks.lexicala_dialog.p4':
    "27 Ekim 2025'te Vocably, tamamen yapay zeka destekli flash kartlara geçti.",
  'decks.lexicala_dialog.p5':
    '27 Ekim 2025 öncesinde oluşturulan kartlar yasal kısıtlamalar nedeniyle dışa aktarılamaz.',
  'decks.lexicala_dialog.close': 'Kapat',
  'decks.no_decks.no_cards': 'Bu koleksiyonda henüz kart yok.',
  'decks.study.previous_card': 'Önceki kart',
  'decks.study.previous_card_locked':
    'Ücretsiz sürümde her oturumda önceki karta bir kez dönebilirsiniz. Premium ile istediğiniz kadar.',
  'decks.study.next_card': 'Sonraki kart',
  'decks.study.loading': 'Çalışma oturumu...',
  'decks.study.reload': 'Lütfen tekrar denemek için sayfayı yenileyin.',

  // Membership
  'membership.title': 'Üyelik',
  'membership.plan_name': 'Vocably Premium',
  'membership.active': 'Aktif',
  'membership.plan_desc': "Vocably'nin tüm özelliklerine tam erişiminiz var.",
  'membership.access': 'Erişim',
  'membership.complimentary': 'Ücretsiz',
  'membership.renews_on': 'Yenilenme tarihi',
  'membership.ends_on': 'Bitiş tarihi',
  'membership.billed_through': 'Ödeme yöntemi',
  'membership.included': 'Neler dahil',
  'membership.unlimited_cards': 'Günlük sınırsız yeni kart',
  'membership.retry': 'Tekrar dene',
  'membership.loading': 'Üyelik durumu kontrol ediliyor...',
  'membership.why': 'Neden?',
  'membership.manage': 'Aboneliğinizi yönetin',
  'membership.error': 'Üyelik durumu yüklenemedi',
  'membership.why_paid.title': 'Bilmiyorum',
  'membership.why_paid.possible_reasons': 'Olası nedenler:',
  'membership.why_paid.first_users':
    "Vocably'nin ilk aktif kullanıcılarından birisiniz",
  'membership.why_paid.like_you': 'Sizi seviyorum',
  'membership.why_paid.enjoy': "Her neyse, Premium'ınızın tadını çıkarın.",
  'membership.why_paid.rate':
    'Bu projeye yardım etmek ister misiniz? Şurada değerlendirin:',
  'membership.why_paid.close': 'Kapat',

  // Membership Selector
  'membership_selector.title': 'Vocably Premium',
  'membership_selector.subtitle':
    'Aktif kullanım yoluyla dil öğrenen kişiler için oluşturuldu',
  'membership_selector.feature1.title':
    'Masaüstü tarayıcıda yeni bir kelime mi gördünüz?',
  'membership_selector.feature1.desc1':
    'Chrome veya Safari uzantılarını kullanarak tek tıklamayla seçin, çevirin ve flash kart oluşturun.',
  'membership_selector.feature1.desc2':
    'iOS kullanıcıları iPhone ve iPad için iOS Safari uzantısından da yararlanabilir.',
  'membership_selector.feature2.title':
    'Herhangi bir Android uygulamasında yeni bir kelime mi gördünüz?',
  'membership_selector.feature2.desc1':
    'Seçin ve çevirmek ve flash kart oluşturmak için Vocably ile paylaşın.',
  'membership_selector.feature2.desc2': 'Seçin ve dokunun',
  'membership_selector.feature3.title':
    'Gerçek hayatta yeni bir kelime mi gördünüz?',
  'membership_selector.feature3.desc':
    'Çevirmek ve otomatik flash kart oluşturmak için Google Translate yerine iOS ve Android için Vocably Mobil Uygulamasını kullanın.',
  'membership_selector.feature4.title':
    'Bir şey söylemek istiyor ama kelimeyi bilmiyor musunuz?',
  'membership_selector.feature4.desc':
    'iOS ve Android için Vocably Mobil Uygulamasında ana dilinizde doğru kelimeyi bulun. Daha sonra tekrar etmek için flash kart olarak kaydedin.',
  'membership_selector.feature5.title':
    'Android için e-kitap okuyucularının çoğuyla sorunsuz çalışır',
  'membership_selector.feature5.desc':
    'E-kitapta herhangi bir kelimeyi tıklayın, çevirisini görün ve yüksek kaliteli flash kart olarak kaydedin.',
  'membership_selector.feature6.title': 'Tüm kartlarınız bulutta kaydedilir',
  'membership_selector.feature6.desc':
    'Bunları herhangi bir mobil cihazınızda (iOS veya Android) entegre SRS sistemi ile çalışabilir, ayrıca doğrudan bir web tarayıcısında da inceleyebilirsiniz.',
  'membership_selector.comparison_title': 'Ücretsiz ve Premium arasındaki fark',
  'membership_selector.unlimited_translations': 'Sınırsız çeviri',
  'membership_selector.unlimited_collections': 'Sınırsız kart koleksiyonu',
  'membership_selector.unlimited_sessions': 'Sınırsız çalışma oturumu',
  'membership_selector.unlimited_decks': 'Sınırsız dil koleksiyonları',
  'membership_selector.cloud_storage':
    'Kartlar bulutta saklanır ve tüm platformlarda erişilebilir',
  'membership_selector.card_saving': 'Koleksiyon {{count}} karta ulaştığında,',
  'membership_selector.cards_per_day':
    'günde en fazla {{count}} kart ekleyebilirsiniz',
  'membership_selector.unlimited': 'istediğiniz kadar kart ekleyebilirsiniz',
  'membership_selector.previous_card': 'Çalışırken önceki karta geri dönme',
  'membership_selector.once_per_session': 'Oturum başına bir kez',
  'membership_selector.frequency_indicator': 'Sıklık göstergesi',
  'membership_selector.limited': 'Sınırlı',
  'membership_selector.unlimited_short': 'Sınırsız',
  'membership_selector.social_proof':
    'Vocably, dil öğrenimini aktif olarak sürdüren insanların ihtiyaçlarına tamamen odaklanan tek araçtır. Yeni bir ürün olmakla birlikte, yüzlerce kişi onu gerçek dünya dil pratiği için kullanıyor.',
  'membership_selector.per_month': 'Aylık',
  'membership_selector.monthly': 'Aylık',
  'membership_selector.yearly': 'Yıllık',
  'membership_selector.billed_monthly': 'Aylık faturalandırılır',
  'membership_selector.billed_yearly': 'Yıllık {{total}} faturalandırılır',
  'membership_selector.start_trial': 'Ücretsiz denemeyi başlat',
  'membership_selector.secure_payment': 'Güvenli ödeme',
  'membership_selector.cancel_anytime': 'İstediğin zaman iptal et',
  'membership_selector.free_trial_3_days': '3 gün ücretsiz deneme',
  'membership_selector.free_trial_7_days': '7 gün ücretsiz deneme',
  'membership_selector.total': 'Toplam',
  'membership_selector.select': 'Seç',
  'membership_selector.trial_3_days': '3 gün ücretsiz deneyin.',
  'membership_selector.trial_7_days': '7 gün ücretsiz deneyin.',
  'membership_selector.cancel': 'İstediğiniz zaman iptal edin.',
  'membership_selector.cards_stay':
    'Aboneliğinizi iptal etmeye karar verirseniz, tüm kaydettiğiniz kartlar koleksiyonunuzda kalacak.',
  'membership_selector.best_value': 'En avantajlı',
  'membership_selector.save': '%{{percent}} tasarruf',
  'membership_selector.free': 'Ücretsiz',
  'membership_selector.premium': 'Premium',
  'membership_selector.features_title':
    'Kelimeleri karşılaştığınız her yerde öğrenin',

  // Settings
  'settings.title': 'Ayarlar',
  'settings.account': 'Hesap',
  'settings.email': 'E-posta',
  'settings.create_account_title': 'Ücretsiz bir hesap oluşturun',
  'settings.create_account_desc':
    'Kelimeleri kart olarak kaydedin, aralıklı tekrar ile çalışın ve tarayıcı uzantısı ile mobil uygulama arasında senkronize edin.',
  'settings.create_account': 'Hesap oluştur',
  'settings.have_account': 'Zaten bir hesabınız var mı?',
  'settings.sign_in': 'Giriş yap',
  'settings.help': 'Yardım ve destek',
  'settings.getting_started': 'Başlarken',
  'settings.getting_started_desc': 'Vocably’yi kurmak için kısa bir rehber.',
  'settings.open_guide': 'Rehberi aç',
  'settings.mobile_app': 'Mobil uygulama',
  'settings.danger_zone': 'Tehlikeli bölge',
  'settings.delete_account_desc':
    'Hesabınızı ve tüm kartlarınızı kalıcı olarak silin. Bu işlem geri alınamaz.',
  'settings.delete': 'Sil',
  'settings.need_help': 'Yardıma mı ihtiyacınız var?',
  'settings.contact': 'İletişim',
  'settings.respond_everyone': 'Herkese yanıt veriyorum.',
  'settings.study_settings': 'Çalışma ayarları',
  'settings.max_cards': 'Çalışma oturumu başına maksimum kart sayısı',
  'settings.max_new_cards_per_day': 'Günlük maksimum yeni kart sayısı',
  'settings.max_new_cards_per_day_hint':
    'Bu seçenek yalnızca «Yeni» grubunda birikmiş çok sayıda yeni kartı olan deneyimli kullanıcılar için anlamlıdır.',
  'settings.random_select': 'Çalışmak için kartları rastgele seç',
  'settings.random_warning':
    'Bu seçeneği etkinleştirmek genellikle <strong>kötü bir fikirdir</strong>. Bu seçenek akıllı çalışma algoritmasını devre dışı bırakır. Akıllı çalışma algoritmasını devre dışı bırakan kişiler sonunda çalışma ilerlemeleriyle hayal kırıklığına uğrar.',
  'settings.read_how':
    "Vocably'nin daha kısa sürede daha fazla kelime öğrenmenize yardımcı olmak için akıllı çalışma algoritmasını nasıl kullandığını okuyun.",
  'settings.sync_cards':
    'Kartlarınızı masaüstü ve mobil cihazlar arasında senkronize edin.',
  'settings.mobile_features':
    'Mobil uygulama aynı zamanda şu özel özellikleri de içerir:',
  'settings.feature_tags': 'Etiketle Gruplandır',
  'settings.feature_ai_dict': 'Yapay Zeka Sözlüğü',
  'settings.feature_prompts': 'İstem Tabanlı Koleksiyon Oluşturma',
  'settings.scan_qr': 'Yüklemek için QR kodu tarayın:',
  'settings.interface_language': 'Arayüz dili',
  'settings.signed_in_as': '{{email}} olarak giriş yapıldı',
  'settings.delete_account': 'Hesabımı sil',
  'settings.delete_dialog.title': 'Hesabımı Sil',
  'settings.delete_dialog.confirm':
    '{{email}} hesabını silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.',
  'settings.delete_dialog.yes': 'Evet',
  'settings.delete_dialog.no': 'Hayır, teşekkürler',
  'settings.study_steps.title': 'Çalışma Adımları',
  'settings.study_steps.premium_only':
    'Yalnızca premium kullanıcılar için mevcut.',
  'settings.study_steps.become_premium': 'Premium üye olun.',
  'settings.study_steps.preview': 'Önizleme',
  'settings.study_steps.drag_to_reorder':
    'Yeniden sıralamak için sürükleyin, etkinleştirmek veya devre dışı bırakmak için geçiş yapın.',
  'settings.study_steps.mf': 'Doğru çeviriyi seçin',
  'settings.study_steps.sf': 'Doğru çeviriyi hatırlayın',
  'settings.study_steps.mb': 'Doğru kelime veya ifadeyi seçin',
  'settings.study_steps.ab': 'Doğru kelime veya ifadeyi harflerle düzenleyin',
  'settings.study_steps.sb': 'Doğru kelime veya ifadeyi hatırlayın',

  // Feedback
  'feedback.title': 'Geri Bildirim',
  'feedback.p1':
    'Özellikler eksik mi? Sorularınız var mı yoksa Vocably hakkındaki düşüncelerinizi paylaşmak ister misiniz? Sizi duymaktan memnuniyet duyarım!',
  'feedback.p2':
    'Her kullanıcıya yanıt veriyorum, genellikle birkaç gün içinde.',
  'feedback.p3': 'E-posta adresinize yanıt vereceğim',
  'feedback.apple_email':
    'Bu, kayıt sırasında bana verdiğiniz gizli bir Apple e-postası gibi görünüyor, ancak merak etmeyin; sorunsuz çalışmalıdır.',
  'feedback.placeholder': 'Lütfen mesajınızı buraya yazın...',
  'feedback.provide_email':
    'Geri bildirimine kişisel bir yanıt verebilmem için lütfen e-posta adresini yaz.',
  'feedback.no_email':
    'Lütfen sana yanıt verebilmem için mesajının içinde bir e-posta adresi ekle.',
  'feedback.send_anyway': 'Yine de gönder',
  'feedback.submit': 'Gönder',
  'feedback.success': 'Mesajınız başarıyla gönderildi. İşte gönderdiğiniz:',
  'feedback.error':
    'Maalesef geri bildiriminizi gönderirken bir hata oluştu. Lütfen daha sonra tekrar deneyin.',

  // Import
  'import.title': "CSV'den Kart İçe Aktar",
  'import.loading_decks': 'Koleksiyonlar yükleniyor...',
  'import.what_language': 'Hangi dili içe aktarmak istiyorsunuz?',
  'import.import_cards_for': 'İçe aktarılacak kartlar için dil:',
  'import.csv_two_columns':
    'CSV dosyası sekmeyle ayrılmış iki sütun içermelidir',
  'import.copy_paste':
    'Google Sheets, CSV dosyasından kopyalayıp yapıştırın veya',
  'import.upload_csv': 'CSV dosyası yükle',
  'import.placeholder': 'Google Sheets CSV verilerinizi buraya yapıştırın.',
  'import.dont_know': 'Nereden başlayacağınızı bilmiyor musunuz?',
  'import.download_example': 'CSV dosyası örneğini indirin',
  'import.csv_error':
    'Her CSV satırı iki değer içermelidir: bir kelime/ifade ve onun çevirisi. Değerler sekmeyle ayrılmalıdır',
  'import.trouble': 'İçe aktarmayla ilgili sorun mu yaşıyorsunuz?',
  'import.let_me_know': 'Bana bildirin',
  'import.help_best': '— elimden geleni yapacağım.',
  'import.preview': 'Önizleme',
  'import.add_tags': 'Etiket ekle',
  'import.analysing': 'Analiz ediliyor',
  'import.import_cards': 'Kartları İçe Aktar',
  'import.success.title': 'Kartlarınız başarıyla içe aktarıldı.',
  'import.success.import_more': 'Daha fazla kart içe aktar',
  'import.success.go_to_cards': 'İçe aktarılan kartlarınıza gidin',
  'import.failure.title': 'Hata',
  'import.failure.error': 'İçe aktarma sırasında bir hata oluştu.',
  'import.failure.logged': 'Hata kaydedildi ve inceleyeceğim.',
  'import.failure.try_again': 'Lütfen daha sonra tekrar deneyin.',
  'import.failure.close': 'Kapat',

  // Not Found
  'not_found.404': '404',
  'not_found.message': 'İstenen sayfa bulunamadı.',

  // Preview Study Step
  'preview_step.loading': 'Çalışma oturumu...',
  'preview_step.completed': 'Adım tamamlandı',
  'preview_step.completed_hint':
    'Bu adım, çalışma oturumlarınızda böyle görünecek.',
  'preview_step.try_again': 'Tekrar Dene',
  'preview_step.back_to_settings': 'Ayarlara Geri Dön',

  // Android Translate
  'android_translate.loading': 'Örnek metin yükleniyor...',
  'android_translate.how_to':
    'Herhangi bir web sitesinde veya uygulamada herhangi bir kelimeyi çevirmek için:',
  'android_translate.step1': 'Kelimeyi seçin',
  'android_translate.step2': 'Tıklayın',
  'android_translate.step3': '"Vocably ile Çevir"e tıklayın',
  'android_translate.try_it': 'Bu metinde deneyin',

  // Subscription
  'subscription.title': 'Her şey hazır!',
  'subscription.subtitle':
    "Vocably'yi desteklediğiniz için teşekkürler. Premium artık tüm cihazlarınızda etkin.",
  'subscription.plan': 'Plan',
  'subscription.free_trial': 'Ücretsiz deneme',
  'subscription.trial_days': '{{days}} gün',
  'subscription.status': 'Durum',
  'subscription.view_membership': 'Üyeliği görüntüle',
  'subscription.start_learning': 'Öğrenmeye başla',
  'subscription.receipt': 'Makbuzunuz e-posta adresinize gönderildi.',

  // SRS
  'srs.card.space_hint': 'Klavyede boşluk tuşu',
  'srs.card.show_question': 'Soruyu göster',
  'srs.card.show_answer': 'Cevabı göster',
  'srs.card.clear_all': 'Tümünü temizle',
  'srs.card.left_arrow': 'Klavyede sol ok veya 1',
  'srs.card.weak': 'Zayıf',
  'srs.card.not_yet': 'Henüz değil',
  'srs.card.down_arrow': 'Klavyede aşağı ok veya 2',
  'srs.card.somewhat': 'Biraz',
  'srs.card.almost': 'Neredeyse',
  'srs.card.right_arrow': 'Klavyede sağ ok veya 3',
  'srs.card.strong': 'Güçlü',
  'srs.card.got_it': 'Anladım',
  'srs.success.one_more': 'Bir tur daha',
  'srs.success.finish': 'Bitir',
  'srs.success.quote.0':
    'Akıcılık bir günde gelmez; her gün biraz daha yakına gelir. Devam et.',
  'srs.success.quote.1':
    'Bıraktığın yerde değil, devam ettiğin yerde dili öğrenirsin.',
  'srs.success.quote.2':
    'Bugün anlamadığın cümle, yarın ezbere bildiğin cümle olacak.',
  'srs.success.quote.3':
    'Her tekrar, beynine «bu kelime önemli» demenin bir yoludur.',
  'srs.success.quote.4': 'Yavaş ilerlemek, durmaktan sonsuz kez daha iyidir.',
  'srs.success.quote.5':
    'Dil öğrenmek zor değildir; sadece sabır ister. Sen sabırlısın.',
  'srs.success.quote.6':
    'Unutmak öğrenmenin bir parçasıdır; hatırlamak için geri dönmek yeter.',
  'srs.success.quote.7':
    'Bir kelimeyi onuncu kez gördüğünde, ilk dokuz seferin işe yaradığını anlarsın.',
  'srs.success.quote.8':
    'Mükemmel cümleler kurmayı bekleme; hatalı cümlelerle konuşmaya başla.',
  'srs.success.quote.9':
    'Her gün on dakika, ayda bir gün maratondan daha çok şey öğretir.',
  'srs.success.quote.10': 'Zor günler, en çok büyüdüğün günlerdir. Pes etme.',
  'srs.success.quote.11': 'Akıcılık yeteneğin değil, ısrarın ödülüdür.',
  'srs.success.quote.12':
    'Bugün öğrendiğin kelime, gelecekteki bir konuşmanın anahtarıdır.',
  'srs.success.quote.13':
    'Bir dili konuşmak için cesaret, öğrenmek için ise sebat gerekir.',
  'srs.success.quote.14':
    'Geri kaldığını sandığın anlar, çoğu kişinin vazgeçtiği anlardır. Sen vazgeçme.',
  'srs.success.quote.15':
    'Küçük adımlar da seni zirveye taşır; yeter ki adım atmaya devam et.',
  'srs.success.quote.16':
    'Dil bir kas gibidir; çalıştırdıkça güçlenir, bıraktıkça unutulur.',
  'srs.success.quote.17': 'Bugünkü çaban, gelecekteki rahatlığının bedelidir.',
  'srs.success.quote.18':
    'Her yeni kelime, dünyaya açılan yeni bir penceredir.',
  'srs.success.quote.19':
    'Hata yapmaktan korkma; her hata seni doğruya bir adım yaklaştırır.',
  'srs.success.quote.20': 'Tekrarın sıkıcı olduğu yerde, ustalık başlar.',
  'srs.success.quote.21':
    'Bir dili öğrenmek, sabırla örülen bir köprü inşa etmek gibidir.',
  'srs.success.quote.22':
    'Bugün zor gelen, yarın doğal gelecek. Sadece devam et.',
  'srs.success.quote.23':
    'Vazgeçmediğin sürece başarısız olamazsın; sadece henüz varmadın.',
  'srs.success.quote.24':
    'Her çalışma seansı, gelecekteki kendine verdiğin bir armağandır.',
  'srs.success.quote.25':
    'İlerleme bazen görünmezdir; ama her tekrar sessizce iz bırakır.',
  'srs.success.quote.26':
    'Yeni bir dil, yeni bir hayatın kapısını aralar. Anahtarı bırakma.',
  'srs.success.quote.27':
    'Süreklilik, yetenekten daha güçlüdür. Her gün geri dön.',
  'srs.streak.consecutive_day': 'gün üst üste.',
  'srs.streak.consecutive_days': 'gün üst üste.',
  'srs.streak.days.0': 'Paz',
  'srs.streak.days.1': 'Pzt',
  'srs.streak.days.2': 'Sal',
  'srs.streak.days.3': 'Çar',
  'srs.streak.days.4': 'Per',
  'srs.streak.days.5': 'Cum',
  'srs.streak.days.6': 'Cmt',
  'srs.reverse_front.guess_the': 'Tahmin et',
  'srs.reverse_front.type_in_the': 'Yaz',
  'srs.reverse_front.example': 'Örnek',
  'srs.reverse_front.examples': 'Örnekler',
  'srs.front.present_tenses': '(şimdiki: {{value}})',
  'srs.front.past_tenses': '(geçmiş: {{value}})',
  'srs.front.plural': '(çoğul: {{value}})',
  'srs.back.present': 'Şimdiki zaman',
  'srs.back.past': 'Geçmiş zaman',
  'srs.back.plural': 'Çoğul hali',
  'srs.back.empty_card':
    'Bu kartın çevirisi veya tanımı yok. Bu kartı düzenle.',

  // Header
  'header.menu': 'Menü',
  'header.your_cards': 'Kartlarınız',
  'header.setup': 'Uzantıyı Kur',
  'header.premium': 'Premium',
  'header.settings': 'Sistem Ayarları',
  'header.import': 'İçe Aktar',
  'header.feedback': 'Geri Bildirim',
  'header.pdf_reader': 'PDF Okuyucu',
  'header.sign_out': 'Çıkış Yap',
  'header.sign_in': 'Giriş yap',

  // Alert
  'alert.error': 'Hata',

  // Back Button
  'back_button.back': 'Geri',

  // Page Titles
  'page.sign_in': 'Giriş Yap',
  'page.auto_sign_in': 'Otomatik Giriş',
  'page.sign_up': 'Hesap Oluştur',
  'page.verify_email': 'E-postayı Doğrula',
  'page.forgot_password': 'Şifremi Unuttum',
  'page.reset_password': 'Şifreyi Sıfırla',
  'page.preview_study_step': 'Çalışma Adımını Önizle',
  'page.settings': 'Ayarlar',
  'page.feedback': 'Geri Bildirim',
  'page.import_cards': 'Kart İçe Aktar',
  'page.set_up': 'Kurulum',
  'page.dashboard': 'Ana Sayfa',
  'page.study': 'Çalış',
  'page.edit_deck': 'Desteyi Düzenle',
  'page.export_deck': 'Desteyi Dışa Aktar',
  'page.welcome': 'Hoş Geldiniz',
  'page.user_info': 'Kullanıcı Bilgisi',
  'page.uninstall': 'Kaldır',
  'page.ios_extension': 'iOS Safari Uzantısı',
  'page.android_translate': 'Android ile Çevir',
  'page.subscribe': 'Abone Ol',
  'page.subscription_success': 'Başarılı',
  'page.try_out': "Vocably'yi Dene",
  'page.membership': 'Üyelik',

  // Uninstall Survey
  'uninstall.header': 'Uzantı kaldırıldı.',
  'uninstall.intro':
    'Uzantıyı kaldırdınız çünkü hoşunuza gitmeyen bir şey vardı.\nNeydi bu? Belki gelecek bir sürümde düzeltebilirim.',
  'uninstall.reason.not_often': 'Çok sık kullanmıyorum',
  'uninstall.reason.lost_motivation': 'Motivasyonumu kaybettim',
  'uninstall.reason.dont_understand': 'Nasıl kullanılacağını anlamıyorum',
  'uninstall.reason.translation_quality': 'Çeviri kalitesinden memnun değilim',
  'uninstall.reason.use_something_else': 'Başka bir şey kullanıyorum',
  'uninstall.reason.other': 'Diğer',
  'uninstall.use_something_else_placeholder':
    'Lütfen bunun yerine ne kullandığınızı söyleyin',
  'uninstall.other_placeholder': 'Lütfen ne olduğunu söyleyin',
  'uninstall.email_invite':
    "Vocably'yi sürekli geliştiriyorum ve sorununuzun gelecek bir sürümde çözülmesi oldukça olası. E-postanızı bırakın, sorun çözüldüğünde sizi bizzat haberdar edeyim.",
  'uninstall.email_placeholder': 'E-posta adresiniz (isteğe bağlı)',
  'uninstall.submit': 'Gönder',
  'uninstall.success': 'Geri bildiriminiz için teşekkürler!',
  ...languageTranslations.tr,
};
