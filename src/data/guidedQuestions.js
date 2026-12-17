export const GUIDED_QUESTIONS = [
  // PAGE 1: OVERVIEW (Nasıl Hac?)
  {
    id: 'gq_ov_1',
    page: 'overview',
    relevance: 'direct',
    relevanceLabel: {
      tr: 'Bu Sayfayla Doğrudan İlgili',
      ar: 'مرتبط مباشرة بهذه الصفحة',
      en: 'Directly Related to This Page',
    },
    question: {
      tr: '60 yaş üstüysem veya kefilsiz katılmak istiyorsam nasıl başvururum?',
      ar: 'إذا كان عمري فوق 60 سنة أو أرغب بالدخول بدون كفيل، كيف أتقدم؟',
      en: 'If I am over 60 or want to join without a sponsor, how do I apply?',
    },
    answer: {
      tr: 'İki onaylı seçenek vardır: (A) Yatırım Yolu — kefilsiz girmek isteyenler veya yaşı 60 üstü olanlar için geçerlidir; 16.500$’dan başlar, bağımsız fiyat ve esnek plan sunar. (B) Aile Yolu (60 yaş üstü için) — oğul veya kız üzerinden istikdam ile yapılır; «Qiwa»da aile getirmeye uygun idari/denetleyici unvan ve apostil onaylı mezuniyet/yeterlilik belgesi gerekir.',
      ar: 'يتوفر مساران معتمدان: (أ) المسار الاستثماري — متاح لمن يرغب في الدخول بدون كفيل أو لمن تجاوز عمره 60 سنة، ويبدأ من 16,500$ بسعر مستقل وخطة مرنة ومفصلة. (ب) المسار العائلي (فوق 59 / 60 سنة) — عبر استقدام ابن أو ابنة بمسمى إداري/إشرافي مطابق في «قوى» ومؤهل للاستقدام مع شهادة مؤهل مصدّقة أبوستيل.',
      en: 'Two approved options exist: (A) Investment Track — valid for those wishing to enter without a sponsor or aged over 60, starting from $16,500 with independent pricing and a flexible detailed plan. (B) Family Track (for seniors above 59/60) — sponsorship via son/daughter requiring a matching admin/supervisory job title in Qiwa eligible for sponsorship and an apostille-certified qualification certificate.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Maliyet & Avantajlara Git',
      ar: 'انتقل إلى التكلفة والمزايا',
      en: 'Go to Price & Benefits',
    },
    nextIds: ['gq_ov_2', 'gq_ov_3'],
  },
  {
    id: 'gq_ov_2',
    page: 'overview',
    relevance: 'related',
    relevanceLabel: {
      tr: 'Bağlantılı Soru',
      ar: 'سؤال مرتبط',
      en: 'Related Question',
    },
    question: {
      tr: 'Hac günlerinde (Terviye, Arafat, Müzdelife) süreç nasıl işler? Mina dahil mi?',
      ar: 'كيف تسير أيام الحج (التروية وعرفة ومزدلفة)؟ وهل منى مشمولة؟',
      en: 'How do the Hajj days (Tarwiyah, Arafat, Muzdalifah) work? Is Mina included?',
    },
    answer: {
      tr: '8–10 Zilhicce (yaklaşık 14–16 Mayıs 2027) arasında Terviye günü ve Müzdelife programa dahildir; Mina dahil değildir. Geceleme Sıdki Caddesi’ndeki eşyalı dairelerde yapılır. Arafat’ta ayrı erkek/kadın salonlu, yemekli ve ayrı temiz tuvaletli klimalı kamp bulunur; Arafat’ta erkeklere ihram temin edilir ve Harem sınırları içinde belgeli kurban kesimi yapılır.',
      ar: 'خلال 8–10 ذي الحجة (تقريبًا 14–16 مايو 2027)، يشمل البرنامج يوم التروية ومزدلفة ولا يشمل منى، ويكون المبيت في الشقق المفروشة بشارع صدقي. في عرفة يوجد مخيم مكيّف بصالونات منفصلة للرجال والنساء ووجبات ودورات مياه نظيفة ومفصولة، مع توفير الإحرام للرجال بعرفات وتوثيق الذبح داخل الحرم.',
      en: 'During 8–10 Dhul Hijjah (approx. May 14–16, 2027), the program includes the Day of Tarwiyah and Muzdalifah, while Mina is not included; overnight stays are in furnished Sidqi Street apartments. At Arafat, an air-conditioned camp provides separate men’s/women’s lounges, meals, and clean separated restrooms, with Ihram provided at Arafat for men and documented sacrifice inside the Haram.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Meşair & Konaklamayı Gör',
      ar: 'عرض تفاصيل المشاعر والسكن',
      en: 'View Stay & Masha’ir',
    },
    nextIds: ['gq_stay_1', 'gq_ov_3'],
  },
  {
    id: 'gq_ov_3',
    page: 'overview',
    relevance: 'program',
    relevanceLabel: {
      tr: 'Program Geneli',
      ar: 'حول البرنامج عامة',
      en: 'Program Overview',
    },
    question: {
      tr: '9.450$ ücret tam olarak neleri ve hangi tarih aralığını kapsar?',
      ar: 'ما الذي يشمله مبلغ 9,450$ تحديدًا وما هي الفترة المغطاة؟',
      en: 'What exactly does the $9,450 fee cover and for which period?',
    },
    answer: {
      tr: 'Sabit 9.450$ tutarı 15 Zilkade – 15 Zilhicce arasındaki tam 1 aylık dönemi ve 1. yılın tüm devlet/sistem harçlarını istisnasız kapsar: daimi çalışma vizesi, Mekke Mukim Kimliği, Sabiha Gökçen (SAW) uçuşları (önce Medine’ye iniş), Medine ve Mekke konaklaması, günde 2 öğün yemek, Türkiye’de sağlık kontrolü, sigorta, ücretsiz aşı/acil poliklinik ve Meşair hizmetleri dahildir.',
      ar: 'مبلغ 9,450$ الثابت يغطي شهرًا كاملًا (15 ذو القعدة – 15 ذو الحجة) وكافة الرسوم الحكومية ورسوم النظام للسنة الأولى بدون استثناء: تأشيرة عمل دائمة، هوية مقيم من مكة، تذاكر الطيران من مطار صبيحة (الهبوط بالمدينة أولًا)، سكن المدينة ومكة، وجبتين يوميًا، الفحص الطبي بتركيا، التأمين، اللقاحات والمستوصفات المجانية، وخدمات المشاعر.',
      en: 'The fixed $9,450 covers a full 1-month period (15 Dhul Qi’dah – 15 Dhul Hijjah) and all Year 1 government and system fees without exception: permanent work visa, Makkah Resident ID, Sabiha Gökçen (SAW) flights (landing in Madinah first), Madinah & Makkah stays, 2 daily meals, medical check in Turkey, insurance, free vaccines/emergency clinics, and Masha’ir services.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Detaylı Maliyet Kalemlerini Aç',
      ar: 'افتح هيكل التكلفة التفصيلي',
      en: 'Open Detailed Cost Breakdown',
    },
    nextIds: ['gq_cost_1', 'gq_time_1'],
  },

  // PAGE 2: TIMELINE (Takvim)
  {
    id: 'gq_time_1',
    page: 'timeline',
    relevance: 'direct',
    relevanceLabel: {
      tr: 'Bu Sayfayla Doğrudan İlgili',
      ar: 'مرتبط مباشرة بهذه الصفحة',
      en: 'Directly Related to This Page',
    },
    question: {
      tr: 'Kayıt, sağlık kontrolü ve dönüş tarihleri ne zamandır?',
      ar: 'ما هي مواعيد التسجيل والفحص الطبي والعودة المعتمدة؟',
      en: 'When are registration, medical check, and return dates?',
    },
    answer: {
      tr: 'Kayıt, Türkiye’de sağlık kontrolü, İstanbul konsolosluk işlemleri, «Qiwa» ve «Absher» unvan eşleştirme ve apostil tasdiki Ramazan ve Şevval öncesinde tamamlanır. Uçuşlar 15 Zilkade’den itibaren başlar; Hac günleri 8–10 Zilhicce (yaklaşık 14–16 Mayıs 2027) arasındadır. Dahil dönüş biletleri Teşrik ve taşlama sonrası 13–15 Zilhicce (acele edenler için 12 Zilhicce öğleden sonra) içindir.',
      ar: 'يتم التسجيل وإتمام الفحص الطبي في تركيا والمعاملات القنصلية بإسطنبول ومطابقة «قوى» و«أبشر» وتصديق الأبوستيل قبل رمضان وشوال. ينطلق السفر من 15 ذو القعدة، وتكون مناسك الحج 8–10 ذي الحجة (تقريبًا 14–16 مايو 2027)، والعودة المشمولة بين 13–15 ذي الحجة (أو بعد ظهر 12 للمتعجلين بعد إتمام أيام التشريق والرمي).',
      en: 'Registration, Turkey medical exam, Istanbul consulate steps, Qiwa/Absher matching, and apostille certification finish before Ramadan & Shawwal. Travel launches from 15 Dhul Qi’dah, Hajj days are 8–10 Dhul Hijjah (approx. May 14–16, 2027), and included return flights are 13–15 Dhul Hijjah (or afternoon of 12th for Muta’ajjilin after Tashreeq & Stoning).',
    },
    targetTab: 'timeline',
    targetLabel: {
      tr: '7 Aşamayı İncele',
      ar: 'استعرض المراحل السبع',
      en: 'Review 7 Phases',
    },
    nextIds: ['gq_time_2', 'gq_time_3'],
  },
  {
    id: 'gq_time_2',
    page: 'timeline',
    relevance: 'related',
    relevanceLabel: {
      tr: 'Bağlantılı Soru',
      ar: 'سؤال مرتبط',
      en: 'Related Question',
    },
    question: {
      tr: '15 Zilkade’de Medine’ye indikten sonra Mekke’ye geçiş nasıl olur?',
      ar: 'بعد الهبوط بالمدينة المنورة يوم 15 ذو القعدة، كيف يتم الانتقال لمكة؟',
      en: 'After landing in Madinah on 15 Dhul Qi’dah, how does the transfer to Makkah work?',
    },
    answer: {
      tr: 'Sabiha Gökçen Havalimanı’ndan (SAW) kalkışla ilk olarak Medine-i Münevvere’ye inilir; otel konforunda döşenmiş binalarda konaklanıp Mescid-i Nebevî ziyaret edilir. Ardından grup sayılarına göre otobüsler veya özel araçlarla Mekke-i Mükerreme’deki Sıdki Caddesi dairelerine geçilir.',
      ar: 'يكون الإقلاع من مطار صبيحة (SAW) والهبوط في المدينة المنورة أولًا، مع السكن في عمائر مؤثثة تأثيثًا فندقيًا وزيارة المسجد النبوي الشريف، ثم الانتقال إلى مكة المكرمة عبر باصات أو سيارات خاصة حسب الأعداد للسكن في شقق شارع صدقي.',
      en: 'Departing Sabiha Gökçen Airport (SAW), you land in Madinah first, stay in hotel-furnished buildings, and visit Al-Masjid an-Nabawi. Then transfer to Makkah’s Sidqi Street apartments is via buses or private cars depending on group size.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Ulaşım & Konaklamayı Aç',
      ar: 'افتح تفاصيل السكن والنقل',
      en: 'Open Stay & Transport',
    },
    nextIds: ['gq_stay_1', 'gq_time_3'],
  },
  {
    id: 'gq_time_3',
    page: 'timeline',
    relevance: 'program',
    relevanceLabel: {
      tr: 'Program Geneli',
      ar: 'حول البرنامج عامة',
      en: 'Program Overview',
    },
    question: {
      tr: '1. yıl içinde seyahat etme ve 2. yılda ikamet/kefalet durumu nasıl olur?',
      ar: 'ما وضعي خلال السنة الأولى وبعدها في السنة الثانية؟',
      en: 'What is my status during Year 1 and in Year 2?',
    },
    answer: {
      tr: '15 Zilhicce sonrasında daha uzun kalmak isteyenler kendi masrafıyla kalabilir veya ikametine devam edebilir. 1. yıl içinde Türkiye-Suudi Arabistan arası seyahat için anlaşmaya bağlı isteğe bağlı «çoklu çıkış-dönüş vizesi» seçeneği vardır. İlk günden itibaren pasaport, Absher ve Qiwa kontrolü tamamen müşteridedir; 1. yıl tamamlanınca kefalet naklinde tam özgürlük ve resmi İç Hac başvurusu hakkı doğar.',
      ar: 'لمن يرغب بالبقاء بعد 15 ذي الحجة، يمكنه البقاء على نفقته الخاصة أو الاستمرار بإقامته. وخلال السنة الأولى يتوفر خيار «تأشيرة خروج وعودة متعددة» اختياري حسب الاتفاق. ومنذ اليوم الأول يتحكم العميل بالكامل بالجواز وأبشر وقوى، وبعد السنة الأولى له حرية كاملة بنقل الكفالة وأهلية التقديم على حج الداخل الرسمي.',
      en: 'Those wishing to stay longer after 15 Dhul Hijjah may stay at their own expense or continue their residency. During Year 1, an optional multiple exit & re-entry visa is available upon agreement. From day one, passport, Absher, and Qiwa remain under full client control; after Year 1, the client has full freedom to transfer sponsorship and apply for official Domestic Hajj.',
    },
    targetTab: 'overview',
    targetLabel: {
      tr: 'Yol Seçimine Dön',
      ar: 'العودة لاختيار المسار',
      en: 'Back to Path Finder',
    },
    nextIds: ['gq_cost_3', 'gq_ov_1'],
  },

  // PAGE 3: STAY & MASHA'IR (Meşair)
  {
    id: 'gq_stay_1',
    page: 'stay',
    relevance: 'direct',
    relevanceLabel: {
      tr: 'Bu Sayfayla Doğrudan İlgili',
      ar: 'مرتبط مباشرة بهذه الصفحة',
      en: 'Directly Related to This Page',
    },
    question: {
      tr: 'Mekke’de Sıdki Caddesi daireleri ve Arafat kampı nasıl düzenlenmiştir?',
      ar: 'كيف تم تجهيز شقق شارع صدقي بمكة ومخيم عرفات؟',
      en: 'How are the Sidqi Street apartments in Makkah and the Arafat camp arranged?',
    },
    answer: {
      tr: 'Sıdki Caddesi / Aziziye’deki temiz eşyalı daireler aslen 4 kişiliktir; ancak 2 veya 3 kişilik aileler hiçbir fiyat farkı olmadan (9.450$ sabit fiyatla) aynı dairede kalabilir. Hac mevsiminde Sıdki Caddesi yakınından otobüsler sağlanır. Arafat kampı tamamen klimalı olup ayrı erkek salonu, ayrı kadın salonu, Arafat yemekleri ve kadın-erkek ayrı temiz tuvaletler içerir.',
      ar: 'شقق شارع صدقي / العزيزية المفروشة والنظيفة هي رباعية الأصل، مع مرونة كاملة للعائلات الثنائية والثلاثية بالسكن في نفس الشقة بسعر واحد ثابت (9,450$)، وتتوفر باصات قريبة في موسم الحج. أما مخيم عرفات فمكيّف بالكامل ويضم صالونًا منفصلًا للرجال وآخر للنساء ووجبات في عرفة ودورات مياه نظيفة ومفصولة.',
      en: 'Clean furnished apartments on Sidqi Street / Al-Aziziyah are quad-base, with full flexibility for 2- or 3-person families in the same apartment at the same fixed $9,450 price, plus nearby buses during Hajj season. The Arafat camp is fully air-conditioned with separate men’s and women’s lounges, meals at Arafat, and clean separated restrooms.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Meşair Detaylarında Kal',
      ar: 'متابعة تفاصيل المشاعر',
      en: 'Stay on Masha’ir Details',
    },
    nextIds: ['gq_stay_2', 'gq_stay_3'],
  },
  {
    id: 'gq_stay_2',
    page: 'stay',
    relevance: 'related',
    relevanceLabel: {
      tr: 'Bağlantılı Soru',
      ar: 'سؤال مرتبط',
      en: 'Related Question',
    },
    question: {
      tr: 'Sağlık kontrolü, aşılar, günlük yemek ve ihram nasıl sağlanır?',
      ar: 'كيف يتم ترتيب الفحص الطبي واللقاحات والوجبات اليومية والإحرام؟',
      en: 'How are medical checks, vaccines, daily meals, and Ihram handled?',
    },
    answer: {
      tr: 'Sağlık kontrolü seyahat öncesi Türkiye’de tamamlanır; kişisel ilaçları her katılımcı yanında getirir. Suudi Arabistan içinde aşılar ücretsiz yapılır ve acil durumlar için Meşair’de ücretsiz poliklinikler hizmet verir. Program süresince günde 2 öğün yemek fiyata dahildir ve Arafat’a girişte erkekler için ihram şirket saha ekibince temin edilir.',
      ar: 'يتم الفحص الطبي في تركيا قبل السفر ويحضر كل مشارك أدويته الخاصة؛ وتتوفر اللقاحات مجانًا بالسعودية مع مستوصفات مجانية بالمشاعر للحالات المستعجلة. وتشمل الباقة وجبتين يوميًا طوال البرنامج، ويتكفل فريق الشركة الميداني بإحضار الإحرام للرجال عند دخول عرفات.',
      en: 'The medical exam is completed in Turkey before travel, and participants bring their personal medications; vaccines are free in Saudi Arabia and free emergency clinics operate in Masha’ir. Two meals daily are included throughout the program, and the company field team supplies Ihram for men upon entering Arafat.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Sağlık & Yemek Kapsamını Gör',
      ar: 'عرض بنود الصحة والإعاشة',
      en: 'See Health & Meals Coverage',
    },
    nextIds: ['gq_cost_2', 'gq_stay_3'],
  },
  {
    id: 'gq_stay_3',
    page: 'stay',
    relevance: 'program',
    relevanceLabel: {
      tr: 'Program Geneli',
      ar: 'حول البرنامج عامة',
      en: 'Program Overview',
    },
    question: {
      tr: 'Kadınlar tek başına katılabilir mi? Sahadaki resmi kimlik ve sorumluluk nasıldır?',
      ar: 'هل تُقبل النساء منفردات؟ وما هي البطاقة الرسمية ومسؤولية الشركة؟',
      en: 'Are single women accepted? What are the field ID and company responsibility?',
    },
    answer: {
      tr: 'Evet, temel program kapsamında (59 yaşına kadar) kadınların tek başına kaydı kabul edilmektedir. Sahada tüm katılımcılar Nusuk Çalışma Kartı ve çalışma izni taşır, resmi yelek/ceket giyer ve Mekke çıkışlı resmi mukim kimliğine sahip olur. Müşteri talimat ve şartlara uyduğu sürece şirket tüm organizasyonel ve yasal sorumluluğu üstlenir.',
      ar: 'نعم، تُقبل النساء منفردات ضمن المسار الأساسي (حتى عمر 59 سنة). ميدانيًا يحمل المشارك بطاقة نسك عمل وتصريح عمل مع ارتداء سديري أو جاكيت رسمي، ويصدر له هوية مقيم من مكة المكرمة. وتتحمل الشركة المسؤولية التنظيمية والقانونية الكاملة طالما التزم العميل بتعليمات الشركة وشروطها.',
      en: 'Yes, single women are accepted within the Main Track (up to age 59). In the field, participants carry a Nusk Work Card & Work Permit, wear an official vest/jacket, and hold a Makkah-issued Resident ID. The company bears full organizational and legal responsibility as long as the client follows company instructions and terms.',
    },
    targetTab: 'overview',
    targetLabel: {
      tr: 'Yol Seçimine Git',
      ar: 'الانتقال لاختيار المسار',
      en: 'Go to Path Selector',
    },
    nextIds: ['gq_ov_1', 'gq_time_1'],
  },

  // PAGE 4: COSTS & BENEFITS (Fiyat & Avantajlar)
  {
    id: 'gq_cost_1',
    page: 'costs',
    relevance: 'direct',
    relevanceLabel: {
      tr: 'Bu Sayfayla Doğrudan İlgili',
      ar: 'مرتبط مباشرة بهذه الصفحة',
      en: 'Directly Related to This Page',
    },
    question: {
      tr: '9.450$ dışında zorunlu ek ücret çıkar mı? Grup oteli ve çoklu çıkış vizesi nasıldır?',
      ar: 'هل توجد رسوم إضافية إلزامية فوق 9,450$؟ وماذا عن فنادق المجموعات والخروج والعودة؟',
      en: 'Are there mandatory extra fees beyond $9,450? How do group hotels & multiple visa work?',
    },
    answer: {
      tr: 'Temel programda 9.450$ sabittir; 1. yılın tüm devlet ve sistem harçlarını istisnasız kapsar ve 2 veya 3 kişilik ailelerin Sıdki Caddesi dairelerinde kalmasında da fiyat değişmez. Yalnızca isteğe bağlı iki seçenek—gruplar için otel yükseltmesi ve 1. yıl çoklu çıkış-dönüş vizesi—anlaşmaya bağlıdır.',
      ar: 'في المسار الأساسي مبلغ 9,450$ ثابت ويغطي كافة الرسوم الحكومية ورسوم النظام للسنة الأولى بدون استثناء، كما لا يتغير السعر عند سكن العائلات الثنائية أو الثلاثية في شقق شارع صدقي. الخياران الاختياريان فقط (ترقية الفنادق للمجموعات وتأشيرة الخروج والعودة المتعددة) يخضعان للاتفاق.',
      en: 'In the Main Track, $9,450 is fixed and covers all Year 1 government and system fees without exception, with no price change for 2- or 3-person families in Sidqi Street apartments. Only the two optional extras—group hotel upgrades and the multiple exit & re-entry visa—are subject to agreement.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: '3 Maliyet Sütununu İncele',
      ar: 'راجع بنود التكلفة الثلاثة',
      en: 'Review 3 Cost Pillars',
    },
    nextIds: ['gq_cost_2', 'gq_cost_3'],
  },
  {
    id: 'gq_cost_2',
    page: 'costs',
    relevance: 'related',
    relevanceLabel: {
      tr: 'Bağlantılı Soru',
      ar: 'سؤال مرتبط',
      en: 'Related Question',
    },
    question: {
      tr: 'Harem içinde kesilen Cebran kurbanı nasıl belgelenir?',
      ar: 'كيف يتم توثيق ذبيحة الجبران داخل الحرم؟',
      en: 'How is the Jibran sacrifice inside the Haram documented?',
    },
    answer: {
      tr: 'Program kitapçığında Cebran kurbanının Harem sınırları içinde kesilip fakirlerine dağıtıldığı açıkça belirtilir; ayrıca gözetim için temsilci gönderme ve belgeli makbuz alma imkânı sağlanır.',
      ar: 'يُوضح صراحةً في كتيب البرنامج أن ذبيحة الجبران تُذبح داخل حدود الحرم وتوزَّع على فقرائه، مع إمكانية إرسال مندوب للإشراف وتوفير إيصال موثّق.',
      en: 'The program booklet explicitly states that the Jibran sacrifice is slaughtered within the Haram boundaries and distributed to its poor, with the option to send a representative to supervise and receive a documented receipt.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Meşair Sayfasına Git',
      ar: 'انتقل لصفحة المشاعر',
      en: 'Go to Stay & Masha’ir',
    },
    nextIds: ['gq_stay_1', 'gq_cost_3'],
  },
  {
    id: 'gq_cost_3',
    page: 'costs',
    relevance: 'program',
    relevanceLabel: {
      tr: 'Program Geneli',
      ar: 'حول البرنامج عامة',
      en: 'Program Overview',
    },
    question: {
      tr: 'Pasaport, Absher ve Qiwa hesaplarım kimin kontrolünde olur?',
      ar: 'تحت تحكم من يكون جواز السفر وحسابا أبشر وقوى؟',
      en: 'Who controls my passport, Absher, and Qiwa accounts?',
    },
    answer: {
      tr: 'İlk günden itibaren pasaport ve hem «Absher» hem «Qiwa» hesapları tamamen müşterinin kontrolündedir. Mukim kimliği Mekke-i Mükerreme’den çıkarılır ve 1. yıl tamamlandığında müşteri kefalet nakli veya ikametiyle ilgili her işlemde tam özgürlüğe sahip olur.',
      ar: 'منذ اليوم الأول يكون جواز السفر وحسابا «أبشر» و«قوى» تحت تحكّم العميل بالكامل، وتُصدر هوية المقيم تحديدًا من مكة المكرمة، وبعد إتمام السنة الأولى يملك العميل حرية كاملة في نقل الكفالة أو أي إجراء يخص إقامته.',
      en: 'From day one, the passport and both Absher and Qiwa accounts are completely under the client’s control. The Resident ID is issued specifically from Makkah Al-Mukarramah, and after completing Year 1 the client has full freedom to transfer sponsorship or take any residency action.',
    },
    targetTab: 'timeline',
    targetLabel: {
      tr: 'Zaman Çizelgesine Geç',
      ar: 'انتقل للخط الزمني',
      en: 'Go to Timeline',
    },
    nextIds: ['gq_time_3', 'gq_ov_1'],
  },
];

