import { GoogleLanguage } from '@vocably/model';

export type AiExample = {
  // What the learner writes, with typical mistakes.
  user: string;
  // Grammar corrections (HTML: <strong> marks the fix, <em> the rule word).
  corrections: string[];
  // The actual reply.
  answer: string;
};

const en: AiExample = {
  user: 'Yesterday I have gone to the cinema. Which film I should watch today?',
  corrections: [
    '“Yesterday I <strong>went</strong> to the cinema.” – with a finished time like <em>yesterday</em>, use the past simple, not the present perfect.',
    '“Which film <strong>should I</strong> watch today?” – in questions, the auxiliary comes before the subject.',
  ],
  answer:
    'If you’re in the mood for something light, try “Paddington 2” – a warm, funny film the whole cinema laughs at.',
};

const pt: AiExample = {
  user: 'Ontem eu fui no cinema. Qual filme eu deveria de ver hoje?',
  corrections: [
    '“Ontem eu fui <strong>ao</strong> cinema.” – na norma culta, o verbo <em>ir</em> pede a preposição <em>a</em>.',
    '“Qual filme eu <strong>deveria ver</strong> hoje?” – <em>dever</em> no sentido de obrigação ou conselho não leva <em>de</em>.',
  ],
  answer:
    'Se quiser algo leve, recomendo “O Auto da Compadecida” – uma comédia brasileira divertidíssima e cheia de coração.',
};

