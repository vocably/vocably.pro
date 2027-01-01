import { BaseTranslations } from '../index';
import { languageTranslations } from '@vocably/i18n';

const translations: BaseTranslations = {
  common: {
    reset: 'Đặt lại',
    cancel: 'Hủy',
    delete: 'Xóa',
    save: 'Lưu',
    done: 'Xong',
    close: 'Đóng',
    back: 'Quay lại',
    ok: 'OK',
    yes: 'Có',
    no: 'Không',
    error: 'Lỗi',
    goBack: 'Trở lại',
    operationFailed: 'Không thể thực hiện thao tác.',
    signIn: 'Đăng nhập',
    presentTenses: '(hiện tại: {{value}})',
    pastTenses: '(quá khứ: {{value}})',
    plural: '(số nhiều: {{value}})',
    frequency_1: 'Từ hiếm gặp',
    frequency_2: 'Từ khá phổ biến',
    frequency_3: 'Từ phổ biến',
    examples: 'Ví dụ',
    lookUpWithVocably: 'Dịch với Vocably',
  },
  appLanguagePicker: {
    title: 'Ngôn ngữ ứng dụng',
  },
  nav: {
    myCards: 'Thẻ của tôi',
    lookUp: 'Từ điển',
    tools: 'Công cụ',
    settings: 'Cài đặt',
    studySettings: 'Cài đặt học tập',
    editCard: 'Chỉnh sửa thẻ',
    chatWithCard: 'Trò chuyện về thẻ',
    cardGenerator: 'Trình tạo thẻ',
    feedback: 'Phản hồi',
    createAccount: 'Tạo tài khoản',
    previewStudyStep: 'Xem trước bước học',
    exportDeck: 'Xuất thẻ',
  },
  settings: {
    notRegistered: 'Bạn chưa đăng ký.',
    streak: {
      current: 'Streak hiện tại',
      longest: 'Streak dài nhất',
      studiedToday: 'Hôm nay bạn đã học',
      notStudiedToday: 'Hôm nay bạn chưa học',
      studiedTodayHint: 'Hãy quay lại vào ngày mai để kéo dài streak.',
      keepStreakHint: 'Hãy học hôm nay để giữ streak.',
      startStreakHint: 'Hãy học hôm nay để bắt đầu streak mới.',
      days_other: '{{count}} ngày',
    },
    createAccount: 'Tạo tài khoản',
    appLanguage: 'Ngôn ngữ ứng dụng: {{label}}',
    studySettings: 'Cài đặt học tập',
    studyReminders: {
      title: 'Nhắc nhở học tập',
      body: 'Nhắc nhở học tập được gửi mỗi ngày một lần để bạn ôn lại các thẻ <bold>{{languageName}}</bold>.',
      perLanguageHint:
        'Mỗi ngôn ngữ có cài đặt nhắc nhở riêng, có thể chỉnh trong màn hình «Chỉnh sửa ngôn ngữ».',
      unregisteredHint:
        'Nhắc nhở học tập không khả dụng cho người dùng chưa đăng ký.',
    },
    feedback: {
      title: 'Gửi phản hồi',
      body: 'Bạn thấy thiếu tính năng quan trọng nào hay chỉ muốn chia sẻ ý kiến về Vocably? Tôi rất muốn nghe từ bạn.',
    },
    signOut: 'Đăng xuất',
    deleteAccount: {
      menuItem: 'Xóa tài khoản của tôi',
      title: 'Xóa tài khoản của bạn?',
      message: 'Thao tác này không thể hoàn tác.',
    },
    deleteData: {
      menuItem: 'Xóa dữ liệu của tôi',
      title: 'Xóa dữ liệu của bạn?',
      message: 'Thao tác này không thể hoàn tác.',
    },
    version: 'Phiên bản: {{version}}',
  },
  feedback: {
    thanksTitle: 'Cảm ơn phản hồi của bạn.',
    thanksFollowUp: 'Tôi sẽ liên hệ với bạn qua email sớm.',
    sendFailed:
      'Đã có lỗi xảy ra. Phản hồi của bạn chưa được gửi. Vui lòng thử lại hoặc liên hệ với tôi qua email d@vocably.pro.',
    noEmailTitle: 'Không có email',
    noEmailMessage:
      'Vui lòng đính kèm địa chỉ email ngay trong tin nhắn để tôi có thể phản hồi bạn.',
    send: 'Gửi',
    intro: 'Có câu hỏi hoặc đề xuất? Hãy liên hệ với tôi bất cứ lúc nào.',
    personalReply:
      'Tôi sẽ đích thân đọc tin nhắn của bạn và trả lời bạn qua email trong vài ngày.',
    willReplyTo: 'Tôi sẽ trả lời bạn qua địa chỉ email <bold>{{email}}</bold>.',
    privateRelayNote:
      'Có vẻ bạn đã chia sẻ địa chỉ email riêng tư của Apple khi đăng ký, nhưng đừng lo — nó vẫn hoạt động bình thường.',
    provideEmail:
      'Vui lòng cung cấp địa chỉ email để tôi có thể gửi phản hồi cá nhân cho bạn.',
    messagePlaceholder: 'Nhập tin nhắn của bạn tại đây',
  },
  error: {
    clearData: {
      title: 'Xóa dữ liệu ứng dụng?',
      message:
        'Xóa dữ liệu ứng dụng sẽ vĩnh viễn xóa toàn bộ tiến trình cho người dùng chưa đăng ký. Tiếp tục?',
    },
    tryAgain: 'Thử lại',
    tryHarder: 'Cố gắng hơn nữa!',
    clearAndSignOut: 'Xóa dữ liệu ứng dụng và đăng xuất',
  },
  howToGroupCards: {
    intro: 'Bạn có thể nhóm thẻ bằng các tag.',
    swipeLeft: 'Vuốt thẻ hiện có sang trái và nhấn nút <tagPlusIcon />.',
    tapOnNew: 'Hoặc nhấn nút <tagPlusIcon /> trên thẻ vừa được thêm.',
    studyByTag:
      'Khi đã tạo ít nhất một tag, nhấn biểu tượng <tagIcon /> trên nút Học để học một tag hoặc nhóm tag đã chọn.',
  },
  subscription: {
    loadingCustomerStatus: 'Đang tải trạng thái khách hàng',
    goPremium: 'Nâng cấp Premium',
  },
  premium: {
    label: 'Premium',
    nextPayment: 'Lần thanh toán tiếp theo: {{date}}',
    validUntil: 'Hiệu lực đến: {{date}}',
    manageSubscription: 'Quản lý đăng ký',
    refreshHint: 'Có thể mất vài phút để các thay đổi hiển thị trong ứng dụng.',
    refresh: 'Làm mới',
  },
  paidAccount: {
    youArePremium: 'Bạn là người dùng Premium',
    why: 'Vì sao?',
    iDontKnow: 'Tôi cũng không biết.',
    possibleReasons: 'Lý do có thể:',
    reasonEarlyUser:
      'Bạn là một trong những người dùng tích cực đầu tiên của Vocably',
    reasonILikeYou: 'Tôi thích bạn',
    enjoyPremium: 'Dù thế nào, hãy tận hưởng Premium nhé.',
    wantToHelp:
      'Muốn ủng hộ ứng dụng này? <rate>Hãy đánh giá trên {{storeName}}</rate>.',
  },
  debug: {
    menuTitle: 'Menu gỡ lỗi',
    languageTransformations: 'Biến đổi ngôn ngữ',
    studyStreak: 'Streak học tập',
    studyStreakTransformations: 'Các biến đổi streak học tập',
    clearStorage: 'Xóa dữ liệu lưu trữ',
  },
  studySettings: {
    maxCardsPerSession: 'Số thẻ tối đa mỗi phiên học',
    maxNewPerDay: 'Số thẻ mới tối đa có thể chọn mỗi ngày',
    pronounceExample: 'Phát âm câu ví dụ',
    pronounceExampleHint:
      'Tùy chọn này khiến ứng dụng phát một câu ví dụ ngẫu nhiên vào thời điểm phù hợp trong phiên học. Tùy chọn <icon /> phải được bật — nó nằm ở góc trên bên phải màn hình Học.',
    randomize: 'Chọn thẻ học ngẫu nhiên',
    randomizeHint:
      '<warningIcon /> Bật tùy chọn này thường là một <bold>ý tưởng tồi</bold>. Nó tắt thuật toán học thông minh. Những người tắt thuật toán thông minh thường cảm thấy thất vọng với tiến độ của mình.',
    srsLink:
      'Đọc thêm về cách Vocably sử dụng thuật toán học thông minh để giúp bạn học thêm nhiều từ trong thời gian ngắn hơn.',
  },
  studyFlow: {
    mf: 'Chọn bản dịch đúng (câu hỏi nhiều lựa chọn)',
    sf: 'Nhớ lại bản dịch đúng',
    mb: 'Chọn từ hoặc cụm từ đúng (câu hỏi nhiều lựa chọn)',
    ab: 'Sắp xếp từ hoặc cụm từ đúng theo chữ cái',
    sb: 'Nhớ lại từ hoặc cụm từ đúng',
    default: 'Bước mới',
    preview: 'Xem trước',
    premiumOnly: 'Chỉ dành cho người dùng Premium',
    upgradeToPremium: 'Nâng cấp Premium',
    previewedTitle: 'Đã xem trước xong',
    previewedText: 'Đây là cách bước này hoạt động khi học.',
    previewedPremiumText: 'Nâng cấp Premium để thêm bước này vào việc học.',
    previewTryAgain: 'Thử lại',
    previewClose: 'Đóng',
    heading: 'Các bước học cho mỗi thẻ',
    rearrangeHintBefore: 'Dùng ',
    rearrangeHintAfter: ' để sắp xếp lại các bước.',
  },
  cardsLimit: {
    openVocablySettings: 'Mở Vocably → Cài đặt để nâng cấp.',
    upgradeToPremium: 'Nâng cấp Premium',
    collectionHas_other:
      'Bộ sưu tập của bạn có <bold>{{maxCards}}</bold> thẻ. Bây giờ bạn có thể lưu <bold>{{count}} thẻ mỗi ngày.</bold> Người dùng Premium không có giới hạn này.',
    collectionHasMoreThan_other:
      'Bộ sưu tập của bạn có hơn <bold>{{maxCards}}</bold> thẻ. Bây giờ bạn có thể lưu <bold>{{count}} thẻ mỗi ngày.</bold> Người dùng Premium không có giới hạn này.',
  },
  chat: {
    thinking: 'Đang suy nghĩ...',
    errorOccurred: 'Đã xảy ra lỗi. Vui lòng thử lại.',
    explain: 'Giải thích',
    examples: 'Ví dụ',
    remember: 'Ghi nhớ',
    explainMessage: 'Giải thích',
    examplesMessage: 'Cho tôi vài câu ví dụ',
    rememberMessage: 'Giúp tôi ghi nhớ thẻ này',
    inputDisabled: 'Ô nhập này đang bị tắt.',
    inputPlaceholder: 'Tin nhắn của bạn...',
    initialMessage:
      'Hãy hỏi bất cứ điều gì về <bold>{{source}}</bold>, hoặc dùng một trong các gợi ý có sẵn:',
    initialMessageWithPartOfSpeech:
      'Hãy hỏi bất cứ điều gì về {{partOfSpeech}} <bold>{{source}}</bold>, hoặc dùng một trong các gợi ý có sẵn:',
  },
  dashboard: {
    loadingCards: 'Đang tải thẻ...',
    study: 'Học',
    studySelectedTags: 'Học',
    tagsLabel: 'Tag:',
    cardsWithNoTags: 'Thẻ không có tag',
    deleteCardFailedTitle: 'Lỗi: không thể xóa thẻ',
    deleteCardFailedMessage:
      'Rất tiếc! Đã có lỗi xảy ra khi xóa thẻ. Vui lòng thử lại sau.',
    searchPlaceholder: 'Tìm trong bộ sưu tập của bạn...',
    section: {
      today: 'Dự kiến hôm nay',
      expired: 'Cần ôn lại',
      notStarted: 'Thẻ mới',
      tomorrow: 'Ngày mai',
      future: 'Dự kiến',
    },
    empty: {
      title: 'Bộ sưu tập đã sẵn sàng cho những từ đầu tiên',
      subtitle:
        'Mỗi từ bạn lưu ở đây sẽ trở thành một thẻ ghi nhớ cho việc luyện tập hằng ngày. Hãy chọn cách bắt đầu:',
      lookUpTitle: 'Tra một từ',
      lookUpDescription:
        'Tìm bất kỳ từ hoặc cụm từ nào trong từ điển AI và lưu lại chỉ với một chạm.',
      generatorTitle: 'Tạo thẻ bằng AI',
      generatorDescription:
        'Chọn một chủ đề và nhận danh sách từ sẵn sàng để học.',
      stepFind: 'Tìm một từ',
      stepSave: 'Lưu thành thẻ',
      stepRemember: 'Ôn lại trước khi quên',
      noCardsForSearch:
        'Không tìm thấy thẻ nào cho <bold>{{searchText}}</bold>.',
      noCardsForTag:
        'Bạn không có thẻ nào gắn với tag <bold>{{tagTitle}}</bold>.',
      noCardsForTags: 'Không tìm thấy thẻ nào cho các tag đã chọn.',
      curious: 'Bạn là người ham học hỏi, và vì thế tôi quý bạn.',
    },
    fewCards: {
      title_one: 'Mới có {{count}} thẻ',
      title_other: 'Mới có {{count}} thẻ',
      message:
        'Với quá ít thẻ, Vocably khó phát huy tác dụng và bạn sẽ khó cảm nhận được sự khác biệt. Lặp lại ngắt quãng chỉ thật sự hiệu quả khi bộ sưu tập của bạn không ngừng lớn lên.',
      habit:
        'Hãy biến nó thành thói quen: mỗi từ mới bạn gặp đều đi thẳng vào Vocably.',
      lookUpTitle: 'Gặp từ mới? Tra ngay',
      lookUpDescription:
        'Mở từ điển mỗi khi bạn phát hiện một từ và lưu chỉ với một chạm.',
      generatorTitle: 'Tạo nhiều thẻ cùng lúc',
      generatorDescription:
        'Chọn một chủ đề và thêm cả chục từ hữu ích trong một lần.',
      iosTranslatorTitle: 'Đặt Vocably làm trình dịch mặc định',
      iosTranslatorDescription:
        'Dịch mọi văn bản bạn chọn trên màn hình và lưu thành thẻ.',
      safariTitle: 'Dịch ngay trong Safari',
      safariDescription:
        'Bật tiện ích Vocably và lưu từ khi đang đọc bất kỳ trang web nào.',
      androidTitle: 'Dịch trong mọi ứng dụng',
      androidDescription:
        'Chọn một từ trong trình duyệt, mở menu và chọn "Translate with Vocably".',
    },
    mayBeStudiedIn_other: 'Có thể học sau {{count}} phút.',
    dueDate: {
      tomorrow: 'ngày mai',
      inDays_other: 'sau {{count}} ngày',
    },
  },
  deck: {
    editDeckTitle: 'Chỉnh sửa {{languageName}}',
    studyRemindersTitle: 'Nhắc nhở học tập cho {{languageName}}',
  },
  editCard: {
    updateFailedTitle: 'Lỗi: không thể cập nhật thẻ',
    updateFailedMessage:
      'Rất tiếc! Đã có lỗi xảy ra khi cập nhật thẻ. Vui lòng thử lại.',
    deletePrompt: {
      title: 'Xóa thẻ này?',
      message: 'Thao tác này không thể hoàn tác.',
    },
    unableToDelete: 'Không thể xóa thẻ. Vui lòng thử lại.',
    deletingCard: 'Đang xóa thẻ...',
    resetPrompt: {
      title: 'Đặt lại tiến trình học?',
      message: 'Thao tác này không thể hoàn tác.',
      confirm: 'Đặt lại',
    },
    unableToReset: 'Không thể đặt lại tiến trình. Vui lòng thử lại.',
    addOrRemoveTags: 'Thêm hoặc xóa tag của thẻ (thư mục)',
    resetStudyProgress: 'Đặt lại tiến trình học',
    rawCardData: 'Dữ liệu thô của thẻ',
    reviewSchedule: {
      nextReview: 'Lần ôn tập tiếp theo',
      today: 'hôm nay',
      showIn: 'Hiển thị sau',
      days: 'ngày',
      prompt: {
        title: 'Hiển thị thẻ này sau {{count}} ngày?',
        message:
          'Lần ôn tập tiếp theo: {{date}}\nThao tác này không thể hoàn tác.',
        confirm: 'Đổi lịch',
      },
      unableToReschedule:
        'Không thể đổi lịch ôn tập của thẻ. Vui lòng thử lại.',
    },
  },
  editDeck: {
    studySettings: 'Cài đặt học tập',
    exportDeck: 'Xuất ngôn ngữ',
    studyReminders: 'Nhắc nhở học tập',
    studyRemindersUnregisteredHint:
      'Nhắc nhở học tập tạm thời bị tắt với người dùng chưa đăng ký.',
    hideDefinitions: 'Ẩn định nghĩa',
    hideDefinitionsHint:
      'Ứng dụng sẽ cố gắng hiển thị ít định nghĩa hơn trong Thẻ của tôi và trong khi học.',
    deckContainsCards_other: 'Bạn có {{count}} thẻ.',
    deleteDeck: 'Xóa ngôn ngữ này',
    deleteDeckPrompt: {
      title: 'Xóa {{languageName}}?',
      message: 'Thao tác này không thể hoàn tác.',
    },
    deleteDeckError: {
      title: 'Lỗi khi xóa ngôn ngữ',
      message:
        'Rất tiếc! Đã có lỗi xảy ra khi xóa ngôn ngữ. Vui lòng thử lại sau.',
    },
  },
  generateCards: {
    loadingPreset: 'Đang tải cài đặt dịch...',
    errorUnable: 'Không thể tạo thẻ. Vui lòng thử lại.',
    intro:
      'Hãy nhập một chủ đề và Vocably sẽ biến nó thành thẻ học chỉ trong vài giây, từ từ vựng nhà bếp đến những động từ chẳng chịu theo quy tắc nào.',
    experimental:
      'Đây là tính năng mới. Nếu có gì cần cải thiện, <feedback>hãy nhắn cho tôi</feedback>.',
    examplesToTry: 'Chưa biết bắt đầu từ đâu? Thử một trong những gợi ý sau:',
    exampleIrregularVerbs: 'động từ bất quy tắc',
    exampleAnimals: 'động vật',
    examplePopularIdioms: 'thành ngữ phổ biến',
    placeholder: 'Bất cứ thứ gì...',
    generating: 'Đang tạo thẻ...',
    followingWillBeGenerated: 'Các thẻ sau sẽ được tạo:',
  },
  languageSelector: {
    addNewLanguage: 'Thêm ngôn ngữ mới',
    popularLanguages: 'Ngôn ngữ phổ biến',
    selected: 'Đã chọn',
    availableLanguages: 'Ngôn ngữ có sẵn',
    select: 'Chọn',
    studyLanguage: 'Ngôn ngữ học',
    yourLanguages: 'Ngôn ngữ của bạn',
    deviceLanguage: 'Ngôn ngữ thiết bị',
    preferredLanguages: 'Ngôn ngữ ưu tiên',
    motherTongue: 'Tiếng mẹ đẻ',
    preferred: 'Ngôn ngữ phổ biến',
    search: 'Tìm kiếm...',
  },
  lookUp: {
    loadingPreset: 'Đang tải cài đặt dịch...',
    lookUpFailedTitle: 'Lỗi: tra cứu thất bại',
    lookUpFailedMessage:
      'Rất tiếc! Đã có lỗi xảy ra khi tra cứu. Vui lòng thử lại sau.',
    searchPlaceholder: 'Bất kỳ từ nào trong bất kỳ ngôn ngữ nào',
    lookingForCollections: 'Đang tìm bộ sưu tập thẻ?',
    tryAiGenerator: 'Hãy thử trình tạo thẻ bằng AI',
    questionsOrSuggestions: 'Câu hỏi hoặc đề xuất?',
    connectOnTelegram: 'Kết nối qua Telegram',
    joinDiscord: 'Tham gia Discord',
    sendMessage: 'Gửi tin nhắn',
    conductingAnalysis: 'Đang phân tích kỹ hơn...',
    explanationTitle: 'Giải thích',
    selectLanguageLearning: 'Chọn ngôn ngữ bạn đang học.',
    selectMotherTongue: 'Chọn tiếng mẹ đẻ của bạn',
    searchHintForExample: 'Ví dụ:',
    searchHintOr: 'hoặc',
    historyTitle: 'Tìm kiếm gần đây',
    removeHistoryItem: 'Xóa khỏi lịch sử',
  },
  notifications: {
    checking: 'Đang kiểm tra...',
    loadingPreset: 'Đang tải cài đặt...',
    loadFailed: {
      sorry: 'Tôi rất tiếc.',
      cannotLoad: 'Hệ thống không thể tải trạng thái nhắc nhở học tập.',
      informed: 'Tôi đã được thông báo về việc này.',
      tryAgain: 'Vui lòng thử lại sau.',
    },
    enabledFor: 'Đã bật cho {{languageString}}',
    remindersDescription:
      'Nhắc nhở học tập được gửi mỗi ngày một lần để bạn ôn lại các thẻ {{languageName}}.',
    failedTitle: 'Nhắc nhở học tập thất bại',
    failedAndroidMessage:
      'Không thể tự động đặt thông báo. Vui lòng bật trong cài đặt Thông tin ứng dụng.',
    failedIosMessage:
      'Không thể tự động đặt thông báo. Vui lòng bật trong Cài đặt → Vocably.',
    deniedAndroidMessage:
      'Không thể tự động đặt thông báo. Vui lòng bật trong cài đặt Thông tin ứng dụng.',
    deniedIosMessage:
      'Không thể tự động đặt thông báo. Vui lòng bật trong Cài đặt → Vocably.',
    openSettings: 'Mở Cài đặt',
    enableReminders: 'Bật nhắc nhở',
    receiveAt: 'Giờ',
  },
  cardsNotifications: {
    allow: 'Cho phép thông báo thẻ',
    description:
      'Mỗi thông báo hiển thị một thẻ {{languageName}} ngẫu nhiên. Thẻ mới xuất hiện trong ngày bạn thêm hoặc ngày hôm sau.',
    range: 'Từ {{from}} đến {{to}}',
    every1h: 'Mỗi giờ',
    every2h: 'Mỗi 2 giờ',
    every3h: 'Mỗi 3 giờ',
    every4h: 'Mỗi 4 giờ',
    lastNoticeTitle: 'Tiếp tục nhận thẻ',
    lastNoticeBody:
      'Mở Vocably để tiếp tục nhận thông báo với các thẻ của bạn.',
    failedTitle: 'Thông báo thẻ thất bại',
    channelName: 'Thẻ',
  },
  study: {
    loading: 'Đang tải...',
    finish: 'Kết thúc',
    takeOneMoreRound: 'Thêm một vòng nữa',
    cardUpdateFailedTitle: 'Lỗi: không thể cập nhật thẻ',
    cardUpdateNetworkError:
      'Câu trả lời của bạn không được lưu do mất kết nối. Phiên học sẽ dừng và tiếp tục từ câu trả lời bị lỗi.',
    cardUpdateTechnicalError:
      'Rất tiếc! Không thể tiếp tục phiên học do sự cố kỹ thuật. Vui lòng thử lại sau.',
    exitStudySession: 'Thoát phiên học',
    tapDot: {
      touch: 'Chạm',
    },
    swipeGrade: {
      notYet: 'Chưa biết',
      almost: 'Gần đúng',
      gotIt: 'Đã nhớ!',
    },
    arrangeByLetters: {
      clearAll: 'Xóa tất cả',
      showMeTheAnswer: 'Hiển thị câu trả lời',
    },
    cardBack: {
      emptyCardMessage:
        'Thẻ này không có bản dịch hay định nghĩa. Hãy chỉnh sửa thẻ.',
    },
    multiChoice: {
      showCorrectAnswer: 'Hiển thị câu trả lời đúng',
    },
    reverseCardBack: {
      theAnswerIs: 'Câu trả lời là',
    },
    reverseCardFront: {
      examples_other: 'Ví dụ',
    },
    motivationalQuotes: {
      '0': 'Mỗi từ mới bạn học hôm nay là một viên gạch xây nên sự thông thạo ngày mai.',
      '1': 'Học ngôn ngữ là một cuộc marathon, không phải chạy nước rút. Cứ bước đều, bạn sẽ đến đích.',
      '2': 'Đừng sợ quên — mỗi lần ôn lại, từ ngữ càng khắc sâu hơn trong trí nhớ.',
      '3': 'Sự thông thạo không đến từ một ngày học miệt mài, mà từ những ngày đều đặn không bỏ cuộc.',
      '4': 'Mỗi câu bạn lắp ghép sai hôm nay là một câu bạn sẽ nói đúng vào ngày mai.',
      '5': 'Ngôn ngữ mở ra một thế giới mới; mỗi từ bạn nhớ là một chiếc chìa khóa trong tay.',
      '6': 'Tiến bộ chậm vẫn là tiến bộ. Đừng so sánh, hãy cứ kiên trì.',
      '7': 'Những phút học ngắn mỗi ngày mạnh hơn nhiều giờ học dồn vào một lần.',
      '8': 'Khó khăn hôm nay chính là kỹ năng của bạn ngày mai. Hãy tiếp tục.',
      '9': 'Mỗi tấm thẻ bạn ôn lại là một bước nhỏ đưa bạn gần hơn đến sự lưu loát.',
      '10': 'Người nói thành thạo cũng từng là người mới bắt đầu chưa bao giờ bỏ cuộc.',
      '11': 'Não bộ học ngôn ngữ qua sự lặp lại — vậy nên hãy quay lại mỗi ngày.',
      '12': 'Bạn không thất bại khi quên một từ; bạn chỉ thất bại khi ngừng ôn lại nó.',
      '13': 'Kiên trì học ngôn ngữ là món quà bạn tặng cho chính mình trong tương lai.',
      '14': 'Từng từ, từng ngày — đó là cách mọi ngôn ngữ được chinh phục.',
      '15': 'Đừng đợi cảm hứng. Hãy mở thẻ học, và cảm hứng sẽ theo sau.',
      '16': 'Mỗi lần bạn muốn dừng lại nhưng vẫn tiếp tục, sự thông thạo lại tiến gần hơn.',
      '17': 'Một ngôn ngữ không được học trong một đêm, mà được nuôi dưỡng qua từng ngày bền bỉ.',
      '18': 'Sai lầm là người thầy tốt nhất của người học ngôn ngữ. Hãy đón nhận chúng.',
      '19': 'Hôm nay bạn hiểu nhiều hơn hôm qua một chút — đó chính là chiến thắng.',
      '20': 'Sự đều đặn đánh bại tài năng khi tài năng không chịu luyện tập.',
      '21': 'Mỗi buổi ôn tập là một lời hứa bạn giữ với chính mình.',
      '22': 'Con đường đến lưu loát được lát bằng những lần ôn tập nhỏ bé, kiên trì.',
      '23': 'Đừng đếm số từ còn phải học; hãy trân trọng từng từ bạn đã làm chủ.',
      '24': 'Ngôn ngữ trả công cho lòng kiên nhẫn. Hãy gieo hôm nay và gặt mai sau.',
      '25': 'Khi việc học trở nên khó, đó là dấu hiệu bạn đang thực sự tiến bộ.',
      '26': 'Mỗi ngày bạn quay lại học là một ngày bạn từ chối bỏ cuộc.',
      '27': 'Sự thông thạo không phải đích đến, mà là phần thưởng cho người không ngừng bước đi.',
    },
  },
  exportDeck: {
    title: 'Xuất {{languageName}}',
    loadingCards: 'Đang tải thẻ...',
    advancedExportInfo:
      'Tính năng xuất nâng cao hơn chỉ khả dụng trên trình duyệt web cho người dùng đã đăng ký.',
    loginWithAccount: 'Đăng nhập bằng tài khoản của bạn',
    deprecatedCardsExcluded:
      'Một số thẻ đã bị loại bỏ vì được tạo bằng nhà cung cấp từ điển không còn được hỗ trợ.',
    copyToClipboard: 'Sao chép vào bộ nhớ tạm',
    copiedToClipboard: 'Đã sao chép vào bộ nhớ tạm.',
  },
  loginModal: {
    syncAcrossDevices: 'Đồng bộ trên các thiết bị',
    useBrowserExtensions: 'Sử dụng tiện ích mở rộng trình duyệt',
    importExportCsv: 'Nhập và xuất dữ liệu CSV',
  },
  loginForm: {
    screenTitle: 'Đăng nhập hoặc đăng ký',
    bySigningInYouAgreeToOur: 'Khi đăng nhập, bạn đồng ý với',
    termsAndConditions: 'Điều khoản và Điều kiện',
    and: 'và',
    privacyPolicy: 'Chính sách Bảo mật',
    or: 'hoặc',
    email: 'Email',
    password: 'Mật khẩu',
    showPassword: 'Hiện',
    hidePassword: 'Ẩn',
    continueWithGoogle: 'Tiếp tục với Google',
    continueWithApple: 'Tiếp tục với Apple',
    submit: 'Đăng nhập',
    forgotPassword: 'Quên mật khẩu?',
    noAccount: 'Chưa có tài khoản?',
    createAccount: 'Tạo tài khoản',
    emailConfirmed: 'Email của bạn đã được xác nhận. Vui lòng đăng nhập.',
  },
  signUp: {
    screenTitle: 'Tạo tài khoản',
    submit: 'Tạo tài khoản',
    haveAccount: 'Đã có tài khoản?',
    signIn: 'Đăng nhập',
    byCreatingAccountYouAgreeToOur: 'Bằng cách tạo tài khoản, bạn đồng ý với',
  },
  verifyEmail: {
    screenTitle: 'Xác nhận email của bạn',
    intro:
      'Tôi đã gửi mã xác nhận đến {{email}}. Nhập mã bên dưới để tiếp tục.',
    code: 'Mã xác nhận',
    submit: 'Xác nhận',
    resend: 'Gửi mã mới',
    resendIn: 'Gửi mã mới sau {{seconds}} giây',
    resent: 'Mã mới đang được gửi đến bạn.',
    changeEmail: 'Dùng email khác',
  },
  forgotPassword: {
    screenTitle: 'Đặt lại mật khẩu',
    intro:
      'Nhập email bạn dùng cho Vocably và tôi sẽ gửi cho bạn mã để chọn mật khẩu mới.',
    submit: 'Gửi mã',
    backToSignIn: 'Quay lại đăng nhập',
  },
  resetPassword: {
    screenTitle: 'Chọn mật khẩu mới',
    intro: 'Nếu có tài khoản cho {{email}}, mã đặt lại đang được gửi đến bạn.',
    code: 'Mã đặt lại',
    newPassword: 'Mật khẩu mới',
    submit: 'Lưu và đăng nhập',
  },
  passwordRules: {
    minLength: 'Ít nhất 8 ký tự',
    lowercase: 'Một chữ cái viết thường',
    uppercase: 'Một chữ cái viết hoa',
    digit: 'Một chữ số',
    symbol: 'Một ký hiệu, ví dụ ! hoặc ?',
  },
  authErrors: {
    invalidCredentials: 'Email hoặc mật khẩu không đúng.',
    userNotConfirmed: 'Vui lòng xác nhận email trước.',
    usernameExists: 'Đã có tài khoản với email này.',
    emailTakenGoogle:
      'Email này đã được dùng cho tài khoản đăng nhập bằng Google. Vui lòng tiếp tục với Google.',
    emailTakenApple:
      'Email này đã được dùng cho tài khoản đăng nhập bằng Apple. Vui lòng tiếp tục với Apple.',
    emailTakenGoogleOrApple:
      'Email này đã được dùng cho tài khoản đăng nhập bằng Google hoặc Apple. Vui lòng tiếp tục với một trong hai cách đó.',
    emailTakenPassword:
      'Email này đã được dùng cho tài khoản có mật khẩu. Vui lòng đăng nhập bằng email và mật khẩu.',
    invalidEmail: 'Vui lòng nhập địa chỉ email hợp lệ.',
    codeMismatch: 'Mã không đúng. Vui lòng kiểm tra và thử lại.',
    codeExpired: 'Mã đã hết hạn. Vui lòng yêu cầu mã mới.',
    tooManyAttempts: 'Quá nhiều lần thử. Vui lòng đợi vài phút rồi thử lại.',
    invalidPassword: 'Mật khẩu này không đáp ứng yêu cầu.',
    network: 'Không thể kết nối. Vui lòng kiểm tra kết nối internet.',
    cancelled: 'Đăng nhập đã bị hủy.',
    unknown: 'Đã xảy ra lỗi. Vui lòng thử lại.',
  },
  languageScreen: {
    motherTongueQuestion: 'Tiếng mẹ đẻ của bạn là gì?',
    motherTongueHint: 'Chọn ngôn ngữ mà bạn có thể nói trôi chảy.',
  },
  welcome: {
    formIntro: 'Để bắt đầu, hãy trả lời một vài câu hỏi.',
    questionStudyLanguage: 'Bạn đang học ngôn ngữ nào?',
    multipleLanguagesHint:
      'Bạn có thể học nhiều ngôn ngữ. Bây giờ hãy chọn một để bắt đầu.',
    setup: 'Thiết lập',
    previous: 'Trước',
    next: 'Tiếp',
    skip: 'Bỏ qua',
    goToApp: 'Vào ứng dụng',
    slideCard: {
      looksUpWords: 'Vocably tra cứu các từ và tạo thẻ học như thế này:',
      translatesWords: 'Vocably dịch các từ và tạo thẻ học như thế này:',
      fallbackNote: 'Ghi chú từ tác giả của Vocably',
      fallbackBody:
        'Các thẻ mẫu này chưa chính xác và có thể gây nhầm lẫn. Tôi xin lỗi vì điều đó. Tôi đang làm việc trên các ví dụ chính xác cho người dùng học {{sourceLang}} và nói {{targetLang}}.',
      saveFlashcardsBefore: 'Bạn có thể lưu',
      saveFlashcardsAfter:
        'các thẻ học và ôn tập với hệ thống lặp lại ngắt quãng.',
    },
    slideLookUp: {
      intro:
        'Thấy hoặc nghe một từ hay cụm từ mới bằng <bold>{{sourceLanguage}}</bold>? Hãy tra cứu và lưu lại làm thẻ học!',
    },
    slideReverseTranslate: {
      intro:
        'Muốn nói gì đó bằng <bold>{{sourceLanguage}}</bold> nhưng không biết từ? Hãy tra cứu bằng <bold>{{targetLanguage}}</bold>.',
    },
    slideSelectToTranslate: {
      into_Safari:
        'Thấy một từ mới trong Safari di động? Tra cứu nó bằng <bold>tiện ích mở rộng Vocably</bold>.',
      into_Android: 'Thấy một từ mới trên màn hình thiết bị Android của bạn?',
      androidStep1: 'Chọn từ',
      androidStep2: 'Nhấn',
      androidStep3: 'Nhấn «Translate with Vocably»',
    },
    slideDesktopBrowser: {
      intro: 'Bạn dùng máy tính để bàn? Hãy cài',
      or: 'hoặc',
      browserExtensionSuffix: 'tiện ích mở rộng trình duyệt để duyệt web bằng',
    },
  },
  languages: {
    loading: 'Đang tải ngôn ngữ...',
  },
  auth: {
    authenticating: 'Đang xác thực...',
    sessionExpired: 'Phiên xác thực của bạn đã hết hạn.',
    signInAgain: 'Đăng nhập lại',
    anonymousUserError: {
      title: 'Không thể tạo người dùng ẩn danh',
      message: 'Đã xảy ra lỗi nghiêm trọng khi tạo người dùng ẩn danh.',
    },
  },
  tagMenu: {
    intro:
      'Tag giống như nhóm hoặc thư mục, nhưng tốt hơn. Nhấn «Thêm tag mới» để bắt đầu.',
    addNewTag: 'Thêm tag mới',
    editTag: 'Chỉnh sửa {{title}}',
    swipeLeftToEdit: 'Vuốt sang trái để chỉnh sửa tag.',
    swipeRightToDelete:
      'Vuốt sang phải để xóa tag. Các thẻ của bạn sẽ không bị xóa.',
    removeTagError: 'Đã xảy ra lỗi khi xóa tag. Vui lòng thử lại.',
    updateTagError: 'Đã xảy ra lỗi khi cập nhật tag. Vui lòng thử lại.',
    add: 'Thêm',
    newTagName: 'Tên tag mới',
  },
  cardForm: {
    wordOrPhrase: 'Từ hoặc cụm từ',
    translation: 'Bản dịch',
    partOfSpeech: 'Từ loại',
    transcriptionIpa: 'Phiên âm (IPA)',
    definition: 'Định nghĩa',
    example: 'Ví dụ',
    relatedWords: 'Từ liên quan',
    partsOfSpeech: {
      noun: 'danh từ',
      verb: 'động từ',
      adjective: 'tính từ',
      adverb: 'trạng từ',
      phrase: 'cụm từ',
    },
  },
  discoverySurvey: {
    screenTitle: 'Câu hỏi cuối',
    question: 'Bạn biết đến Vocably bằng cách nào?',
    hint: 'Chỉ một chạm là xong. Điều này giúp Vocably đến với nhiều người dùng như bạn hơn.',
    whatIsIt: 'Cụ thể là gì?',
    typePlaceholder: 'Nhập ở đây',
    sources: {
      playStore: 'Play Store',
      appStore: 'App Store',
      fromAFriend: 'Từ một người bạn',
      other: 'Khác',
    },
  },
  tips: {
    menu: {
      iosTranslator:
        'Dùng Vocably làm trình dịch của iOS và dịch văn bản đã chọn trong mọi ứng dụng.',
      aiCardGenerator: 'Trình tạo thẻ bằng AI',
      tipsHeader: 'Mẹo',
      editCards: 'Chỉnh sửa thẻ',
      groupCards: 'Nhóm thẻ (theo thư mục)',
      importExportCsv: 'Nhập và xuất CSV',
      allCardsList: 'Tất cả thẻ trong một danh sách',
      androidTranslate:
        'Cách dịch bất kỳ văn bản được chọn nào trong bất kỳ ứng dụng nào trên di động.',
      iosTranslate:
        'Dịch bất kỳ từ nào trên bất kỳ trang web nào với tiện ích Vocably cho iOS Safari.',
      desktopExtension:
        'Bạn dùng Chrome hay Safari trên máy tính? Hãy thử tiện ích mở rộng Vocably.',
      grammarChecker: 'Kiểm tra ngữ pháp',
      provideFeedback: 'Gửi phản hồi',
      feedbackBody:
        'Bạn thấy thiếu tính năng quan trọng nào hay chỉ muốn chia sẻ ý kiến về Vocably? Tôi rất muốn nghe từ bạn.',
      supportBody:
        'Bạn muốn giúp Vocably phát triển? Bất kỳ hành động nào trong số này đều sẽ tạo ra sự khác biệt tuyệt vời cho dự án này.',
      rate: 'Đánh giá ứng dụng trên {{storeName}}',
      shareOnFacebook: 'Chia sẻ ứng dụng với bạn bè trên Facebook',
      shareOnTwitter: 'Chia sẻ ứng dụng trên Twitter/X',
    },
    howToEditCards: {
      title: 'Chỉnh sửa thẻ',
      intro: 'Bạn có thể chỉnh sửa thẻ theo ba cách:',
      myCardsItem:
        '<bold>Màn hình Thẻ của tôi</bold>: vuốt thẻ sang trái để hiện menu chỉnh sửa.',
      studySessionItem:
        '<bold>Phiên học</bold>: chạm vào nút «Chỉnh sửa» (<editIcon/>).',
      browserItem:
        '<bold>Trên trình duyệt</bold>: thêm và chỉnh sửa thẻ tại <link>vocably.pro</link>. Bạn cần có tài khoản để làm việc này.',
    },
    howToGroupCards: {
      title: 'Nhóm thẻ',
    },
    howToImportAndExport: {
      title: 'Nhập và xuất CSV',
      importCards: 'Nhập thẻ',
      importNote:
        '<alertIcon/> Tính năng nhập chỉ khả dụng cho người dùng đã đăng ký. Bạn sẽ được chuyển hướng đến trang web.',
      exportCards: 'Xuất các thẻ {{languageName}} của bạn',
    },
    iosTranslator: {
      title: 'Trình dịch iOS',
      intro:
        'Đặt Vocably làm ứng dụng dịch của iOS và tra từ trong trình duyệt, Sách, Mail và nhiều ứng dụng khác.',
      howItWorks: 'Cách hoạt động',
      step1:
        'Chọn một từ hoặc cụm từ trong bất kỳ ứng dụng nào rồi chạm vào <bold>{{translate}}</bold>.',
      step2:
        'Vocably mở ngay trên ứng dụng cùng bản dịch. Lưu từ dưới dạng thẻ mà không cần rời ứng dụng.',
      setUp: 'Thiết lập',
      step3:
        'Trong Cài đặt iOS, mở <bold>{{path}}</bold> và chọn <bold>Vocably</bold>.',
      openSettings: 'Mở Cài đặt',
      copy: 'Sao chép',
      lookUp: 'Tra cứu',
      translate: 'Dịch',
      apps: 'Ứng dụng',
      defaultApps: 'Ứng dụng mặc định',
      translation: 'Dịch thuật',
    },
    howToViewStudyStatistics: {
      title: 'Tất cả thẻ trong một danh sách',
      intro:
        'Nếu bạn muốn xem tất cả thẻ trong một danh sách, từ mới đến cũ, hãy vào tab <myCards>Thẻ của tôi</myCards> và chạm vào nút thống kê (<statisticsIcon/>).',
      backToPlan: 'Để quay lại kế hoạch học, hãy chạm vào nút đó lần nữa.',
      randomSelection:
        'Khi thẻ học được chọn ngẫu nhiên, nút thống kê không hiển thị và các thẻ luôn nằm trong một danh sách. Bạn có thể thay đổi điều này trong <studySettings>Cài đặt học tập</studySettings>.',
    },
  },
  shareIntent: {
    login: {
      openVocablyToSignIn: 'Mở Vocably để đăng nhập.',
      openVocably: 'Mở Vocably',
    },
    receivingText: 'Đang nhận văn bản...',
  },
  paymentSuccess: {
    title: 'Chào mừng bạn đến với Premium',
    thankYou:
      'Cảm ơn bạn đã cho Vocably một cơ hội. Sự ủng hộ của bạn có ý nghĩa rất lớn với tôi.',
    rateButton: 'Đánh giá Vocably trên {{storeName}}',
    feedbackBefore:
      'Nếu bạn thấy thiếu hoặc không thích điều gì, bạn luôn có thể cho tôi biết trên Discord, Telegram hoặc',
    feedbackLink: 'ngay trong ứng dụng',
    feedbackAfter: '. Tôi xem trọng mọi phản hồi.',
    continue: 'Tiếp tục học',
  },
  requestFeedback: {
    question:
      'Tôi tự mình phát triển Vocably, và mỗi đánh giá đều giúp tôi đưa dự án này tiến xa hơn.',
    rateButton: 'Đánh giá Vocably trên {{storeName}}',
    feedbackPrompt:
      'Bạn có ý tưởng hay thấy thiếu điều gì? Tôi đọc mọi tin nhắn.',
    feedbackButton: 'Gửi phản hồi',
    later: 'Để sau',
    neverAgain: 'Không hỏi lại',
  },
  cardDefinition: {
    relatedWords: 'Liên quan:',
    present: 'Thì hiện tại',
    past: 'Thì quá khứ',
    plural: 'Dạng số nhiều',
  },
  streak: {
    consecutiveDays_other: 'ngày liên tiếp.',
    days: {
      '0': 'CN',
      '1': 'T2',
      '2': 'T3',
      '3': 'T4',
      '4': 'T5',
      '5': 'T6',
      '6': 'T7',
    },
  },
  frequencyHint: {
    score: 'Điểm {{score}}/{{max}}',
    description_1:
      'Bạn sẽ hiếm khi gặp từ này. Nhưng biết nó sẽ mang lại nét duyên riêng cho lời nói của bạn và giúp bạn nổi bật.',
    description_2: 'Bạn sẽ thỉnh thoảng gặp từ này. Đáng để học từ này.',
    description_3:
      'Từ này nằm trong số những từ bạn đọc và nghe thường xuyên. Học nó sẽ mang lại lợi ích ngay lập tức.',
    premiumBadge: 'Premium',
    premium:
      'Tần suất từ là tính năng Premium. Người dùng miễn phí có thể dùng thử, còn với Premium bạn sẽ thấy nó ở mọi từ bạn tra.',
    unavailable: 'Điểm tần suất bị giới hạn',
    unavailablePremium:
      'Tần suất từ là tính năng Premium và không phải lúc nào cũng có sẵn cho người dùng miễn phí. Nâng cấp lên Premium để xem tần suất của mọi từ bạn tra, bất cứ lúc nào và không giới hạn.',
    accessibilityHint: 'Hiển thị ý nghĩa của tần suất',
  },
  cardVote: {
    title: 'Hãy đánh giá thẻ này để giúp Vocably tốt hơn',
    description:
      'Thẻ này có chất lượng tốt không? Hãy đánh giá bằng nút thích hoặc không thích. Mỗi lượt bình chọn giúp thẻ của Vocably tốt hơn.',
    voteUp: 'Thẻ tốt',
    voteDown: 'Thẻ chưa tốt',
    accessibilityLabel: 'Đánh giá thẻ',
  },
  translateExtension: {
    nothingSelected: 'Chọn một từ hoặc cụm từ để tra cứu.',
    replaceWithTranslation: 'Thay bằng bản dịch',
  },
  language: languageTranslations.vi,
};

export default translations;
