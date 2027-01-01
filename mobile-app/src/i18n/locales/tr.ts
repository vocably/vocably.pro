import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Sıfırla',
    cancel: 'İptal',
    delete: 'Sil',
    save: 'Tamam',
    done: 'Tamam',
    close: 'Kapat',
    back: 'Geri',
    ok: 'Tamam',
    yes: 'Evet',
    no: 'Hayır',
    error: 'Hata',
    goBack: 'Geri dön',
    operationFailed: 'İşlem gerçekleştirilemedi.',
    signIn: 'Giriş yap',
    presentTenses: '(şimdiki: {{value}})',
    pastTenses: '(geçmiş: {{value}})',
    plural: '(çoğul: {{value}})',
    frequency_1: 'Nadir kelime',
    frequency_2: 'Oldukça yaygın kelime',
    frequency_3: 'Yaygın kelime',
    examples: 'Örnekler',
    lookUpWithVocably: 'Vocably ile çevir',
  },
  appLanguagePicker: {
    title: 'Uygulama dili',
  },
  nav: {
    myCards: 'Kartlarım',
    lookUp: 'Sözlük',
    tools: 'Araçlar',
    settings: 'Ayarlar',
    studySettings: 'Çalışma ayarları',
    editCard: 'Kartı düzenle',
    chatWithCard: 'Kart hakkında sohbet et',
    cardGenerator: 'Kart oluşturucu',
    feedback: 'Geri bildirim',
    createAccount: 'Hesap oluştur',
    previewStudyStep: 'Çalışma adımını önizle',
    exportDeck: 'Kartları dışa aktar',
  },
  settings: {
    notRegistered: 'Henüz kayıtlı değilsin.',
    streak: {
      current: 'Mevcut seri',
      longest: 'En uzun seri',
      studiedToday: 'Bugün çalıştın',
      notStudiedToday: 'Bugün henüz çalışmadın',
      studiedTodayHint: 'Serini uzatmak için yarın tekrar gel.',
      keepStreakHint: 'Serini sürdürmek için bugün çalış.',
      startStreakHint: 'Yeni bir seri başlatmak için bugün çalış.',
      days_one: '{{count}} gün',
      days_other: '{{count}} gün',
    },
    createAccount: 'Hesap oluştur',
    appLanguage: 'Uygulama dili: {{label}}',
    studySettings: 'Çalışma ayarları',
    studyReminders: {
      title: 'Çalışma hatırlatıcıları',
      body: 'Çalışma hatırlatıcıları, <bold>{{languageName}}</bold> kartlarını gözden geçirmen için günde bir kez gönderilir.',
      perLanguageHint:
        'Her dilin kendine ait hatırlatıcı ayarları «Dili düzenle» ekranından yapılır.',
      unregisteredHint:
        'Çalışma hatırlatıcıları, kayıtsız kullanıcılar için kullanılamaz.',
    },
    feedback: {
      title: 'Geri bildirim gönder',
      body: 'Önemli bir özellik mi eksik veya Vocably hakkındaki düşüncelerini benimle paylaşmak mı istiyorsun? Senden haber almayı çok isterim.',
    },
    signOut: 'Çıkış yap',
    deleteAccount: {
      menuItem: 'Hesabımı sil',
      title: 'Hesabını silmek istiyor musun?',
      message: 'Bu işlem geri alınamaz.',
    },
    deleteData: {
      menuItem: 'Verilerimi sil',
      title: 'Verilerini silmek istiyor musun?',
      message: 'Bu işlem geri alınamaz.',
    },
    version: 'Sürüm: {{version}}',
  },
  feedback: {
    thanksTitle: 'Geri bildirimin için teşekkürler.',
    thanksFollowUp: 'Kısa süre içinde e-postayla seninle iletişime geçeceğim.',
    sendFailed:
      'Bir şeyler ters gitti. Geri bildirimin gönderilemedi. Lütfen tekrar dene veya d@vocably.pro adresinden bana ulaş.',
    noEmailTitle: 'E-posta yok',
    noEmailMessage:
      'Lütfen sana yanıt verebilmem için mesajının içinde bir e-posta adresi ekle.',
    send: 'Gönder',
    intro:
      'Soruların veya özellik istekleri mi var? Bana istediğin zaman ulaşabilirsin.',
    personalReply:
      'Mesajını bizzat okuyacağım ve birkaç gün içinde sana e-postayla cevap vereceğim.',
    willReplyTo: 'Sana <bold>{{email}}</bold> adresine cevap vereceğim.',
    privateRelayNote:
      'Kayıt sırasında özel bir Apple e-postası paylaşmışsın gibi görünüyor, ama merak etme — sorunsuz çalışmalı.',
    provideEmail:
      'Geri bildirimine kişisel bir yanıt verebilmem için lütfen e-posta adresini yaz.',
    messagePlaceholder: 'Mesajını buraya yaz',
  },
  error: {
    clearData: {
      title: 'Uygulama verileri temizlensin mi?',
      message:
        'Uygulama verilerini temizlemek, kayıtsız kullanıcılar için tüm ilerlemeyi kalıcı olarak siler. Devam edilsin mi?',
    },
    tryAgain: 'Tekrar dene',
    tryHarder: 'Daha çok çalış!',
    clearAndSignOut: 'Uygulama verilerini temizle ve çıkış yap',
  },
  howToGroupCards: {
    intro: 'Kartları etiketlerle gruplayabilirsin.',
    swipeLeft: 'Mevcut bir kartı sola kaydır ve <tagPlusIcon /> düğmesine bas.',
    tapOnNew: 'Veya yeni eklenen bir kartta <tagPlusIcon /> düğmesine bas.',
    studyByTag:
      'En az bir etiket oluşturulduğunda, seçili bir etiketi veya etiket grubunu çalışmak için Çalış düğmesindeki <tagIcon /> simgesine bas.',
  },
  subscription: {
    loadingCustomerStatus: 'Müşteri durumu yükleniyor',
    goPremium: "Premium'a geç",
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Sonraki ödeme: {{date}}',
    validUntil: 'Geçerlilik: {{date}}',
    manageSubscription: 'Aboneliği yönet',
    refreshHint:
      'Değişikliklerin uygulamaya yansıması birkaç dakika sürebilir.',
    refresh: 'Yenile',
  },
  paidAccount: {
    youArePremium: 'Premium kullanıcısın',
    why: 'Neden?',
    iDontKnow: 'Bilmiyorum.',
    possibleReasons: 'Olası nedenler:',
    reasonEarlyUser: "Vocably'nin ilk aktif kullanıcılarından birisin",
    reasonILikeYou: 'Seni seviyorum',
    enjoyPremium: "Her durumda, Premium'un tadını çıkar.",
    wantToHelp:
      "Bu uygulamaya yardım etmek ister misin? <rate>{{storeName}}'da değerlendir</rate>.",
  },
  debug: {
    menuTitle: 'Hata ayıklama menüsü',
    languageTransformations: 'Dil dönüşümleri',
    studyStreak: 'Çalışma serisi',
    studyStreakTransformations: 'Çalışma serisi dönüşümleri',
    clearStorage: 'Depolama verilerini temizle',
  },
  studySettings: {
    maxCardsPerSession: 'Her çalışma oturumundaki maksimum kart sayısı',
    maxNewPerDay: 'Günde alınabilecek maksimum yeni kart sayısı',
    pronounceExample: 'Örnek cümleyi seslendir',
    pronounceExampleHint:
      'Bu seçenek, çalışma sırasında uygun anlarda rastgele bir örnek cümle çalmasını sağlar. <icon /> seçeneği açık olmalıdır — bu seçenek Çalışma ekranının sağ üst köşesindedir.',
    randomize: 'Çalışmak için kartları rastgele seç',
    randomizeHint:
      '<warningIcon /> Bu seçeneği açmak genellikle <bold>kötü bir fikirdir</bold>. Akıllı çalışma algoritmasını devre dışı bırakır. Akıllı algoritmayı devre dışı bırakanlar zamanla ilerlemelerinden hayal kırıklığına uğrar.',
    srsLink:
      "Vocably'nin akıllı çalışma algoritmasını nasıl kullanarak daha kısa sürede daha çok kelime öğrenmene yardımcı olduğunu okuyabilirsin.",
  },
  studyFlow: {
    mf: 'Doğru çeviriyi seç (çoktan seçmeli soru)',
    sf: 'Doğru çeviriyi hatırla',
    mb: 'Doğru kelimeyi veya ifadeyi seç (çoktan seçmeli soru)',
    ab: 'Doğru kelimeyi veya ifadeyi harflere göre düzenle',
    sb: 'Doğru kelimeyi veya ifadeyi hatırla',
    default: 'Yeni adım',
    preview: 'Önizleme',
    premiumOnly: 'Premium kullanıcılara açık',
    upgradeToPremium: "Premium'a geç",
    previewedTitle: 'Önizleme tamamlandı',
    previewedText: 'Bu adım çalışma sırasında böyle işler.',
    previewedPremiumText: "Bu adımı çalışmalarına eklemek için Premium'a geç.",
    previewTryAgain: 'Tekrar dene',
    previewClose: 'Kapat',
    heading: 'Kart başına çalışma adımları',
    rearrangeHintBefore: 'Adımları yeniden düzenlemek için ',
    rearrangeHintAfter: ' kullan.',
  },
  cardsLimit: {
    openVocablySettings: "Yükseltmek için Vocably → Ayarlar'ı aç.",
    upgradeToPremium: "Premium'a geç",
    collectionHas_one:
      'Koleksiyonunda <bold>{{maxCards}}</bold> kart var. Şimdi günde <bold>{{count}} kart</bold> kaydedebilirsin. Premium kullanıcıların bu sınırı yoktur.',
    collectionHas_other:
      'Koleksiyonunda <bold>{{maxCards}}</bold> kart var. Şimdi günde <bold>{{count}} kart</bold> kaydedebilirsin. Premium kullanıcıların bu sınırı yoktur.',
    collectionHasMoreThan_one:
      'Koleksiyonunda <bold>{{maxCards}}</bold> karttan fazla var. Şimdi günde <bold>{{count}} kart</bold> kaydedebilirsin. Premium kullanıcıların bu sınırı yoktur.',
    collectionHasMoreThan_other:
      'Koleksiyonunda <bold>{{maxCards}}</bold> karttan fazla var. Şimdi günde <bold>{{count}} kart</bold> kaydedebilirsin. Premium kullanıcıların bu sınırı yoktur.',
  },
  chat: {
    thinking: 'Düşünüyor...',
    errorOccurred: 'Bir hata oluştu. Lütfen tekrar dene.',
    explain: 'Açıkla',
    examples: 'Örnekler',
    remember: 'Hatırla',
    explainMessage: 'Açıkla',
    examplesMessage: 'Birkaç örnek cümle ver',
    rememberMessage: 'Bu kartı hatırlamama yardım et',
    inputDisabled: 'Bu giriş şu anda devre dışı.',
    inputPlaceholder: 'Mesajını buraya yaz...',
    initialMessage:
      '<bold>{{source}}</bold> hakkında istediğin her şeyi sor ya da hazır seçeneklerden birini kullan:',
    initialMessageWithPartOfSpeech:
      '{{partOfSpeech}} <bold>{{source}}</bold> hakkında istediğin her şeyi sor ya da hazır seçeneklerden birini kullan:',
  },
  dashboard: {
    loadingCards: 'Kartlar yükleniyor...',
    study: 'Çalış',
    studySelectedTags: 'Çalış',
    tagsLabel: 'Etiketler:',
    cardsWithNoTags: 'Etiketsiz kartlar',
    deleteCardFailedTitle: 'Hata: Kart silinemedi',
    deleteCardFailedMessage:
      'Hay aksi! Kart silinmeye çalışılırken bir şeyler ters gitti. Lütfen daha sonra tekrar dene.',
    searchPlaceholder: 'Koleksiyonunda ara...',
    section: {
      today: 'Bugün için planlanan',
      expired: 'Yetiştirmek için',
      notStarted: 'Yeni',
      tomorrow: 'Yarın',
      future: 'Planlanan',
    },
    empty: {
      title: 'Koleksiyonun ilk kelimelerine hazır',
      subtitle:
        'Buraya kaydettiğin her kelime, günlük pratiğin için bir karta dönüşür. Nasıl başlamak istediğini seç:',
      lookUpTitle: 'Bir kelime ara',
      lookUpDescription:
        'Yapay zekâ destekli sözlükte herhangi bir kelime veya ifadeyi bul ve tek dokunuşla kaydet.',
      generatorTitle: 'AI ile kart oluştur',
      generatorDescription:
        'Bir konu seç ve çalışmaya hazır bir kelime listesi al.',
      stepFind: 'Bir kelime bul',
      stepSave: 'Kart olarak kaydet',
      stepRemember: 'Unutmadan tekrar et',
      noCardsForSearch: '<bold>{{searchText}}</bold> için kart bulunamadı.',
      noCardsForTag: '<bold>{{tagTitle}}</bold> etiketli kartın yok.',
      noCardsForTags: 'Seçili etiketler için kart bulunamadı.',
      curious: 'Meraklı birisin ve bu yüzden seni sevdim.',
    },
    fewCards: {
      title_one: 'Şimdilik yalnızca {{count}} kart',
      title_other: 'Şimdilik yalnızca {{count}} kart',
      message:
        "Bu kadar az kartla Vocably'nin üzerinde çalışabileceği pek bir şey yok ve farkı neredeyse hissetmezsiniz. Aralıklı tekrar, koleksiyonunuz büyüdükçe parlar.",
      habit:
        "Bunu alışkanlık hâline getirin: karşılaştığınız her yeni kelime doğrudan Vocably'ye.",
      lookUpTitle: 'Yeni bir kelime mi? Hemen arayın',
      lookUpDescription:
        'Her yeni kelime keşfettiğinizde sözlüğü açın ve tek dokunuşla kaydedin.',
      generatorTitle: 'Toplu kart oluşturun',
      generatorDescription:
        'Bir konu seçin ve tek seferde bir düzine faydalı kelime ekleyin.',
      iosTranslatorTitle: "Vocably'yi varsayılan çevirmeniniz yapın",
      iosTranslatorDescription:
        'Ekranda seçtiğiniz her metni çevirin ve kart olarak kaydedin.',
      safariTitle: "Doğrudan Safari'de çevirin",
      safariDescription:
        'Vocably uzantısını açın ve herhangi bir siteyi okurken kelimeleri kaydedin.',
      androidTitle: 'Her uygulamada çevirin',
      androidDescription:
        'Tarayıcıda bir kelime seçin, menüyü açın ve "Translate with Vocably"yi seçin.',
    },
    mayBeStudiedIn_one: '{{count}} dakika sonra çalışılabilir.',
    mayBeStudiedIn_other: '{{count}} dakika sonra çalışılabilir.',
    dueDate: {
      tomorrow: 'yarın',
      inDays_one: '{{count}} gün içinde',
      inDays_other: '{{count}} gün içinde',
    },
  },
  deck: {
    editDeckTitle: '{{languageName}} düzenle',
    studyRemindersTitle: '{{languageName}} için çalışma hatırlatıcıları',
  },
  editCard: {
    updateFailedTitle: 'Hata: Kart güncellenemedi',
    updateFailedMessage:
      'Hay aksi! Kart güncellenmeye çalışılırken bir şeyler ters gitti. Lütfen tekrar dene.',
    deletePrompt: {
      title: 'Bu kartı sil?',
      message: 'Bu işlem geri alınamaz.',
    },
    unableToDelete: 'Kart silinemedi. Lütfen tekrar dene.',
    deletingCard: 'Kart siliniyor...',
    resetPrompt: {
      title: 'Çalışma ilerlemesi sıfırlansın mı?',
      message: 'Bu işlem geri alınamaz.',
      confirm: 'Sıfırla',
    },
    unableToReset: 'Çalışma ilerlemesi sıfırlanamadı. Lütfen tekrar dene.',
    addOrRemoveTags: 'Kart etiketlerini (klasörler) ekle veya kaldır',
    resetStudyProgress: 'Çalışma ilerlemesini sıfırla',
    rawCardData: 'Ham kart verisi',
    reviewSchedule: {
      nextReview: 'Sonraki tekrar',
      today: 'bugün',
      showIn: 'Şu kadar sonra göster',
      days: 'gün',
      prompt: {
        title: 'Bu kart {{count}} gün sonra gösterilsin mi?',
        message: 'Sonraki tekrar: {{date}}\nBu işlem geri alınamaz.',
        confirm: 'Ertele',
      },
      unableToReschedule: 'Kart ertelenemedi. Lütfen tekrar dene.',
    },
  },
  editDeck: {
    studySettings: 'Çalışma ayarları',
    exportDeck: 'Dili dışa aktar',
    studyReminders: 'Çalışma hatırlatıcıları',
    studyRemindersUnregisteredHint:
      'Çalışma hatırlatıcıları, kayıtsız kullanıcılar için geçici olarak devre dışı.',
    hideDefinitions: 'Tanımları gizle',
    hideDefinitionsHint:
      'Uygulama, Kartlarım ekranında ve çalışma sırasında daha az tanım göstermeye çalışır.',
    deckContainsCards_one: '{{count}} kartın var.',
    deckContainsCards_other: '{{count}} kartın var.',
    deleteDeck: 'Bu dili sil',
    deleteDeckPrompt: {
      title: '{{languageName}} silinsin mi?',
      message: 'Bu işlem geri alınamaz.',
    },
    deleteDeckError: {
      title: 'Hata: Dil silinirken sorun çıktı',
      message:
        'Hay aksi! Dil silinmeye çalışılırken bir şeyler ters gitti. Lütfen daha sonra tekrar dene.',
    },
  },
  generateCards: {
    loadingPreset: 'Çeviri ön ayarı yükleniyor...',
    errorUnable: 'Kartlar oluşturulamadı. Lütfen tekrar dene.',
    intro:
      'Bir konu yaz, Vocably saniyeler içinde onu kartlara dönüştürsün: mutfak kelimelerinden kurallara uymayı reddeden fiillere kadar.',
    experimental:
      'Bu özellik yeni. Geliştirilebilecek bir şey varsa <feedback>bana mesaj gönder</feedback>.',
    examplesToTry:
      'Nereden başlayacağını bilmiyor musun? Bunlardan birini dene:',
    exampleIrregularVerbs: 'düzensiz fiiller',
    exampleAnimals: 'hayvanlar',
    examplePopularIdioms: 'popüler deyimler',
    placeholder: 'Aklına ne gelirse...',
    generating: 'Kartlar oluşturuluyor...',
    followingWillBeGenerated: 'Aşağıdaki kartlar oluşturulacak:',
  },
  languageSelector: {
    addNewLanguage: 'Yeni dil ekle',
    popularLanguages: 'Popüler diller',
    selected: 'Seçildi',
    availableLanguages: 'Kullanılabilir diller',
    select: 'Seç',
    studyLanguage: 'Çalışılan dil',
    yourLanguages: 'Dillerin',
    deviceLanguage: 'Cihaz dili',
    preferredLanguages: 'Tercih edilen diller',
    motherTongue: 'Anadil',
    preferred: 'Popüler diller',
    search: 'Ara...',
  },
  lookUp: {
    loadingPreset: 'Çeviri ön ayarı yükleniyor...',
    lookUpFailedTitle: 'Hata: Arama başarısız',
    lookUpFailedMessage:
      'Hay aksi! Arama yapılırken bir şeyler ters gitti. Lütfen daha sonra tekrar dene.',
    searchPlaceholder: 'Herhangi bir dilde herhangi bir kelime',
    lookingForCollections: 'Kart koleksiyonu mu arıyorsun?',
    tryAiGenerator: 'AI kart oluşturucuyu dene',
    questionsOrSuggestions: 'Sorular veya öneriler?',
    connectOnTelegram: "Telegram'dan bağlan",
    joinDiscord: "Discord'a katıl",
    sendMessage: 'Mesaj gönder',
    conductingAnalysis: 'Daha ayrıntılı analiz yapılıyor...',
    explanationTitle: 'Açıklama',
    selectLanguageLearning: 'Öğrendiğin dili seç.',
    selectMotherTongue: 'Anadilini seç',
    searchHintForExample: 'Örneğin:',
    searchHintOr: 'veya',
    historyTitle: 'Son aramalar',
    removeHistoryItem: 'Geçmişten kaldır',
  },
  notifications: {
    checking: 'Kontrol ediliyor...',
    loadingPreset: 'Ön ayar yükleniyor...',
    loadFailed: {
      sorry: 'Çok üzgünüm.',
      cannotLoad: 'Sistem, çalışma hatırlatıcı durumunu yükleyemiyor.',
      informed: 'Bu konuda zaten bilgilendirildim.',
      tryAgain: 'Lütfen daha sonra tekrar dene.',
    },
    enabledFor: '{{languageString}} için açık',
    remindersDescription:
      'Çalışma hatırlatıcıları, {{languageName}} kartlarını gözden geçirmen için günde bir kez gönderilir.',
    failedTitle: 'Çalışma hatırlatıcıları başarısız',
    failedAndroidMessage:
      'Bildirimler otomatik olarak ayarlanamıyor. Lütfen Uygulama Bilgileri ayarlarından etkinleştir.',
    failedIosMessage:
      'Bildirimler otomatik olarak ayarlanamıyor. Lütfen Ayarlar → Vocably üzerinden etkinleştir.',
    deniedAndroidMessage:
      'Bildirimler otomatik olarak ayarlanamıyor. Lütfen Uygulama Bilgileri ayarlarından etkinleştir.',
    deniedIosMessage:
      'Bildirimler otomatik olarak ayarlanamıyor. Lütfen Ayarlar → Vocably üzerinden etkinleştir.',
    openSettings: 'Ayarları aç',
    enableReminders: 'Hatırlatıcıları etkinleştir',
    receiveAt: 'Saat',
  },
  cardsNotifications: {
    allow: 'Kart bildirimlerine izin ver',
    description:
      'Her bildirim, {{languageName}} kartlarından rastgele birini gösterir. Yeni kartlar, eklediğin gün veya ertesi gün gösterilir.',
    range: 'Saat aralığı: {{from}} – {{to}}',
    every1h: 'Her saat',
    every2h: '2 saatte bir',
    every3h: '3 saatte bir',
    every4h: '4 saatte bir',
    lastNoticeTitle: 'Kartlar gelmeye devam etsin',
    lastNoticeBody:
      'Kart bildirimleri almaya devam etmek için Vocably uygulamasını aç.',
    failedTitle: 'Kart bildirimleri başarısız',
    channelName: 'Kartlar',
  },
  study: {
    loading: 'Yükleniyor...',
    finish: 'Bitir',
    takeOneMoreRound: 'Bir tur daha yap',
    cardUpdateFailedTitle: 'Hata: Kart güncellenemedi',
    cardUpdateNetworkError:
      'Bağlantı koptuğu için cevabın kaydedilemedi. Oturum duracak ve başarısız olan cevaptan devam edecek.',
    cardUpdateTechnicalError:
      'Hay aksi! Teknik bir sorun nedeniyle çalışma oturumuna devam edilemiyor. Lütfen daha sonra tekrar dene.',
    exitStudySession: 'Çalışma oturumundan çık',
    tapDot: {
      touch: 'Dokun',
    },
    swipeGrade: {
      notYet: 'Henüz değil',
      almost: 'Neredeyse',
      gotIt: 'Biliyorum!',
    },
    arrangeByLetters: {
      clearAll: 'Tümünü temizle',
      showMeTheAnswer: 'Cevabı göster',
    },
    cardBack: {
      emptyCardMessage: 'Bu kartın çevirisi veya tanımı yok. Bu kartı düzenle.',
    },
    multiChoice: {
      showCorrectAnswer: 'Doğru cevabı göster',
    },
    reverseCardBack: {
      theAnswerIs: 'Cevap',
    },
    reverseCardFront: {
      examples_one: 'Örnek',
      examples_other: 'Örnekler',
    },
    motivationalQuotes: {
      '0': 'Akıcılık bir günde gelmez; her gün biraz daha yakına gelir. Devam et.',
      '1': 'Bıraktığın yerde değil, devam ettiğin yerde dili öğrenirsin.',
      '2': 'Bugün anlamadığın cümle, yarın ezbere bildiğin cümle olacak.',
      '3': 'Her tekrar, beynine «bu kelime önemli» demenin bir yoludur.',
      '4': 'Yavaş ilerlemek, durmaktan sonsuz kez daha iyidir.',
      '5': 'Dil öğrenmek zor değildir; sadece sabır ister. Sen sabırlısın.',
      '6': 'Unutmak öğrenmenin bir parçasıdır; hatırlamak için geri dönmek yeter.',
      '7': 'Bir kelimeyi onuncu kez gördüğünde, ilk dokuz seferin işe yaradığını anlarsın.',
      '8': 'Mükemmel cümleler kurmayı bekleme; hatalı cümlelerle konuşmaya başla.',
      '9': 'Her gün on dakika, ayda bir gün maratondan daha çok şey öğretir.',
      '10': 'Zor günler, en çok büyüdüğün günlerdir. Pes etme.',
      '11': 'Akıcılık yeteneğin değil, ısrarın ödülüdür.',
      '12': 'Bugün öğrendiğin kelime, gelecekteki bir konuşmanın anahtarıdır.',
      '13': 'Bir dili konuşmak için cesaret, öğrenmek için ise sebat gerekir.',
      '14': 'Geri kaldığını sandığın anlar, çoğu kişinin vazgeçtiği anlardır. Sen vazgeçme.',
      '15': 'Küçük adımlar da seni zirveye taşır; yeter ki adım atmaya devam et.',
      '16': 'Dil bir kas gibidir; çalıştırdıkça güçlenir, bıraktıkça unutulur.',
      '17': 'Bugünkü çaban, gelecekteki rahatlığının bedelidir.',
      '18': 'Her yeni kelime, dünyaya açılan yeni bir penceredir.',
      '19': 'Hata yapmaktan korkma; her hata seni doğruya bir adım yaklaştırır.',
      '20': 'Tekrarın sıkıcı olduğu yerde, ustalık başlar.',
      '21': 'Bir dili öğrenmek, sabırla örülen bir köprü inşa etmek gibidir.',
      '22': 'Bugün zor gelen, yarın doğal gelecek. Sadece devam et.',
      '23': 'Vazgeçmediğin sürece başarısız olamazsın; sadece henüz varmadın.',
      '24': 'Her çalışma seansı, gelecekteki kendine verdiğin bir armağandır.',
      '25': 'İlerleme bazen görünmezdir; ama her tekrar sessizce iz bırakır.',
      '26': 'Yeni bir dil, yeni bir hayatın kapısını aralar. Anahtarı bırakma.',
      '27': 'Süreklilik, yetenekten daha güçlüdür. Her gün geri dön.',
    },
  },
  exportDeck: {
    title: '{{languageName}} dışa aktar',
    loadingCards: 'Kartlar yükleniyor...',
    advancedExportInfo:
      'Daha gelişmiş dışa aktarma işlevi yalnızca kayıtlı kullanıcılar için web tarayıcısında kullanılabilir.',
    loginWithAccount: 'Hesabınla giriş yap',
    deprecatedCardsExcluded:
      'Eski bir sözlük sağlayıcısıyla oluşturuldukları için bazı kartlar hariç tutuldu.',
    copyToClipboard: 'Panoya kopyala',
    copiedToClipboard: 'Panoya kopyalandı.',
  },
  loginModal: {
    syncAcrossDevices: 'Cihazlar arasında senkronize et',
    useBrowserExtensions: 'Tarayıcı uzantılarını kullan',
    importExportCsv: 'CSV verilerini içe ve dışa aktar',
  },
  loginForm: {
    screenTitle: 'Giriş yap veya kayıt ol',
    bySigningInYouAgreeToOur: 'Giriş yaparak şunları kabul etmiş olursun:',
    termsAndConditions: 'Şartlar ve Koşullar',
    and: 've',
    privacyPolicy: 'Gizlilik Politikası',
    or: 'veya',
    email: 'E-posta',
    password: 'Şifre',
    showPassword: 'Göster',
    hidePassword: 'Gizle',
    continueWithGoogle: 'Google ile devam et',
    continueWithApple: 'Apple ile devam et',
    submit: 'Giriş yap',
    forgotPassword: 'Şifrenizi mi unuttunuz?',
    noAccount: 'Hesabınız yok mu?',
    createAccount: 'Hesap oluştur',
    emailConfirmed: 'E-posta adresiniz doğrulandı. Lütfen giriş yapın.',
  },
  signUp: {
    screenTitle: 'Hesap oluşturun',
    submit: 'Hesap oluştur',
    haveAccount: 'Zaten bir hesabınız var mı?',
    signIn: 'Giriş yap',
    byCreatingAccountYouAgreeToOur:
      'Hesap oluşturarak şunları kabul etmiş olursunuz:',
  },
  verifyEmail: {
    screenTitle: 'E-posta adresinizi doğrulayın',
    intro:
      '{{email}} adresine bir doğrulama kodu gönderdim. Devam etmek için kodu aşağıya girin.',
    code: 'Doğrulama kodu',
    submit: 'Doğrula',
    resend: 'Yeni kod gönder',
    resendIn: '{{seconds}} sn sonra yeni kod gönder',
    resent: 'Yeni kod yolda.',
    changeEmail: 'Başka bir e-posta kullan',
  },
  forgotPassword: {
    screenTitle: 'Şifrenizi sıfırlayın',
    intro:
      'Vocably için kullandığınız e-posta adresini girin, yeni bir şifre belirlemeniz için size bir kod göndereyim.',
    submit: 'Kod gönder',
    backToSignIn: 'Girişe dön',
  },
  resetPassword: {
    screenTitle: 'Yeni bir şifre belirleyin',
    intro: '{{email}} için bir hesap varsa sıfırlama kodu yolda.',
    code: 'Sıfırlama kodu',
    newPassword: 'Yeni şifre',
    submit: 'Kaydet ve giriş yap',
  },
  passwordRules: {
    minLength: 'En az 8 karakter',
    lowercase: 'Bir küçük harf',
    uppercase: 'Bir büyük harf',
    digit: 'Bir rakam',
    symbol: '! veya ? gibi bir sembol',
  },
  authErrors: {
    invalidCredentials: 'E-posta veya şifre hatalı.',
    userNotConfirmed: 'Lütfen önce e-posta adresinizi doğrulayın.',
    usernameExists: 'Bu e-posta ile zaten bir hesap var.',
    emailTakenGoogle:
      'Bu e-posta, Google ile giriş yapan bir hesaba ait. Lütfen Google ile devam edin.',
    emailTakenApple:
      'Bu e-posta, Apple ile giriş yapan bir hesaba ait. Lütfen Apple ile devam edin.',
    emailTakenGoogleOrApple:
      'Bu e-posta, Google veya Apple ile giriş yapan bir hesaba ait. Lütfen bunlardan biriyle devam edin.',
    emailTakenPassword:
      'Bu e-posta, şifreli bir hesaba ait. Lütfen e-posta adresiniz ve şifrenizle giriş yapın.',
    invalidEmail: 'Lütfen geçerli bir e-posta adresi girin.',
    codeMismatch: 'Kod hatalı. Lütfen kontrol edip tekrar deneyin.',
    codeExpired: 'Kodun süresi doldu. Lütfen yeni bir kod isteyin.',
    tooManyAttempts:
      'Çok fazla deneme. Lütfen birkaç dakika bekleyip tekrar deneyin.',
    invalidPassword: 'Bu şifre gereksinimleri karşılamıyor.',
    network: 'Bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.',
    cancelled: 'Giriş iptal edildi.',
    unknown: 'Bir şeyler ters gitti. Lütfen tekrar deneyin.',
  },
  languageScreen: {
    motherTongueQuestion: 'Anadilin nedir?',
    motherTongueHint: 'Akıcı şekilde konuşabildiğin dili seç.',
  },
  welcome: {
    formIntro: 'Başlamak için lütfen birkaç soruyu yanıtla.',
    questionStudyLanguage: 'Hangi dili çalışıyorsun?',
    multipleLanguagesHint:
      'Birden fazla dil öğrenebilirsin. Şimdilik başlamak için bir tane seç.',
    setup: 'Kurulum',
    previous: 'Önceki',
    next: 'Sonraki',
    skip: 'Atla',
    goToApp: 'Uygulamaya git',
    slideCard: {
      looksUpWords:
        'Vocably kelimeleri arar ve şuna benzer flash kartlar oluşturur:',
      translatesWords:
        'Vocably kelimeleri çevirir ve şuna benzer flash kartlar oluşturur:',
      fallbackNote: 'Vocably yazarından bir not',
      fallbackBody:
        'Bu örnek kartlar yanlış ve kafa karıştırıcı. Bunun için özür dilerim. {{sourceLang}} öğrenen ve {{targetLang}} konuşan kullanıcılar için doğru örnekler üzerinde çalışıyorum.',
      saveFlashcardsBefore: 'Flash kartlarını',
      saveFlashcardsAfter:
        'kaydedebilir ve aralıklı tekrar sistemiyle çalışabilirsin.',
    },
    slideLookUp: {
      intro:
        '<bold>{{sourceLanguage}}</bold> dilinde yeni bir kelime veya ifade mi görüyor ya da duyuyorsun? Ara ve bir flash kart olarak kaydet!',
    },
    slideReverseTranslate: {
      intro:
        '<bold>{{sourceLanguage}}</bold> dilinde bir şey söylemek istiyor ama kelimeyi bilmiyor musun? <bold>{{targetLanguage}}</bold> dilinde ara.',
    },
    slideSelectToTranslate: {
      into_Safari:
        "Mobil Safari'de yeni bir kelime mi gördün? <bold>Vocably uzantısı</bold> ile ara.",
      into_Android: 'Android cihazının ekranında yeni bir kelime mi gördün?',
      androidStep1: 'Kelimeyi seç',
      androidStep2: 'Tıkla',
      androidStep3: "«Translate with Vocably»'ye tıkla",
    },
    slideDesktopBrowser: {
      intro:
        "Masaüstü bilgisayar mı kullanıyorsun? Web'de gezinmek için şu dillerden birinde",
      or: 'veya',
      browserExtensionSuffix: 'tarayıcı uzantısını yükle',
    },
  },
  languages: {
    loading: 'Diller yükleniyor...',
  },
  auth: {
    authenticating: 'Kimlik doğrulanıyor...',
    sessionExpired: 'Kimlik doğrulama oturumunun süresi doldu.',
    signInAgain: 'Tekrar giriş yap',
    anonymousUserError: {
      title: 'Anonim kullanıcı oluşturulamadı',
      message: 'Anonim kullanıcı oluşturulurken kritik bir hata oluştu.',
    },
  },
  tagMenu: {
    intro:
      'Etiketler gruplar veya klasörler gibidir, ama daha iyisidir. Başlamak için «Yeni etiket ekle»ye bas.',
    addNewTag: 'Yeni etiket ekle',
    editTag: '{{title}} düzenle',
    swipeLeftToEdit: 'Etiketi düzenlemek için sola kaydır.',
    swipeRightToDelete: 'Etiketi silmek için sağa kaydır. Kartların silinmez.',
    removeTagError: 'Etiket kaldırılırken bir hata oluştu. Lütfen tekrar dene.',
    updateTagError:
      'Etiket güncellenirken bir hata oluştu. Lütfen tekrar dene.',
    add: 'Ekle',
    newTagName: 'Yeni etiket adı',
  },
  cardForm: {
    wordOrPhrase: 'Kelime veya ifade',
    translation: 'Çeviri',
    partOfSpeech: 'Sözcük türü',
    transcriptionIpa: 'Transkripsiyon (IPA)',
    definition: 'Tanım',
    example: 'Örnek',
    relatedWords: 'İlgili kelimeler',
    partsOfSpeech: {
      noun: 'isim',
      verb: 'fiil',
      adjective: 'sıfat',
      adverb: 'zarf',
      phrase: 'ifade',
    },
  },
  discoverySurvey: {
    screenTitle: 'Son soru',
    question: "Vocably'yi nasıl duydun?",
    hint: "Tek dokunuş yeterli. Bu, Vocably'nin senin gibi daha fazla kullanıcıya ulaşmasına yardımcı olur.",
    whatIsIt: 'Tam olarak nasıl?',
    typePlaceholder: 'Buraya yaz',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Bir arkadaştan',
      other: 'Diğer',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        "Vocably'yi iOS çevirmeni olarak kullan ve herhangi bir uygulamada seçtiğin metni çevir.",
      aiCardGenerator: 'AI kart oluşturucu',
      tipsHeader: 'İpuçları',
      editCards: 'Kartları düzenle',
      groupCards: 'Kartları grupla (klasörlerde)',
      importExportCsv: 'CSV içe ve dışa aktar',
      allCardsList: 'Tüm kartlar tek listede',
      androidTranslate:
        'Telefonundaki herhangi bir uygulamada seçilen metni nasıl çevirirsin.',
      iosTranslate:
        'Vocably iOS Safari uzantısıyla herhangi bir web sitesinde herhangi bir kelimeyi çevir.',
      desktopExtension:
        'Bilgisayarında Chrome veya Safari mi kullanıyorsun? Vocably uzantısını dene.',
      grammarChecker: 'Dilbilgisi denetleyici',
      provideFeedback: 'Geri bildirim gönder',
      feedbackBody:
        'Önemli bir özellik mi eksik veya Vocably hakkındaki düşüncelerini benimle paylaşmak mı istiyorsun? Senden haber almayı çok isterim.',
      supportBody:
        "Vocably'nin büyümesine yardım etmek ister misin? Bu eylemlerden herhangi biri bu proje için inanılmaz bir fark yaratır.",
      rate: "{{storeName}}'da uygulamayı değerlendir",
      shareOnFacebook: "Uygulamayı Facebook'ta arkadaşlarınla paylaş",
      shareOnTwitter: "Uygulamayı Twitter/X'te paylaş",
    },
    howToEditCards: {
      title: 'Kartları düzenle',
      intro: 'Kartları üç şekilde düzenleyebilirsin:',
      myCardsItem:
        '<bold>Kartlarım ekranı</bold>: Düzenleme menüsünü görmek için bir kartı sola kaydır.',
      studySessionItem:
        '<bold>Çalışma oturumu</bold>: «Düzenle» (<editIcon/>) düğmesine dokun.',
      browserItem:
        '<bold>Tarayıcıda</bold>: <link>vocably.pro</link> adresinde kart ekleyip düzenleyebilirsin. Bunun için bir hesabın olmalı.',
    },
    howToGroupCards: {
      title: 'Kartları grupla',
    },
    howToImportAndExport: {
      title: 'CSV içe ve dışa aktar',
      importCards: 'Kartları içe aktar',
      importNote:
        '<alertIcon/> İçe aktarma yalnızca kayıtlı kullanıcılar için kullanılabilir. Web sitesine yönlendirileceksin.',
      exportCards: '{{languageName}} kartlarını dışa aktar',
    },
    iosTranslator: {
      title: 'iOS çevirmeni',
      intro:
        "Vocably'yi iOS'un çeviri uygulaması yap ve kelimeleri tarayıcıda, Kitaplar'da, Mail'de ve daha fazlasında çevir.",
      howItWorks: 'Nasıl çalışır',
      step1:
        'Herhangi bir uygulamada bir kelime veya ifade seç ve <bold>{{translate}}</bold> seçeneğine dokun.',
      step2:
        'Vocably, çeviriyle birlikte uygulamanın üzerinde açılır. Kelimeyi uygulamadan çıkmadan kart olarak kaydet.',
      setUp: 'Kurulum',
      step3:
        "iOS Ayarlar'da <bold>{{path}}</bold> bölümünü aç ve <bold>Vocably</bold> seçeneğini seç.",
      openSettings: 'Ayarları aç',
      copy: 'Kopyala',
      lookUp: 'Araştır',
      translate: 'Çevir',
      apps: 'Uygulamalar',
      defaultApps: 'Varsayılan Uygulamalar',
      translation: 'Çeviri',
    },
    howToViewStudyStatistics: {
      title: 'Tüm kartlar tek listede',
      intro:
        'Tüm kartlarını yeniden eskiye doğru tek bir listede görmeyi tercih ediyorsan <myCards>Kartlarım</myCards> sekmesine git ve istatistik düğmesine (<statisticsIcon/>) dokun.',
      backToPlan: 'Çalışma planına dönmek için düğmeye tekrar dokun.',
      randomSelection:
        'Çalışılacak kartlar rastgele seçildiğinde istatistik düğmesi görünmez ve kartlar her zaman tek bir listede gösterilir. Bunu <studySettings>Çalışma ayarları</studySettings> bölümünden değiştirebilirsin.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: "Giriş yapmak için Vocably'yi aç.",
      openVocably: "Vocably'yi aç",
    },
    receivingText: 'Metin alınıyor...',
  },
  paymentSuccess: {
    title: "Premium'a hoş geldin",
    thankYou:
      "Vocably'ye şans verdiğin için teşekkürler. Desteğin benim için çok değerli.",
    rateButton: "Vocably'yi {{storeName}}'da değerlendir",
    feedbackBefore:
      'Bir şey eksikse veya beğenmediğin bir şey varsa, bana her zaman Discord, Telegram veya',
    feedbackLink: 'doğrudan uygulamadan',
    feedbackAfter: ' yazabilirsin. Her geri bildirimi ciddiye alıyorum.',
    continue: 'Öğrenmeye devam et',
  },
  requestFeedback: {
    question:
      "Vocably'yi tek başıma geliştiriyorum ve her değerlendirme bu projeyi daha ileriye taşımama yardımcı oluyor.",
    rateButton: "Vocably'yi {{storeName}}'da değerlendir",
    feedbackPrompt:
      'Bir fikrin mi var, eksik bir şey mi gördün? Her mesajı okuyorum.',
    feedbackButton: 'Geri bildirim gönder',
    later: 'Daha sonra',
    neverAgain: 'Bir daha sorma',
  },
  cardDefinition: {
    relatedWords: 'İlgili:',
    present: 'Şimdiki zaman',
    past: 'Geçmiş zaman',
    plural: 'Çoğul hali',
  },
  streak: {
    consecutiveDays_one: 'art arda gün.',
    consecutiveDays_other: 'art arda gün.',
    days: {
      '0': 'Paz',
      '1': 'Pzt',
      '2': 'Sal',
      '3': 'Çar',
      '4': 'Per',
      '5': 'Cum',
      '6': 'Cmt',
    },
  },
  frequencyHint: {
    score: 'Puan {{score}}/{{max}}',
    description_1:
      'Bu kelimeyle nadiren karşılaşırsınız. Ama onu bilmek konuşmanıza özel bir çekicilik katar ve sizi öne çıkarır.',
    description_2: 'Bu kelimeyle zaman zaman karşılaşırsınız. Öğrenmeye değer.',
    description_3:
      'Bu kelime sürekli okuduğunuz ve duyduğunuz kelimelerden biridir. Öğrenmek hemen fayda sağlar.',
    premiumBadge: 'Premium',
    premium:
      'Kelime sıklığı bir Premium özelliğidir. Ücretsiz kullanıcılar onu deneyebilir, Premium ile ise aradığınız her kelimede görürsünüz.',
    unavailable: 'Sıklık puanı sınırlı',
    unavailablePremium:
      "Kelime sıklığı bir Premium özelliğidir ve ücretsiz kullanıcılar için her zaman kullanılamaz. Aradığınız her kelimenin sıklığını istediğiniz zaman ve sınırsız görmek için Premium'a geçin.",
    accessibilityHint: 'Sıklığın ne anlama geldiğini gösterir',
  },
  cardVote: {
    title: "Vocably'yi geliştirmeye yardımcı olmak için bu kartı değerlendirin",
    description:
      'Bu kart kaliteli mi? Başparmak yukarı veya aşağı ile değerlendirin. Her oy, Vocably kartlarını daha iyi hale getirir.',
    voteUp: 'İyi kart',
    voteDown: 'Kötü kart',
    accessibilityLabel: 'Kartı değerlendir',
  },
  translateExtension: {
    nothingSelected: 'Aramak için bir kelime veya ifade seçin.',
    replaceWithTranslation: 'Çeviriyle değiştir',
  },
  language: languageTranslations.tr,
};

export default translations;