export const aiExamples: Partial<Record<GoogleLanguage, AiExample>> = {
  en,
  'en-GB': {
    ...en,
    answer:
      'If you fancy something light, try “Paddington 2” – a warm, funny film the whole cinema laughs at.',
  },
  de: {
    user: 'Ich habe gestern ins Kino gegangen. Welcher Film soll ich heute sehen?',
    corrections: [
      '„Ich <strong>bin</strong> gestern ins Kino gegangen.“ – <em>gehen</em> bildet das Perfekt mit <em>sein</em>, nicht mit <em>haben</em>.',
      '„<strong>Welchen</strong> Film soll ich heute sehen?“ – <em>Film</em> ist hier das Akkusativobjekt, deshalb <em>welchen</em>.',
    ],
    answer:
      'Wenn Sie Lust auf etwas Leichtes haben, empfehle ich „Good Bye, Lenin!“ – eine warmherzige Komödie über die Wendezeit in Berlin.',
  },
  es: {
    user: 'Ayer fui al cine y era muy divertido. ¿Qué película debo de ver hoy?',
    corrections: [
      '“Ayer fui al cine y <strong>fue</strong> muy divertido.” – para una experiencia cerrada en el pasado se usa el <em>pretérito indefinido</em>, no el imperfecto.',
      '“¿Qué película <strong>debo ver</strong> hoy?” – <em>deber</em> (obligación o consejo) va sin <em>de</em>; <em>deber de</em> expresa suposición.',
    ],
    answer:
      'Si te apetece algo ligero, te recomiendo “Campeones” – una comedia española llena de humor y corazón.',
  },
  fr: {
    user: 'Hier, j’ai allé au cinéma. Quel film je dois regarder aujourd’hui ?',
    corrections: [
      '« Hier, je <strong>suis allé</strong> au cinéma. » – <em>aller</em> se conjugue avec l’auxiliaire <em>être</em> au passé composé.',
      '« Quel film <strong>dois-je</strong> regarder aujourd’hui ? » – à l’écrit soutenu, on inverse le sujet après <em>quel</em>.',
    ],
    answer:
      'Si vous avez envie de quelque chose de léger, je vous conseille « Le Fabuleux Destin d’Amélie Poulain » – une comédie poétique et pleine de charme.',
  },
  it: {
    user: 'Ieri ho andato al cinema. Quale film dovrei di vedere oggi?',
    corrections: [
      '“Ieri <strong>sono andato</strong> al cinema.” – <em>andare</em> forma il passato prossimo con l’ausiliare <em>essere</em>.',
      '“Quale film <strong>dovrei vedere</strong> oggi?” – dopo i verbi modali come <em>dovere</em> l’infinito va senza <em>di</em>.',
    ],
    answer:
      'Se hai voglia di qualcosa di leggero, ti consiglio “Perfetti sconosciuti” – una commedia brillante e piena di sorprese.',
  },
  pt,
  'pt-PT': {
    user: 'Ontem eu fui no cinema. Que filme eu devia de ver hoje?',
    corrections: [
      '«Ontem fui <strong>ao</strong> cinema.» – o verbo <em>ir</em> pede a preposição <em>a</em>; o pronome <em>eu</em> pode ser omitido.',
      '«Que filme <strong>devia ver</strong> hoje?» – <em>dever</em> no sentido de conselho não leva <em>de</em>.',
    ],
    answer:
      'Se lhe apetecer algo leve, recomendo «A Canção de Lisboa» – um clássico da comédia portuguesa que continua a fazer rir.',
  },
  nl: {
    user: 'Gisteren ik heb naar de bioscoop gegaan. Welke film moet ik vandaag kijken?',
    corrections: [
      '“Gisteren <strong>ben ik</strong> naar de bioscoop gegaan.” – het werkwoord staat op de tweede plaats (<em>inversie</em>), en <em>gaan</em> krijgt <em>zijn</em> als hulpwerkwoord.',
      '“Welke film <strong>moet ik</strong> vandaag kijken?” – deze zin is correct.',
    ],
    answer:
      'Als je zin hebt in iets luchtigs, raad ik “Alles is liefde” aan – een warme Nederlandse romcom.',
  },
  sv: {
    user: 'Igår jag gick på bio. Vilken film ska jag se idag?',
    corrections: [
      '”Igår <strong>gick jag</strong> på bio.” – verbet står alltid på andra plats i påståendesatser (<em>V2-regeln</em>).',
      '”Vilken film ska jag se idag?” – den här meningen är korrekt.',
    ],
    answer:
      'Om du vill ha något lättsamt rekommenderar jag ”En man som heter Ove” – en varm och rolig film.',
  },
  no: {
    user: 'I går jeg gikk på kino. Hvilken film skal jeg se i dag?',
    corrections: [
      '«I går <strong>gikk jeg</strong> på kino.» – verbet står alltid på andre plass i helsetninger (<em>V2-regelen</em>).',
      '«Hvilken film skal jeg se i dag?» – denne setningen er riktig.',
    ],
    answer:
      'Hvis du har lyst på noe lett, anbefaler jeg «Kitchen Stories» – en stillferdig og morsom film.',
  },
  da: {
    user: 'I går jeg gik i biografen. Hvilken film skal jeg se i dag?',
    corrections: [
      '“I går <strong>gik jeg</strong> i biografen.” – verbet står altid på andenpladsen i hovedsætninger (<em>V2-reglen</em>).',
      '“Hvilken film skal jeg se i dag?” – denne sætning er korrekt.',
    ],
    answer:
      'Hvis du har lyst til noget let, kan jeg anbefale “Blinkende lygter” – en sort komedie med masser af hjerte.',
  },
  fi: {
    user: 'Eilen minä menin elokuvateatteriin. Mikä elokuva minun pitäisi katsoa tänään?',
    corrections: [
      '”Eilen <strong>menin</strong> elokuvateatteriin.” – persoonapronomini <em>minä</em> on tarpeeton, koska verbin pääte kertoo persoonan.',
      '”<strong>Mikä elokuva</strong> minun pitäisi katsoa tänään?” – objekti on tässä <em>nominatiivissa</em>, koska lauseessa on nesessiivirakenne. Lause on siis oikein.',
    ],
    answer:
      'Jos haluat jotain kevyttä, suosittelen ”Mieletöntä elämää” – lämmin ja hauska elokuva.',
  },
  pl: {
    user: 'Wczoraj byłem w kino. Który film powinienem oglądać dzisiaj?',
    corrections: [
      '„Wczoraj byłem w <strong>kinie</strong>.” – po <em>w</em> w znaczeniu miejsca używamy <em>miejscownika</em>.',
      '„Który film powinienem <strong>obejrzeć</strong> dzisiaj?” – chodzi o jednorazową, zakończoną czynność, więc lepiej pasuje aspekt <em>dokonany</em>.',
    ],
    answer:
      'Jeśli masz ochotę na coś lekkiego, polecam „Rejs” – kultową polską komedię.',
  },
  cs: {
    user: 'Včera jsem šel do kino. Jaký film mám se dívat dnes?',
    corrections: [
      '„Včera jsem šel do <strong>kina</strong>.“ – předložka <em>do</em> se pojí s <em>2. pádem</em>.',
      '„Na jaký film <strong>se mám</strong> dívat dnes?“ – zvratné <em>se</em> stojí na druhém místě ve větě a <em>dívat se</em> vyžaduje předložku <em>na</em>.',
    ],
    answer:
      'Pokud máte chuť na něco odlehčeného, doporučuji „Pelíšky“ – laskavou českou komedii.',
  },
  ru: {
    user: 'Вчера я ходил в кинотеатре. Какой фильм мне посмотреть сегодня?',
    corrections: [
      '«Вчера я ходил <strong>в кинотеатр</strong>.» – после глаголов движения направление выражается <em>винительным падежом</em>.',
      '«Какой фильм мне посмотреть сегодня?» – это предложение составлено верно.',
    ],
    answer:
      'Если хочется чего-то лёгкого, советую «Иронию судьбы, или С лёгким паром!» – тёплую комедию, которую любят несколько поколений.',
  },
  uk: {
    user: 'Вчора я ходив в кінотеатрі. Який фільм мені подивитися сьогодні?',
    corrections: [
      '«Учора я ходив <strong>до кінотеатру</strong>.» – напрямок руху передає прийменник <em>до</em> з <em>родовим відмінком</em>; після голосної краще <em>учора</em>.',
      '«Який фільм мені подивитися сьогодні?» – це речення правильне.',
    ],
    answer:
      'Якщо хочеться чогось легкого, раджу «Тіні забутих предків» – класику українського кіно з неймовірною атмосферою.',
  },
  tr: {
    user: 'Dün sinemaya gittim ve film çok güzel oldu. Bugün hangi filmi izlemeliyim?',
    corrections: [
      '“Dün sinemaya gittim ve film çok güzel<strong>di</strong>.” – bir durumu anlatırken <em>olmak</em> yerine ek fiil <em>-di</em> kullanılır.',
      '“Bugün hangi filmi izlemeliyim?” – bu cümle doğru.',
    ],
    answer:
      'Hafif bir şey istiyorsanız “Hababam Sınıfı”nı öneririm – nesillerdir sevilen klasik bir Türk komedisi.',
  },
  el: {
    user: 'Χθες πηγαίνω στο σινεμά. Ποια ταινία πρέπει να βλέπω σήμερα;',
    corrections: [
      '«Χθες <strong>πήγα</strong> στο σινεμά.» – για ολοκληρωμένη πράξη στο παρελθόν χρησιμοποιούμε <em>αόριστο</em>.',
      '«Ποια ταινία πρέπει να <strong>δω</strong> σήμερα;» – για μία συγκεκριμένη πράξη ταιριάζει η <em>στιγμιαία υποτακτική</em>.',
    ],
    answer:
      'Αν θέλεις κάτι ελαφρύ, σου προτείνω «Ο Ηλίας του 16ου» – μια κλασική ελληνική κωμωδία.',
  },
  ar: {
    user: 'أمس أنا يذهب إلى السينما. أي فيلم يجب أن أشاهده اليوم؟',
    corrections: [
      '«أمس <strong>ذهبتُ</strong> إلى السينما.» – للحدث المنتهي في الماضي نستخدم <em>الفعل الماضي</em>، ويتصرّف الفعل مع ضمير المتكلّم.',
      '«أي فيلم يجب أن أشاهده اليوم؟» – هذه الجملة صحيحة.',
    ],
    answer:
      'إذا كنت تبحث عن شيء خفيف، أنصحك بفيلم «الإرهاب والكباب» – كوميديا مصرية ذكية وممتعة.',
  },
  he: {
    user: 'אתמול אני הולך לקולנוע. איזה סרט אני צריך לראות היום?',
    corrections: [
      '„אתמול <strong>הלכתי</strong> לקולנוע.” – לפעולה שהסתיימה בעבר משתמשים ב<em>זמן עבר</em>.',
      '„איזה סרט אני צריך לראות היום?” – המשפט הזה נכון.',
    ],
    answer:
      'אם בא לך משהו קליל, אני ממליץ על „גבעת חלפון אינה עונה” – קומדיה ישראלית קלאסית.',
  },
  ja: {
    user: '昨日、映画館を行きました。今日はどの映画が見たらいいですか？',
    corrections: [
      '「昨日、映画館<strong>に</strong>行きました。」 – 移動の目的地には助詞<em>「に」</em>または<em>「へ」</em>を使います。',
      '「今日はどの映画<strong>を</strong>見たらいいですか？」 – <em>「見る」</em>の目的語には<em>「を」</em>を使います。',
    ],
    answer:
      '気軽に楽しみたいなら『となりのトトロ』がおすすめです。心温まる、誰でも楽しめる作品です。',
  },
  ko: {
    user: '어제 영화관에서 갔어요. 오늘 무슨 영화를 봐야 돼요?',
    corrections: [
      '“어제 영화관<strong>에</strong> 갔어요.” – 이동의 목적지에는 조사 <em>‘에’</em>를 씁니다. <em>‘에서’</em>는 행동이 일어나는 장소에 씁니다.',
      '“오늘 무슨 영화를 <strong>보면 좋을까요</strong>?” – 추천을 부탁할 때는 의무를 뜻하는 <em>‘-아야 되다’</em>보다 이 표현이 더 자연스럽습니다.',
    ],
    answer:
      '가볍게 보고 싶으시다면 「써니」를 추천해요. 웃음과 감동이 가득한 영화예요.',
  },
  zh: {
    user: '昨天我去了电影院看了电影。今天我应该看哪个电影吗？',
    corrections: [
      '“昨天我去电影院<strong>看了</strong>一部电影。” – 连动句中，<em>“了”</em>一般只放在最后一个动词后面。',
      '“今天我应该看<strong>哪部</strong>电影？” – 句中已有疑问词<em>“哪”</em>，句末不再用<em>“吗”</em>；电影的量词是<em>“部”</em>。',
    ],
    answer: '如果想看轻松一点的，推荐《你好，李焕英》——一部温暖又好笑的喜剧。',
  },
  'zh-TW': {
    user: '昨天我去了電影院看了電影。今天我應該看哪個電影嗎？',
    corrections: [
      '「昨天我去電影院<strong>看了</strong>一部電影。」– 連動句中，<em>「了」</em>一般只放在最後一個動詞後面。',
      '「今天我應該看<strong>哪部</strong>電影？」– 句中已有疑問詞<em>「哪」</em>，句尾不再用<em>「嗎」</em>；電影的量詞是<em>「部」</em>。',
    ],
    answer:
      '如果想看輕鬆一點的，推薦《那些年，我們一起追的女孩》——一部青春又好笑的電影。',
  },
  hi: {
    user: 'कल मैं सिनेमा गया था और फ़िल्म बहुत अच्छा था। आज मुझे कौन सी फ़िल्म देखना चाहिए?',
    corrections: [
      '“कल मैं सिनेमा गया था और फ़िल्म बहुत <strong>अच्छी थी</strong>।” – <em>फ़िल्म</em> स्त्रीलिंग है, इसलिए विशेषण और क्रिया भी स्त्रीलिंग होंगे।',
      '“आज मुझे कौन सी फ़िल्म <strong>देखनी चाहिए</strong>?” – <em>चाहिए</em> वाले वाक्यों में क्रिया कर्म (<em>फ़िल्म</em>) के लिंग से मेल खाती है।',
    ],
    answer:
      'अगर आप कुछ हल्का-फुल्का देखना चाहते हैं, तो “3 इडियट्स” देखिए – हँसी और दिल को छू लेने वाली कहानी।',
  },
  vi: {
    user: 'Hôm qua tôi đã đi đến rạp chiếu phim rồi. Hôm nay tôi nên xem phim nào là tốt?',
    corrections: [
      '“Hôm qua tôi <strong>đi xem phim</strong>.” – khi đã có <em>hôm qua</em>, không cần thêm <em>đã</em> và <em>rồi</em>; <em>đi xem phim</em> tự nhiên hơn.',
      '“Hôm nay tôi nên xem phim <strong>gì</strong>?” – câu hỏi xin gợi ý ngắn gọn hơn khi bỏ <em>là tốt</em>.',
    ],
    answer:
      'Nếu bạn muốn xem gì đó nhẹ nhàng, hãy thử “Tôi thấy hoa vàng trên cỏ xanh” – một bộ phim trong trẻo và ấm áp.',
  },
  id: {
    user: 'Kemarin saya sudah pergi ke bioskop. Film apa yang saya harus menonton hari ini?',
    corrections: [
      '“Kemarin saya pergi ke bioskop.” – dengan <em>kemarin</em>, kata <em>sudah</em> tidak perlu.',
      '“Film apa yang <strong>harus saya tonton</strong> hari ini?” – dalam kalimat dengan objek di depan, gunakan bentuk pasif <em>saya tonton</em> tanpa awalan <em>me-</em>.',
    ],
    answer:
      'Kalau ingin sesuatu yang ringan, saya sarankan “Cek Toko Sebelah” – komedi keluarga yang lucu dan hangat.',
  },
};
