export const GUIDED_QUESTIONS = [
  // PAGE 1: OVERVIEW (Nasıl Hac?)
  {
    id: 'gq_ov_1',
    page: 'overview',
    relevance: 'direct',
    relevanceLabel: {
      tr: 'En Kritik Soru',
      ar: 'السؤال الأهم',
      en: 'Most Critical Question',
    },
    question: {
      tr: 'Ziyaret vizesiyle yakalanma / sınır dışı (deport) riski neden burada yok? Resmi statüm nedir?',
      ar: 'ما وضعي النظامي هنا مقارنةً بتأشيرات الزيارة؟ وهل توجد بطاقة وتصريح رسمي؟',
      en: 'How does my legal status differ from a visit visa? What official permit do I hold?',
    },
    answer: {
      tr: 'Bu program turist veya ziyaret vizesi değildir. Daimi çalışma vizesi, Türkiye’de sağlık kontrolü, İstanbul konsolosluk işlemleri ve «Qiwa»/«Absher» eşleştirmesinin ardından Mekke-i Mükerreme çıkışlı resmi Mukim Kimliği (İkamet) çıkarılır. Ayrıca Kutsal Mekânlarda geçerli çalışma izni (Nusuk Çalışma Kartı) ve resmi yelek/ceket verilir; talimatlara uyulduğu sürece şirket tam yasal ve organizasyonel sorumluluğu üstlenir.',
      ar: 'البرنامج لا يعتمد على تأشيرات زيارة أو سياحة؛ بل على تأشيرة عمل دائمة بعد الفحص الطبي بتركيا وإجراءات القنصلية ومطابقة «قوى» و«أبشر»، وتُصدر هوية مقيم رسمية من مكة المكرمة مع تصريح عمل بالمشاعر المقدسة (بطاقة نسك عمل) وسديري رسمي، وتتحمل الشركة المسؤولية التنظيمية والقانونية الكاملة طالما التزم العميل بالتعليمات.',
      en: 'This program is not a tourist or visit visa. It is built on a permanent work visa; following medical checks in Turkey, consulate procedures, and Qiwa/Absher matching, an official Makkah Resident ID is issued along with a Holy Sites work permit (Nusk Work Card) and official vest/jacket, with full organizational and legal responsibility borne by the company as long as the client follows instructions.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Saha Belgeleri & Güvenceleri Gör',
      ar: 'شاهد البطاقات والضمانات الميدانية',
      en: 'See Field Credentials & Guarantees',
    },
    nextIds: ['gq_ov_2', 'gq_ov_3'],
  },
  {
    id: 'gq_ov_2',
    page: 'overview',
    relevance: 'related',
    relevanceLabel: {
      tr: 'Fıkhi & Saha Sorusu',
      ar: 'سؤال فقهي وميداني',
      en: 'Fiqh & Field Question',
    },
    question: {
      tr: 'Mina dahil değilse hac günleri nasıl geçer? Cebran kurbanı nasıl kesilir ve belgelenir?',
      ar: 'إذا لم تكن منى مشمولة، كيف تمر أيام الحج؟ وكيف تُذبح وتُوثق ذبيحة الجبران؟',
      en: 'If Mina is not included, how do the Hajj days run, and how is the Jibran sacrifice documented?',
    },
    answer: {
      tr: '8–10 Zilhicce (yaklaşık 14–16 Mayıs 2027) arasında Terviye günü ve Müzdelife programa dahildir; Mina dahil değildir ve geceleme Sıdkı Caddesi’ndeki eşyalı dairelerde yapılır. Program kitapçığında Cebran kurbanının Harem sınırları içinde kesilip fakirlerine dağıtıldığı açıkça belirtilir; gözetim için temsilci gönderme ve belgeli makbuz alma imkânı sunulur.',
      ar: 'خلال 8–10 ذي الحجة (تقريبًا 14–16 مايو 2027)، يشمل البرنامج يوم التروية ومزدلفة دون منى، مع المبيت في الشقق المفروشة بشارع صدقي. ويُوضح في كتيب البرنامج أن ذبيحة الجبران تُذبح داخل حدود الحرم وتوزَّع على فقرائه، مع إمكانية إرسال مندوب للإشراف وتوفير إيصال موثّق.',
      en: 'During 8–10 Dhul Hijjah (approx. May 14–16, 2027), the program covers Tarwiyah Day and Muzdalifah without Mina, with overnight stays in furnished Sidqi Street apartments. The booklet explicitly states that the Jibran sacrifice is slaughtered inside the Haram boundaries and distributed to its poor, with optional representative supervision and a documented receipt.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Meşair & Arafat Kampını İncele',
      ar: 'استعرض تفاصيل المشاعر ومخيم عرفات',
      en: 'Inspect Masha’ir & Arafat Camp',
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
      tr: '60 yaş üstü veya kefilsiz katılmak isteyenler ve tek başına gidecek kadınlar için şartlar nedir?',
      ar: 'ما شروط من تجاوز 60 سنة أو يرغب بالدخول بدون كفيل، وما وضع النساء المنفردات؟',
      en: 'What are the rules for those over 60, sponsor-free entry, and single women?',
    },
    answer: {
      tr: '59 yaşına kadar olan erkek ve kadınlar (kadınların tek başına kabulü dahil) Temel Program’a (9.450$) katılır. Kefilsiz girmek isteyenler veya yaşı 60 üstü olanlar için Yatırım Yolu (16.500$’dan başlar, bağımsız fiyat ve esnek plan) geçerlidir. 59/60 yaş üstü ebeveynler için ayrıca evlat üzerinden (Qiwa eşleşen unvan + apostilli belge) Aile Yolu bulunur.',
      ar: 'حتى عمر 59 سنة (رجال ونساء مع قبول النساء منفردات) يطبق المسار الأساسي (9,450$). ولمن يرغب في الدخول بدون كفيل أو لمن تجاوز عمره 60 سنة يتوفر المسار الاستثماري (يبدأ من 16,500$ بسعر مستقل وخطة مرنة). كما يتوفر لكبار السن المسار العائلي عبر استقدام ابن/ابنة بمسمى مطابق في «قوى» وشهادة مصدّقة أبوستيل.',
      en: 'Up to age 59 (men and women, with single women accepted), the Main Track ($9,450) applies. For those wishing to enter without a sponsor or aged over 60, the Investment Track (starting from $16,500, independent price & flexible plan) is available. Seniors over 59/60 also have the Family Track via son/daughter (matching Qiwa title + apostilled certificate).',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Maliyet & Tüm Avantajları Gör',
      ar: 'شاهد التكلفة وكافة المزايا',
      en: 'View Costs & All Benefits',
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
      tr: 'İşlemler Türkiye’de ne zaman biter? Uçuş ve dönüş tarihleri şeytan taşlamaya uyuyor mu?',
      ar: 'متى تنتهي المعاملات في تركيا؟ وهل تتوافق مواعيد العودة مع أيام التشريق والرمي؟',
      en: 'When do procedures finish in Turkey, and do return flights fit Tashreeq & Stoning?',
    },
    answer: {
      tr: 'Türkiye’deki sağlık kontrolü, İstanbul konsolosluk işlemleri, «Qiwa»/«Absher» unvan eşleştirmesi ve apostil tasdiki Ramazan ve Şevval öncesinde tamamlanır. Kalkış Sabiha Gökçen’den (SAW) 15 Zilkade’den itibaren yapılır. Dahil dönüş biletleri Teşrik günleri ve şeytan taşlama tamamlandıktan sonra 13–15 Zilhicce (acele edenler için 12 Zilhicce öğleden sonra) olarak ayarlanmıştır.',
      ar: 'يُتمّ الفحص الطبي في تركيا ومعاملات القنصلية بإسطنبول ومطابقة «قوى» و«أبشر» والأبوستيل قبل رمضان وشوال. الإقلاع من مطار صبيحة (SAW) من 15 ذو القعدة، وتُضبط تذاكر العودة المشمولة بعد إتمام أيام التشريق والرمي بين 13 و15 ذي الحجة (أو بعد ظهر 12 ذي الحجة للمتعجلين).',
      en: 'The Turkey medical exam, Istanbul consulate procedures, Qiwa/Absher matching, and apostille certification finish before Ramadan & Shawwal. Departure from Sabiha Gökçen (SAW) starts 15 Dhul Qi’dah, and included return tickets are scheduled after completing Tashreeq & Stoning on 13–15 Dhul Hijjah (or afternoon of 12th for Muta’ajjilin).',
    },
    targetTab: 'timeline',
    targetLabel: {
      tr: '7 Aşamalı Takvimi İncele',
      ar: 'استعرض الخط الزمني ذو 7 مراحل',
      en: 'Review 7-Phase Timeline',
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
      tr: '15 Zilkade’de neden önce Medine’ye iniliyor? Mekke’ye geçiş nasıl sağlanıyor?',
      ar: 'لماذا يبدأ البرنامج بالهبوط في المدينة المنورة يوم 15 ذو القعدة؟ وكيف يتم الانتقال لمكة؟',
      en: 'Why does the program land in Madinah first on 15 Dhul Qi’dah, and how is transfer to Makkah handled?',
    },
    answer: {
      tr: 'Program Sabiha Gökçen’den (SAW) kalkışla önce Medine-i Münevvere’ye iner; otel konforunda döşenmiş binalarda konaklanıp Mescid-i Nebevî ziyaret edilir, Mekke Mukim Kimliği çıkarılır ve ücretsiz aşılar yapılır. Ardından grup sayısına göre otobüs veya özel araçlarla Mekke’ye geçilir.',
      ar: 'ينطلق البرنامج من مطار صبيحة (SAW) ويهبط في المدينة المنورة أولًا للسكن في عمائر مؤثثة تأثيثًا فندقيًا وزيارة المسجد النبوي وإصدار هوية مقيم (مكة) والحصول على اللقاحات المجانية، ثم يتم الانتقال إلى مكة عبر باصات أو سيارات خاصة حسب الأعداد.',
      en: 'Departing Sabiha Gökçen (SAW), the program lands in Madinah first for stays in hotel-furnished buildings, visiting Al-Masjid an-Nabawi, issuing the Makkah Resident ID, and receiving free vaccines; then transfer to Makkah is by buses or private cars depending on group size.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Konaklama & Meşair Detayını Aç',
      ar: 'افتح تفاصيل السكن والمشاعر',
      en: 'Open Stay & Masha’ir Details',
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
      tr: 'Pasaportuma el konulur mu? 15 Zilhicce’den sonra kalmak veya 2. yıl İç Hac yapmak mümkün mü?',
      ar: 'هل يبقى الجواز بيدي؟ وهل يمكن البقاء بعد 15 ذي الحجة أو التقديم لحج الداخل بالسنة الثانية؟',
      en: 'Do I keep my passport? Can I stay after 15 Dhul Hijjah or apply for Domestic Hajj in Year 2?',
    },
    answer: {
      tr: 'Pasaportunuz ile «Absher» ve «Qiwa» hesaplarınız ilk günden itibaren tamamen sizin kontrolünüzdedir. 15 Zilhicce’den sonra daha fazla kalmak isteyenler kendi masrafıyla kalabilir veya ikametine devam edebilir. 1. yıl içinde anlaşmaya bağlı çoklu çıkış-dönüş vizesi seçeneği, 2. yılda ise kefalet naklinde tam özgürlük ve resmi İç Hac başvurusu hakkı vardır.',
      ar: 'جواز السفر وحسابا «أبشر» و«قوى» تحت تحكّمك الكامل منذ اليوم الأول. ولمن يرغب بالبقاء بعد 15 ذي الحجة يمكنه البقاء على نفقته الخاصة أو الاستمرار بإقامته. وخلال السنة الأولى يتوفر خيار «خروج وعودة متعددة» (اختياري حسب الاتفاق)، وبعد السنة الأولى حرية كاملة في نقل الكفالة وأهلية التقديم على حج الداخل الرسمي.',
      en: 'Your passport, Absher, and Qiwa accounts are completely under your control from day one. After 15 Dhul Hijjah, those wishing to stay longer may remain at their own expense or continue their residency. Year 1 offers an optional multiple exit & re-entry visa (subject to agreement), and Year 2 gives full sponsorship transfer freedom plus eligibility for official Domestic Hajj.',
    },
    targetTab: 'overview',
    targetLabel: {
      tr: 'Ana Özete Dön',
      ar: 'العودة للملخص الرئيسي',
      en: 'Back to Main Overview',
    },
    nextIds: ['gq_ov_1', 'gq_cost_3'],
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
      tr: 'Sıdkı Caddesi / Aziziye’nin hac dönemindeki konum avantajı, devlet otobüsleri ve aile odaları nasıldır?',
      ar: 'ما ميزة موقع شارع صدقي بالعزيزية وحافلات الدولة في موسم الحج، وكيف تُسكن العائلات؟',
      en: 'What are Sidqi Street’s Hajj location advantages, official shuttle buses, and family room rules?',
    },
    answer: {
      tr: 'Aziziye’deki Sıdkı Caddesi, Mina ve Cemarat (Şeytan Taşlama) hattına en yakın merkezi konaklama noktalarından biridir (Mescid-i Haram’a ~3,5–5 km). Hac döneminde özel araç kısıtlamalarına rağmen hemen yakınından resmi devlet/toplu taşıma otobüsleri (Mekke Otobüsleri / SAPTCO ring seferleri) kalkarak Harem’e ve Meşair’e düzenli ulaşım sağlar. Daireler 4 kişiliktir; 2-3 kişilik aileler fiyat farkı olmadan aynı dairede kalır. Arafat kampı ise klimalı, ayrı erkek/kadın salonlu, yemekli ve ayrı temiz tuvaletlidir.',
      ar: 'يقع شارع صدقي في العزيزية ويُعد من أقرب المحاور السكنية إلى منى والجمرات (ونحو 3.5–5 كم عن المسجد الحرام). وخلال موسم الحج ومنع السيارات الخاصة، تنطلق قرب شارع صدقي حافلات النقل العام والترددي الرسمية (حافلات مكة وسابتكو) للربط بالمسجد الحرام والمشاعر بسهولة. الشقق رباعية الأصل وتستوعب العائلات الثنائية والثلاثية بالسعر نفسه (9,450$)، ومخيم عرفات مكيّف بصالونات ودورات مياه منفصلة ووجبات.',
      en: 'Sidqi Street in Al-Aziziyah is one of the closest residential hubs to Mina and Jamarat (~3.5–5 km from Al-Masjid al-Haram). Even with Hajj traffic restrictions, official state/public shuttle buses (Makkah Buses & SAPTCO) run nearby toward the Haram terminals and Masha’ir. Apartments are quad-base, yet 2- or 3-person families stay together at zero extra fee ($9,450 fixed), and the Arafat camp is air-conditioned with separate lounges, meals, and clean separated restrooms.',
    },
    targetTab: 'stay',
    targetLabel: {
      tr: 'Kamp & Konaklama Şartlarını Gör',
      ar: 'راجع مواصفات المخيم والسكن',
      en: 'View Camp & Housing Specs',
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
      tr: 'Kronik ilaçlarım, aşılar, acil sağlık durumları, yemek ve ihram nasıl karşılanır?',
      ar: 'كيف يتم التعامل مع الأدوية الخاصة، اللقاحات، الطوارئ، الوجبات اليومية والإحرام؟',
      en: 'How are personal medications, vaccines, emergencies, daily meals, and Ihram handled?',
    },
    answer: {
      tr: 'Sağlık kontrolü Türkiye’de yapılır; kişisel/kronik ilaçları her katılımcı kendi getirir. Suudi Arabistan’da aşılar ücretsizdir ve Meşair’deki acil durumlara ücretsiz poliklinikler hizmet verir. Program boyunca günde 2 öğün yemek fiyata dahildir; Arafat’a girişte erkeklere ihram şirket saha ekibi tarafından temin edilir.',
      ar: 'يتم الفحص الطبي في تركيا ويحضر كل مشارك أدويته الخاصة بنفسه؛ أما اللقاحات فتوفرها السعودية مجانًا وتخدم الحالات المستعجلة مستوصفات مجانية بالمشاعر. وتُشمل وجبتان يوميًا بالسعر طوال البرنامج، كما يحضر فريق الشركة الميداني الإحرام للرجال عند دخول عرفات.',
      en: 'Medical check is done in Turkey and each participant brings their own personal medications; vaccines are free in Saudi Arabia and urgent cases are served by free Masha’ir clinics. Two daily meals are included throughout the program, and the company field team provides Ihram for men upon entering Arafat.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Sağlık & Yemek Sütununu İncele',
      ar: 'استعرض بنود الصحة والإعاشة',
      en: 'Review Health & Meals Pillar',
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
      tr: 'Kadınlar tek başına katılabilir mi? Şirket sorumluluğunun sınırı nedir?',
      ar: 'هل تُقبل النساء منفردات؟ وما حدود التزام الشركة ومسؤوليتها؟',
      en: 'Can women apply alone, and what is the scope of the company’s responsibility?',
    },
    answer: {
      tr: 'Evet, Temel Program kapsamında (59 yaşına kadar) kadınların tek başına kaydı kabul edilir. Katılımcılar sahada Nusuk Çalışma Kartı, çalışma izni ve resmi yelek/ceket ile düzenli grup içinde hareket eder. Müşteri şirketin talimatlarına ve şartlarına uyduğu sürece şirket tüm organizasyonel ve yasal sorumluluğu üstlenir.',
      ar: 'نعم، تُقبل النساء منفردات ضمن المسار الأساسي (حتى عمر 59 سنة)، ويحمل المشاركون بطاقة نسك عمل وتصريح عمل مع سديري أو جاكيت رسمي لتنظيم المجموعة ميدانيًا. وتتحمل الشركة المسؤولية التنظيمية والقانونية الكاملة تجاه العملاء طالما التزم العميل بتعليمات الشركة وشروطها.',
      en: 'Yes, single women are accepted within the Main Track (up to age 59). Participants move in organized groups carrying a Nusk Work Card, work permit, and official vest/jacket. The company bears full organizational and legal responsibility toward clients as long as the client adheres to company instructions and terms.',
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
      tr: '9.450$ dışında devlet harcı veya gizli masraf çıkar mı? Hangi seçenekler anlaşmaya bağlıdır?',
      ar: 'هل توجد رسوم حكومية أو خفية إضافية فوق 9,450$؟ وما الخيارات الخاضعة للاتفاق؟',
      en: 'Are there extra government or hidden fees above $9,450? Which options are upon agreement?',
    },
    answer: {
      tr: 'Temel programda 9.450$ sabittir; 1. yılın tüm devlet ve sistem harçlarını istisnasız kapsar (şirket tarafından karşılanır) ve 2-3 kişilik ailelerin Sıdkı Caddesi dairelerinde kalmasında da fiyat değişmez. Yalnızca gruplar için isteğe bağlı otel yükseltmesi ile 1. yıl çoklu çıkış-dönüş vizesi seçenekleri anlaşmaya bağlıdır.',
      ar: 'في المسار الأساسي مبلغ 9,450$ ثابت ويغطي كافة الرسوم الحكومية ورسوم النظام للسنة الأولى بدون استثناء وتتحملها الشركة فعليًا، ولا يختلف السعر للعائلات الثنائية أو الثلاثية في شقق شارع صدقي. فقط خيار الفنادق للمجموعات وخيار تأشيرة الخروج والعودة المتعددة يخضعان للاتفاق.',
      en: 'In the Main Track, $9,450 is fixed, covers all Year 1 government and system fees without exception (borne by the company), and does not change for 2- or 3-person families in Sidqi Street apartments. Only the optional group hotel upgrade and multiple exit & re-entry visa are subject to agreement.',
    },
    targetTab: 'costs',
    targetLabel: {
      tr: 'Maliyet Kalemlerini İncele',
      ar: 'استعرض بنود التكلفة',
      en: 'Review Cost Pillars',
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
      tr: 'Cebran kurbanının Harem içinde kesildiği ve fakirlere ulaştığı nasıl doğrulanır?',
      ar: 'كيف يتم التحقق من ذبح ذبيحة الجبران داخل الحرم وتوزيعها على فقرائه؟',
      en: 'How is it verified that the Jibran sacrifice is slaughtered inside Haram and distributed to its poor?',
    },
    answer: {
      tr: 'Program kitapçığında Cebran kurbanının Harem sınırları içinde kesilip fakirlerine dağıtıldığı açıkça ifade edilir; ayrıca müşterinin gözetim için temsilci göndermesi ve belgeli makbuz alması mümkündür.',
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
      tr: '15 Zilkade – 15 Zilhicce dışındaki dönemde veya 2. yılda ikametim ne sağlar?',
      ar: 'ما الذي توفره لي الإقامة بعد فترة البرنامج أو في السنة الثانية؟',
      en: 'What does my residency provide after the program period or in Year 2?',
    },
    answer: {
      tr: 'İlk günden itibaren Mekke Mukim Kimliği, pasaport ve Absher/Qiwa kontrolü tamamen sizdedir. 15 Zilhicce sonrasında isteyen kendi masrafıyla kalmaya devam edebilir; 1. yılda çoklu çıkış-dönüş seçeneği (anlaşmaya bağlı) bulunur; 2. yılda ise kefalet nakli veya ikamet işlemlerinde tam özgürlük ve resmi İç Hac başvurusu yapabilme hakkı kazanılır.',
      ar: 'منذ اليوم الأول تملك هوية مقيم من مكة وتحكمًا كاملًا بالجواز وأبشر وقوى. وبعد 15 ذي الحجة يمكنك البقاء على نفقتك الخاصة أو الاستمرار بإقامتك، وخلال السنة الأولى يتوفر خيار الخروج والعودة المتعددة (حسب الاتفاق)، وفي السنة الثانية حرية كاملة في نقل الكفالة وأهلية التقديم على حج الداخل الرسمي.',
      en: 'From day one you hold a Makkah Resident ID with full control of your passport, Absher, and Qiwa. After 15 Dhul Hijjah you may stay longer at your own expense or continue your residency, Year 1 offers an optional multiple exit & re-entry visa (upon agreement), and Year 2 gives full sponsorship transfer freedom plus eligibility for official Domestic Hajj.',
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
      tr: 'Başa Dön: Yasal Statü & Hac Özeti',
      ar: 'العودة للبداية: الوضع النظامي وملخص الحج',
      en: 'Back to Start: Legal Status & Summary',
    },
  },
};

export const QA_SECTION_LABELS = {
  tr: {
    title: 'Bu Sayfayla İlgili 3 Kritik Soru',
    subtitle: 'Her soruya dokunarak onaylı dosya cevabını ve sonraki adımı görün',
    nextQuestionsTitle: 'Bununla Bağlantılı Diğer Sorular',
    closeAnswer: 'Cevabı Kapat',
  },
  ar: {
    title: '3 أسئلة مهمة في هذه المرحلة',
    subtitle: 'اضغط على أي سؤال لقراءة الإجابة المعتمدة والانتقال للخطوة التالية',
    nextQuestionsTitle: 'أسئلة أخرى مرتبطة بهذا الموضوع',
    closeAnswer: 'إغلاق الإجابة',
  },
  en: {
    title: '3 Key Questions for This Stage',
    subtitle: 'Tap any question to read the approved file answer and jump to the next step',
    nextQuestionsTitle: 'Related Follow-Up Questions',
    closeAnswer: 'Close Answer',
  },
};