export const PAGE_NEXT_STEP = {
  overview: {
    nextTab: 'timeline',
    label: {
      tr: 'Sıradaki Adım: Program Takvimini Gör',
      ar: 'الخطوة التالية: شاهد الجدول الزمني للبرنامج',
      en: 'Next Step: View Program Timeline',
    },
  },
  timeline: {
    nextTab: 'stay',
    label: {
      tr: 'Sıradaki Adım: Konaklama ve Meşair Detayları',
      ar: 'الخطوة التالية: تفاصيل السكن والمشاعر',
      en: 'Next Step: Stay & Masha’ir Details',
    },
  },
  stay: {
    nextTab: 'costs',
    label: {
      tr: 'Sıradaki Adım: Maliyet ve 19 Avantajı Gör',
      ar: 'الخطوة التالية: التكاليف والمزايا الـ19',
      en: 'Next Step: View Costs & 19 Benefits',
    },
  },
  costs: {
    nextTab: 'overview',
    label: {
      tr: 'Başa Dön: Nasıl Hac Yapılır?',
      ar: 'العودة للبداية: كيف تحج خطوة بخطوة؟',
      en: 'Back to Start: How It Works',
    },
  },
};

export const QA_SECTION_LABELS = {
  tr: {
    title: 'Merak Edilen 3 Hızlı Soru',
    subtitle: 'Cevabı görmek ve ilgili adıma geçmek için bir soruya dokunun',
    nextQuestionsTitle: 'Bununla Bağlantılı Diğer Sorular',
    closeAnswer: 'Cevabı Kapat',
  },
  ar: {
    title: '3 أسئلة سريعة تهمك هنا',
    subtitle: 'اضغط على أي سؤال لقراءة الإجابة والانتقال مباشرة للخطوة التالية',
    nextQuestionsTitle: 'أسئلة أخرى مرتبطة بهذا الموضوع',
    closeAnswer: 'إغلاق الإجابة',
  },
  en: {
    title: '3 Quick Priority Questions Here',
    subtitle: 'Tap any question to read the approved answer and jump to the next step',
    nextQuestionsTitle: 'Related Follow-Up Questions',
    closeAnswer: 'Close Answer',
  },
};
