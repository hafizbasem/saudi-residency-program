export const LANGUAGES = [
  { code: 'tr', label: 'TR', name: 'Türkçe', dir: 'ltr' },
  { code: 'ar', label: 'عربي', name: 'العربية', dir: 'rtl' },
  { code: 'en', label: 'EN', name: 'English', dir: 'ltr' },
];

export const UI_STRINGS = {
  tr: {
    appTagline: 'Onaylı Program Rehberi',
    installApp: 'Uygulamayı Yükle',
    tabs: {
      overview: 'Nasıl Hac?',
      timeline: 'Takvim',
      stay: 'Meşair',
      costs: 'Fiyat',
    },
    overview: {
      badge: 'Onaylı Program Özeti',
      organizerLabel: 'Düzenleyen',
      audienceLabel: 'Kimler Katılabilir?',
      priceLabel: 'Temel Program (1. Yıl)',
      durationLabel: 'Tam Kapsamlı Süre',
      quickFinderTitle: '1. Adım: Hangi Yola Uygunum?',
      quickFinderSubtitle: 'Durumunuza uyan kartı seçin, size özel şartları anında görün',
      optMainTitle: '59 Yaşına Kadar',
      optMainSub: 'Bay & Tek Bayan • 9.450$',
      optInvestTitle: '60+ Yaş veya Kefilsiz',
      optInvestSub: 'Yatırım Yolu • 16.500$+',
      optFamilyTitle: '60+ Yaş (Evlat Üzerinden)',
      optFamilySub: 'Aile Yolu • İstikdam',
      showAllMainDetails: 'Temel Programın Tüm Maddelerini Gör',
      hideAllMainDetails: 'Detayları Gizle',
      flowTitle: '2. Adım: Nasıl Hac Yapacaksınız?',
      flowSubtitle: 'İstanbul’dan başlayıp 2. yıla uzanan 4 net aşama (tüm maddeler için dokunun)',
      tapToInspect: 'Tüm maddeleri gör',
    },
    tracks: {
      title: 'Program Yolları (Karar Ağacı)',
      subtitle: 'Onaylı proje dosyasına göre yaş ve uygunluk seçenekleri',
      mainBadge: '1. Temel Program',
      seniorBadge: '2. İleri Yaş Yolları',
      investBadge: '(A) Yatırım Yolu',
      familyBadge: '(B) Aile Yolu',
      categories: {
        visa: 'Vize & Resmi Statü',
        travel: 'Ulaşım & Konaklama',
        hajj: 'Meşair, Yemek & Sağlık',
        control: 'Bağımsızlık & 2. Yıl',
      },
    },
    timeline: {
      title: 'Program Zaman Çizelgesi',
      subtitle: 'Hazırlıktan 2. yıla kadar 7 planlı aşama',
      timingLabel: 'Planlanan Zaman',
    },
    costs: {
      title: 'Maliyet Yapısı & Avantajlar',
      subtitle: 'Şeffaf kalem dağılımı ve 19 temel değer avantajı',
      pillarsTitle: 'Kapsamlı Paket Maliyet Yapısı',
      advantagesTitle: 'Temel Rekabet Avantajları',
      searchPlaceholder: 'Avantajlarda ara (örn. yemek, vize, Arafat...)',
      noResults: 'Aramanızla eşleşen madde bulunamadı.',
    },
    stay: {
      title: 'Meşair, Konaklama & Güvenceler',
      subtitle: 'Uçuş, otel/daire standartları, Arafat kampı ve şirket taahhütleri',
      arafatTitle: 'Klimalı Arafat Kampı Özellikleri',
      detailsTitle: 'Operasyon & Güvence Detayları',
    },
    installModal: {
      title: 'Telefonunuza Uygulama Gibi Ekleyin',
      iosTitle: 'iPhone (Safari)',
      iosStep1: 'Alt menüdeki Paylaş (Share) simgesine dokunun.',
      iosStep2: '"Ana Ekrana Ekle" (Add to Home Screen) seçeneğini seçin.',
      iosStep3: 'Sağ üstteki "Ekle"ye dokunun; uygulama ana ekranınıza gelir.',
      androidTitle: 'Android (Chrome)',
      androidStep1: 'Sağ üstteki menü (⋮) simgesine dokunun.',
      androidStep2: '"Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokunun.',
      androidDirectBtn: 'Şimdi Cihaza Yükle',
      close: 'Kapat',
    },
    close: 'Kapat',
  },
  ar: {
    appTagline: 'دليل المشروع المعتمد',
    installApp: 'تثبيت التطبيق',
    tabs: {
      overview: 'كيف تحج؟',
      timeline: 'الجدول',
      stay: 'المشاعر',
      costs: 'التكلفة',
    },
    overview: {
      badge: 'ملف المشروع المعتمد',
      organizerLabel: 'الجهة المنظمة',
      audienceLabel: 'لمن هذا البرنامج؟',
      priceLabel: 'المسار الأساسي (السنة 1)',
      durationLabel: 'الفترة الشاملة',
      quickFinderTitle: 'الخطوة 1: اختر مسارك المناسب',
      quickFinderSubtitle: 'اضغط على الفئة التي تناسبك لعرض شروطها فورًا',
      optMainTitle: 'حتى عمر 59 سنة',
      optMainSub: 'رجال ونساء منفردات • 9,450$',
      optInvestTitle: 'فوق 60 أو بدون كفيل',
      optInvestSub: 'المسار الاستثماري • يبدأ من 16,500$',
      optFamilyTitle: 'فوق 60 (عبر الأبناء)',
      optFamilySub: 'المسار العائلي • استقدام',
      showAllMainDetails: 'عرض كافة بنود المسار الأساسي',
      hideAllMainDetails: 'إخفاء التفاصيل',
      flowTitle: 'الخطوة 2: كيف تؤدي الحج خطوة بخطوة؟',
      flowSubtitle: '4 مراحل واضحة من إسطنبول حتى السنة الثانية (اضغط على أي مرحلة)',
      tapToInspect: 'اضغط لكامل التفاصيل',
    },
    tracks: {
      title: 'مسارات البرنامج (مخطط القرار)',
      subtitle: 'خيارات التقديم المعتمدة حسب العمر والمسار',
      mainBadge: '(1) المسار الأساسي',
      seniorBadge: '(2) مسارات كبار السن',
      investBadge: '(أ) مسار استثماري',
      familyBadge: '(ب) مسار عائلي',
      categories: {
        visa: 'التأشيرة والوضع النظامي',
        travel: 'السفر والسكن والنقل',
        hajj: 'المشاعر والإعاشة والصحة',
        control: 'الاستقلالية والسنة الثانية',
      },
    },
    timeline: {
      title: 'الخط الزمني للبرنامج',
      subtitle: '7 مراحل زمنية مخططة من التجهيز حتى السنة الثانية',
      timingLabel: 'التوقيت المخطط',
    },
    costs: {
      title: 'هيكل التكاليف والمزايا',
      subtitle: 'تقسيم البنود المالية و19 ميزة تنافسية رئيسية',
      pillarsTitle: 'هيكل التكلفة الشامل للباقة',
      advantagesTitle: 'المزايا التنافسية الرئيسية',
      searchPlaceholder: 'ابحث في المزايا (مثال: وجبات، عرفات، تأشيرة...)',
      noResults: 'لا توجد نتائج مطابقة للبحث.',
    },
    stay: {
      title: 'المشاعر والسكن والضمانات',
      subtitle: 'مسار الرحلة، مواصفات السكن، مخيم عرفات والتزام الشركة',
      arafatTitle: 'مواصفات مخيم عرفات المكيّف',
      detailsTitle: 'تفاصيل المشاعر والسكن والضمانات',
    },
    installModal: {
      title: 'تثبيت الموقع كتطبيق على هاتفك',
      iosTitle: 'آيفون (Safari)',
      iosStep1: 'اضغط على زر المشاركة (Share) في شريط المتصفح السفلي.',
      iosStep2: 'اختر "إضافة إلى الشاشة الرئيسية" (Add to Home Screen).',
      iosStep3: 'اضغط "إضافة" ليظهر التطبيق كأي تطبيق أصلي على جهازك.',
      androidTitle: 'أندرويد (Chrome)',
      androidStep1: 'اضغط على قائمة المتصفح (⋮) في الزاوية العلوية.',
      androidStep2: 'اختر "تثبيت التطبيق" أو "الإضافة إلى الشاشة الرئيسية".',
      androidDirectBtn: 'تثبيت مباشر الآن',
      close: 'إغلاق',
    },
    close: 'إغلاق',
  },
  en: {
    appTagline: 'Approved Program Guide',
    installApp: 'Install App',
    tabs: {
      overview: 'How It Works',
      timeline: 'Timeline',
      stay: 'Stay & Hajj',
      costs: 'Price',
    },
    overview: {
      badge: 'Approved Program Summary',
      organizerLabel: 'Organizer',
      audienceLabel: 'Who Can Join?',
      priceLabel: 'Main Track (Year 1)',
      durationLabel: 'Full Covered Period',
      quickFinderTitle: 'Step 1: Which Path Fits You?',
      quickFinderSubtitle: 'Tap the card that matches you to see approved conditions immediately',
      optMainTitle: 'Up to Age 59',
      optMainSub: 'Men & Single Women • $9,450',
      optInvestTitle: '60+ or Without Sponsor',
      optInvestSub: 'Investment Track • $16,500+',
      optFamilyTitle: '60+ (Via Son/Daughter)',
      optFamilySub: 'Family Track • Sponsorship',
      showAllMainDetails: 'View All Main Track Details',
      hideAllMainDetails: 'Hide Details',
      flowTitle: 'Step 2: How You Perform Hajj',
      flowSubtitle: '4 clear phases from Istanbul through Year 2 (tap any phase)',
      tapToInspect: 'View all details',
    },
    tracks: {
      title: 'Program Paths (Decision Tree)',
      subtitle: 'Approved tracks by age group and eligibility',
      mainBadge: '(1) Main Track',
      seniorBadge: '(2) Senior Tracks',
      investBadge: '(A) Investment Track',
      familyBadge: '(B) Family Track',
      categories: {
        visa: 'Visa & Legal Residency',
        travel: 'Flights, Stay & Transport',
        hajj: 'Masha’ir, Meals & Health',
        control: 'Autonomy & Year 2',
      },
    },
    timeline: {
      title: 'Program Timeline',
      subtitle: '7 planned phases from preparation through Year 2',
      timingLabel: 'Planned Timing',
    },
    costs: {
      title: 'Cost Structure & Benefits',
      subtitle: 'Transparent item breakdown and 19 key value advantages',
      pillarsTitle: 'Comprehensive Package Cost Structure',
      advantagesTitle: 'Key Competitive Advantages',
      searchPlaceholder: 'Search benefits (e.g. meals, Arafat, visa...)',
      noResults: 'No matching benefits found.',
    },
    stay: {
      title: 'Masha’ir, Stay & Guarantees',
      subtitle: 'Flight route, housing specs, Arafat camp, and company commitments',
      arafatTitle: 'Air-Conditioned Arafat Camp Specs',
      detailsTitle: 'Masha’ir, Housing & Guarantees',
    },
    installModal: {
      title: 'Install as a Native-Style Mobile App',
      iosTitle: 'iPhone (Safari)',
      iosStep1: 'Tap the Share icon in Safari’s bottom toolbar.',
      iosStep2: 'Select "Add to Home Screen".',
      iosStep3: 'Tap "Add" in the top corner to launch from your home screen.',
      androidTitle: 'Android (Chrome)',
      androidStep1: 'Tap the browser menu (⋮) in the top corner.',
      androidStep2: 'Choose "Install app" or "Add to Home screen".',
      androidDirectBtn: 'Install Directly Now',
      close: 'Close',
    },
    close: 'Close',
  },
};

export const PROGRAM_DATA = {
  meta: {
    title: {
      ar: 'برنامج الإقامات السعودية للأتراك',
      tr: 'Türkler İçin Suudi Oturum Programı',
      en: 'Saudi Residency Program for Turks',
    },
    approvedName: {
      ar: 'برنامج إقامات سعودية للأتراك',
      tr: 'Türkler İçin Suudi Oturum Programı',
      en: 'Saudi Residency Program for Turks',
    },
    organizer: {
      ar: 'شركة في إسطنبول (منطقة الفاتح) – تركيا',
      tr: 'İstanbul’da (Fatih ilçesi) bulunan şirket – Türkiye',
      en: 'Company in Istanbul (Fatih district) – Turkey',
    },
    audience: {
      ar: 'المواطنون الأتراك القادمون من تركيا فقط',
      tr: 'Yalnızca Türkiye’den gelen Türk vatandaşları',
      en: 'Turkish citizens departing from Turkey only',
    },
    mainPrice: {
      ar: '9,450$ (ثابت، شامل السنة 1)',
      tr: '9.450$ (Sabit, 1. Yıl Her Şey Dahil)',
      en: '$9,450 (Fixed, Year 1 All-Inclusive)',
    },
    coveredPeriod: {
      ar: '15 ذو القعدة – 15 ذو الحجة',
      tr: '15 Zilkade – 15 Zilhicce',
      en: '15 Dhul Qi’dah – 15 Dhul Hijjah',
    },
  },

  mainTrack: {
    title: {
      ar: 'المسار الأساسي',
      tr: 'Temel Program',
      en: 'Main Track',
    },
    eligibility: {
      ar: 'حتى عمر 59 سنة - رجال ونساء',
      tr: '59 yaşına kadar – Erkek ve Kadınlar',
      en: 'Up to age 59 – Men & Women',
    },
    price: '$9,450',
    groups: {
      visa: [
        {
          ar: 'تأشيرة عمل دائمة',
          tr: 'Daimi çalışma vizesi',
          en: 'Permanent work visa',
        },
        {
          ar: 'قبول النساء منفردات',
          tr: 'Kadınların tek başına kabulü',
          en: 'Single women accepted',
        },
        {
          ar: 'هوية مقيم (مكة المكرمة)',
          tr: 'Mukim Kimliği / İkamet (Mekke-i Mükerreme)',
          en: 'Resident ID (Makkah Al-Mukarramah)',
        },
        {
          ar: 'السعر: 9,450$ (ثابت، شامل السنة 1)',
          tr: 'Fiyat: 9.450$ (Sabit, 1. Yıl dahil)',
          en: 'Price: $9,450 (Fixed, Year 1 inclusive)',
        },
      ],
      travel: [
        {
          ar: 'الإقلاع: مطار صبيحة (SAW)',
          tr: 'Kalkış: Sabiha Gökçen Havalimanı (SAW)',
          en: 'Departure: Sabiha Gökçen Airport (SAW)',
        },
        {
          ar: 'البداية: الهبوط بالمدينة أولًا',
          tr: 'Başlangıç: Önce Medine’ye iniş',
          en: 'Start: Landing in Madinah first',
        },
        {
          ar: 'سكن المدينة: عمائر تأثيث فندقي',
          tr: 'Medine konaklaması: Otel konforunda döşenmiş binalar',
          en: 'Madinah stay: Hotel-furnished buildings',
        },
        {
          ar: 'النقل لمكة: باصات/سيارات خاصة',
          tr: 'Mekke’ye transfer: Otobüsler / özel araçlar',
          en: 'Transfer to Makkah: Buses / private cars',
        },
        {
          ar: 'سكن مكة: شقق شارع صدقي (رباعية الأصل، مع مرونة كاملة للعائلات)',
          tr: 'Mekke konaklaması: Sıdkı Caddesi daireleri (aslen 4 kişilik, aileler için tam esneklikle)',
          en: 'Makkah stay: Sidqi Street apartments (quad base, with full flexibility for families)',
        },
        {
          ar: 'خيار ترقية لفنادق للمجموعات',
          tr: 'Gruplar için otele yükseltme seçeneği',
          en: 'Hotel upgrade option for groups',
        },
      ],
      hajj: [
        {
          ar: 'وجبتان يوميًا مشمولتان بالسعر',
          tr: 'Günde 2 öğün yemek fiyata dahil',
          en: '2 meals daily included in price',
        },
        {
          ar: 'بطاقة نسك عمل + تصريح عمل + سديري',
          tr: 'Nusuk Çalışma Kartı + Çalışma İzni + Yelek (Süderi)',
          en: 'Nusk Work Card + Work Permit + Official Vest',
        },
        {
          ar: 'باصات قريبة من شارع صدقي للنقل',
          tr: 'Ulaşım için Sıdkı Caddesi yakını otobüsler',
          en: 'Nearby buses from Sidqi Street for transport',
        },
        {
          ar: 'رعاية صحية طارئة ولقاحات مجانية',
          tr: 'Ücretsiz acil sağlık hizmeti ve aşılar',
          en: 'Free emergency healthcare and vaccines',
        },
      ],
      control: [
        {
          ar: 'تحكم كامل بالجواز وأبشر وقوى',
          tr: 'Pasaport, Absher ve Qiwa üzerinde tam kontrol',
          en: 'Full control over passport, Absher & Qiwa',
        },
        {
          ar: 'حرية كاملة بعد السنة الأولى',
          tr: '1. yıldan sonra tam özgürlük',
          en: 'Full freedom after the first year',
        },
      ],
    },
  },

  seniorTracks: {
    title: {
      ar: 'مسارات كبار السن',
      tr: 'İleri Yaş Programları',
      en: 'Senior Tracks',
    },
    eligibility: {
      ar: 'فوق 59 / 60 سنة',
      tr: '59 / 60 yaş üstü',
      en: 'Above 59 / 60 years',
    },
    investment: {
      title: {
        ar: 'مسار استثماري',
        tr: 'Yatırım Yolu',
        en: 'Investment Track',
      },
      price: {
        ar: 'يبدأ من 16,500$',
        tr: '16.500$’dan başlar',
        en: 'Starts from $16,500',
      },
      points: [
        {
          ar: 'متاح لمن يرغب في الدخول بدون كفيل أو لمن تجاوز عمره 60 سنة',
          tr: 'Kefilsiz girmek isteyenler veya yaşı 60 üstü olanlar için geçerlidir',
          en: 'Valid for those wishing to enter without a sponsor or aged over 60',
        },
        {
          ar: 'يبدأ من 16,500$',
          tr: '16.500$’dan başlar',
          en: 'Starts from $16,500',
        },
        {
          ar: 'سعر مستقل',
          tr: 'Bağımsız fiyatlandırma',
          en: 'Independent pricing',
        },
        {
          ar: 'خطة مرنة ومفصلة',
          tr: 'Esnek ve detaylı plan',
          en: 'Flexible and detailed plan',
        },
      ],
    },
    family: {
      title: {
        ar: 'مسار عائلي',
        tr: 'Aile Yolu',
        en: 'Family Track',
      },
      points: [
        {
          ar: 'استقدام ابن/ابنة',
          tr: 'Oğul / kız üzerinden aile getirme (istikdam)',
          en: 'Sponsorship via son / daughter',
        },
        {
          ar: 'مسمى إداري/إشرافي مطابق في «قوى» ومؤهل للاستقدام',
          tr: '«Qiwa»da eşleşen ve aile getirmeye uygun idari/denetleyici unvan',
          en: 'Matching admin/supervisory job title in Qiwa eligible for family sponsorship',
        },
        {
          ar: 'شهادة مؤهل مصدّقة أبوستيل',
          tr: 'Apostil onaylı yeterlilik/mezuniyet belgesi',
          en: 'Apostille-certified qualification certificate',
        },
      ],
    },
  },

  flowStages: [
    {
      id: 'istanbul',
      stepNumber: '01',
      title: {
        ar: 'إسطنبول: التجهيز والسفر',
        tr: 'İstanbul: Hazırlık ve Seyahat',
        en: 'Istanbul: Preparation & Travel',
      },
      bullets: [
        { ar: 'فحص طبي في تركيا', tr: 'Türkiye’de sağlık kontrolü', en: 'Medical check in Turkey' },
        { ar: 'إجراءات القنصلية', tr: 'Konsolosluk işlemleri', en: 'Consulate procedures' },
        { ar: 'مطابقة المسميات في «قوى» و«أبشر»', tr: '«Qiwa» ve «Absher»da unvan eşleştirme', en: 'Matching job titles in Qiwa & Absher' },
        { ar: 'إنهاء قبل رمضان/شوال', tr: 'Ramazan/Şevval öncesi tamamlama', en: 'Completion before Ramadan/Shawwal' },
        { ar: 'قبول النساء منفردات', tr: 'Kadınların tek başına kabulü', en: 'Single women accepted' },
      ],
    },
    {
      id: 'madinah',
      stepNumber: '02',
      title: {
        ar: 'المدينة المنورة أولًا',
        tr: 'Önce Medine-i Münevvere',
        en: 'Madinah Al-Munawwarah First',
      },
      bullets: [
        { ar: 'الإقلاع: مطار صبيحة', tr: 'Kalkış: Sabiha Gökçen Havalimanı', en: 'Departure: Sabiha Gökçen Airport' },
        { ar: '15 ذو القعدة: الانطلاق', tr: '15 Zilkade: Yolculuk başlangıcı', en: '15 Dhul Qi’dah: Launch' },
        { ar: 'عمائر مؤثثة تأثيث فندقي', tr: 'Otel konforunda döşenmiş binalar', en: 'Hotel-furnished buildings' },
        { ar: 'زيارة المسجد النبوي الشريف', tr: 'Mescid-i Nebevî ziyareti', en: 'Visit to Al-Masjid an-Nabawi' },
        { ar: 'إصدار هوية مقيم (مكة)', tr: 'Mukim kimliği çıkarılması (Mekke)', en: 'Issuing Resident ID (Makkah)' },
        { ar: 'تحكم كامل بالجواز وأبشر وقوى', tr: 'Pasaport, Absher ve Qiwa’da tam kontrol', en: 'Full control over passport, Absher & Qiwa' },
        { ar: 'وجبتان يوميًا مشمولتان', tr: 'Günde 2 öğün yemek dahil', en: '2 meals daily included' },
        { ar: 'لقاحات مجانية بالسعودية', tr: 'Suudi Arabistan’da ücretsiz aşılar', en: 'Free vaccines in Saudi Arabia' },
      ],
    },
    {
      id: 'makkah',
      stepNumber: '03',
      title: {
        ar: 'مكة والمشاعر والمناسك',
        tr: 'Mekke, Meşair ve Menasik',
        en: 'Makkah, Masha’ir & Rituals',
      },
      bullets: [
        { ar: 'النقل من المدينة لمكة (باصات أو سيارات خاصة)', tr: 'Medine’den Mekke’ye transfer (otobüs veya özel araç)', en: 'Transfer from Madinah to Makkah (buses or private cars)' },
        { ar: 'شقق شارع صدقي (رباعية/ مرونة للعائلات بسعر واحد)', tr: 'Sıdkı Caddesi daireleri (4 kişilik / ailelere tek fiyatla esneklik)', en: 'Sidqi Street apartments (quad / flexibility for families at one price)' },
        { ar: 'تصريح عمل (نسك) + سديري', tr: 'Çalışma izni (Nusuk) + Yelek (Süderi)', en: 'Work permit (Nusk) + Official Vest' },
        { ar: 'يوم التروية ومزدلفة مشمولان (دون منى)', tr: 'Terviye günü ve Müzdelife dahil (Mina hariç)', en: 'Day of Tarwiyah & Muzdalifah included (without Mina)' },
        { ar: 'مخيم عرفات المكيّف (صالونات منفصلة + وجبات)', tr: 'Klimalı Arafat kampı (ayrı salonlar + yemekler)', en: 'Air-conditioned Arafat camp (separate lounges + meals)' },
        { ar: 'مستوصفات طوارئ مجانية', tr: 'Ücretsiz acil poliklinikler', en: 'Free emergency clinics' },
        { ar: 'توفير الإحرام بعرفات', tr: 'Arafat’ta ihram temini', en: 'Ihram provided at Arafat' },
        { ar: 'ذبح موثق داخل الحرم', tr: 'Harem sınırları içinde belgeli kurban kesimi', en: 'Documented sacrifice inside Haram' },
      ],
    },
    {
      id: 'return',
      stepNumber: '04',
      title: {
        ar: 'العودة المرنة / السنة 2',
        tr: 'Esnek Dönüş / 2. Yıl',
        en: 'Flexible Return / Year 2',
      },
      bullets: [
        { ar: 'عودة مشمولة: 13–15 ذي الحجة (أو بعد ظهر 12 للمتعجلين)', tr: 'Dahil dönüş: 13–15 Zilhicce (veya acele edenler için 12’si öğleden sonra)', en: 'Included return: 13–15 Dhul Hijjah (or afternoon of 12th for Muta’ajjilin)' },
        { ar: 'خيار البقاء على نفقة العميل', tr: 'Masrafları müşteriye ait olmak üzere kalma seçeneği', en: 'Option to stay at client’s own expense' },
        { ar: 'خيار خروج وعودة متعددة (اختياري)', tr: 'Çoklu giriş-çıkış vizesi seçeneği (isteğe bağlı)', en: 'Multiple exit & re-entry visa option (optional)' },
        { ar: 'إقامة مستمرة للسنة 2', tr: '2. yıl için kesintisiz ikamet', en: 'Continuous residency for Year 2' },
        { ar: 'حرية نقل الكفالة بالسنة 2', tr: '2. yılda kefalet nakli özgürlüğü', en: 'Freedom to transfer sponsorship in Year 2' },
        { ar: 'التقديم لحج الداخل الرسمي', tr: 'Resmi İç Hac (Dahili Hac) başvurusu imkânı', en: 'Eligibility to apply for official Domestic Hajj' },
      ],
    },
  ],

  timeline: [
    {
      step: 1,
      stage: {
        ar: '1. التسجيل والتجهيز',
        tr: '1. Kayıt ve Hazırlık',
        en: '1. Registration & Preparation',
      },
      timing: {
        ar: 'قبل رمضان وشوال',
        tr: 'Ramazan ve Şevval öncesi',
        en: 'Before Ramadan & Shawwal',
      },
      description: {
        ar: 'إتمام الفحص الطبي في تركيا والمعاملات القنصلية داخل إسطنبول، ومطابقة المسميات الإشرافية في «قوى» و«أبشر» وتصديق المؤهلات (أبوستيل)، مع قبول النساء منفردات.',
        tr: 'Türkiye’de sağlık kontrolünün ve İstanbul’daki konsolosluk işlemlerinin tamamlanması, «Qiwa» ve «Absher»da denetleyici unvanların eşleştirilmesi, yeterlilik belgelerinin apostil tasdiki ve kadınların tek başına kabulü.',
        en: 'Completing the medical exam in Turkey and consulate procedures in Istanbul, matching supervisory titles in Qiwa & Absher, apostilling qualifications, with single women accepted.',
      },
    },
    {
      step: 2,
      stage: {
        ar: '2. الإقلاع والمحطة الأولى (المدينة المنورة)',
        tr: '2. Kalkış ve İlk Durak (Medine-i Münevvere)',
        en: '2. Departure & First Stop (Madinah)',
      },
      timing: {
        ar: 'بداية الرحلة (من 15 ذو القعدة)',
        tr: 'Yolculuk başlangıcı (15 Zilkade’den itibaren)',
        en: 'Trip start (from 15 Dhul Qi’dah)',
      },
      description: {
        ar: 'الإقلاع من مطار صبيحة (SAW) والهبوط في المدينة المنورة أولًا، والسكن في عمائر مؤثثة تأثيثًا فندقيًا وزيارة المسجد النبوي الشريف.',
        tr: 'Sabiha Gökçen Havalimanı’ndan (SAW) kalkış ve ilk olarak Medine-i Münevvere’ye iniş; otel konforunda döşenmiş binalarda konaklama ve Mescid-i Nebevî ziyareti.',
        en: 'Departure from Sabiha Gökçen Airport (SAW), landing in Madinah first, staying in hotel-furnished buildings, and visiting Al-Masjid an-Nabawi.',
      },
    },
    {
      step: 3,
      stage: {
        ar: '3. الانتقال والإقامة في مكة المكرمة',
        tr: '3. Mekke-i Mükerreme’ye Geçiş ve Konaklama',
        en: '3. Transfer & Stay in Makkah',
      },
      timing: {
        ar: 'خلال الفترة الشاملة حتى 15 ذو الحجة',
        tr: '15 Zilhicce’ye kadar olan kapsamlı dönem boyunca',
        en: 'Throughout the covered period until 15 Dhul Hijjah',
      },
      description: {
        ar: 'النقل إلى مكة عبر باصات أو سيارات خاصة حسب الأعداد، والسكن في شقق مفروشة نظيفة بشارع صدقي (رباعية الأصل مع مرونة للعائلات الثنائية والثلاثية بسعر ثابت 9,450$) مع وجبتين يوميًا مشمولتين في السعر.',
        tr: 'Kişi sayısına göre otobüs veya özel araçlarla Mekke’ye transfer; Sıdkı Caddesi’nde temiz eşyalı dairelerde konaklama (aslen 4 kişilik olup 2 ve 3 kişilik aileler için sabit 9.450$ fiyatla esneklik) ve fiyata dahil günde 2 öğün yemek.',
        en: 'Transfer to Makkah by buses or private cars depending on group size, staying in clean furnished apartments on Sidqi Street (quad base with flexibility for 2- and 3-person families at fixed $9,450) with 2 daily meals included.',
      },
    },
    {
      step: 4,
      stage: {
        ar: '4. يوم التروية وعرفة ومزدلفة',
        tr: '4. Terviye Günü, Arafat ve Müzdelife',
        en: '4. Day of Tarwiyah, Arafat & Muzdalifah',
      },
      timing: {
        ar: '8 – 10 ذي الحجة (تقريبًا 14–16 مايو 2027)',
        tr: '8 – 10 Zilhicce (yaklaşık 14–16 Mayıs 2027)',
        en: '8 – 10 Dhul Hijjah (approx. May 14–16, 2027)',
      },
      description: {
        ar: 'شمول يوم التروية ومزدلفة (دون منى)، النقل عبر باصات قريبة من شارع صدقي، المبيت في الشقق المفروشة بشارع صدقي، زي موحد (سديري/جاكيت) مع بطاقة نسك عمل وتصريح عمل، مخيم عرفات مكيّف بصالونات ودورات مياه منفصلة ووجبات، وتوفير الإحرام بعرفات وتوثيق الذبح داخل الحرم، مع توفر مستوصفات مجانية للحالات المستعجلة.',
        tr: 'Terviye günü ve Müzdelife’nin dahil olması (Mina hariç), Sıdkı Caddesi yakınından otobüslerle ulaşım, Sıdkı Caddesi’ndeki eşyalı dairelerde konaklama, Nusuk çalışma kartı ve çalışma izni ile tek tip kıyafet (yelek/ceket), ayrı salonlu/tuvaletli ve yemekli klimalı Arafat kampı, Arafat’ta ihram temini, Harem içinde belgeli kurban kesimi ve acil durumlar için ücretsiz poliklinikler.',
        en: 'Inclusion of Tarwiyah Day and Muzdalifah (without Mina), transport via buses near Sidqi Street, overnight stay in furnished Sidqi Street apartments, uniform (vest/jacket) with Nusk Work Card & Work Permit, air-conditioned Arafat camp with separate lounges, restrooms & meals, Ihram provided at Arafat, documented sacrifice inside Haram, and free emergency clinics.',
      },
    },
    {
      step: 5,
      stage: {
        ar: '5. نافذة العودة المعتمدة',
        tr: '5. Onaylı Dönüş Penceresi',
        en: '5. Approved Return Window',
      },
      timing: {
        ar: '13 – 15 ذي الحجة (أو بعد ظهر 12 ذي الحجة للمتعجلين)',
        tr: '13 – 15 Zilhicce (veya acele edenler için 12 Zilhicce öğleden sonra)',
        en: '13 – 15 Dhul Hijjah (or afternoon of 12 Dhul Hijjah for Muta’ajjilin)',
      },
      description: {
        ar: 'عودة منظمة ومشمولة ضمن البرنامج بعد إتمام أيام التشريق والرمي؛ ولمن يرغب بالبقاء أكثر، يمكنه البقاء على نفقته الخاصة أو الاستمرار بإقامته.',
        tr: 'Teşrik günleri ve şeytan taşlama tamamlandıktan sonra programa dahil düzenli dönüş; daha fazla kalmak isteyenler kendi masrafıyla kalabilir veya ikametine devam edebilir.',
        en: 'Organized return included in the program after completing the Days of Tashreeq and Stoning; those wishing to stay longer may remain at their own expense or continue their residency.',
      },
    },
    {
      step: 6,
      stage: {
        ar: '6. السفر بين البلدين (اختياري)',
        tr: '6. İki Ülke Arası Seyahat (İsteğe Bağlı)',
        en: '6. Travel Between Both Countries (Optional)',
      },
      timing: {
        ar: 'خلال السنة الأولى',
        tr: '1. yıl boyunca',
        en: 'During the first year',
      },
      description: {
        ar: 'خيار «تأشيرة خروج وعودة متعددة» اختياري لمن يرغب في السفر بين تركيا والسعودية مع توضيح مدة صلاحيتها للعميل.',
        tr: 'Türkiye ile Suudi Arabistan arasında seyahat etmek isteyenler için geçerlilik süresi müşteriye açıklanarak isteğe bağlı «çoklu çıkış-dönüş vizesi» seçeneği.',
        en: 'Optional "Multiple Exit & Re-entry Visa" for those wishing to travel between Turkey and Saudi Arabia, with its validity period clarified to the client.',
      },
    },
    {
      step: 7,
      stage: {
        ar: '7. السنة الثانية وما بعدها',
        tr: '7. İkinci Yıl ve Sonrası',
        en: '7. Year 2 & Beyond',
      },
      timing: {
        ar: 'بعد إتمام السنة الأولى',
        tr: '1. yıl tamamlandıktan sonra',
        en: 'After completing the first year',
      },
      description: {
        ar: 'حرية كاملة للعميل في نقل الكفالة أو أي إجراء يخص إقامته، مع أهلية التقديم على حج الداخل الرسمي.',
        tr: 'Müşterinin kefalet nakli veya ikametiyle ilgili her türlü işlemde tam özgürlüğü ve resmi İç Hac (Dahili Hac) başvurusu yapabilme hakkı.',
        en: 'Full freedom for the client to transfer sponsorship or take any action regarding their residency, plus eligibility to apply for official Domestic Hajj.',
      },
    },
  ],

  advantages: [
    {
      id: 1,
      title: {
        ar: 'وجبتان يوميًا مشمولتان بالسعر',
        tr: 'Günde 2 Öğün Yemek Fiyata Dahil',
        en: '2 Daily Meals Included in Price',
      },
      body: {
        ar: 'توفير وجبتين يوميًا ضمن تكلفة الباقة طوال مدة البرنامج.',
        tr: 'Program süresi boyunca paket maliyetine dahil olarak günde iki öğün yemek sağlanır.',
        en: 'Two meals provided daily within the package cost throughout the program duration.',
      },
    },
    {
      id: 2,
      title: {
        ar: 'قبول النساء منفردات',
        tr: 'Kadınların Tek Başına Kabulü',
        en: 'Single Women Accepted',
      },
      body: {
        ar: 'مرونة كاملة في تسجيل النساء بمفردهن ضمن المسار الأساسي.',
        tr: 'Temel program kapsamında kadınların tek başına kaydında tam esneklik.',
        en: 'Full flexibility in registering women individually within the main track.',
      },
    },
    {
      id: 3,
      title: {
        ar: 'رعاية صحية طارئة ولقاحات مجانية',
        tr: 'Ücretsiz Acil Sağlık Hizmeti ve Aşılar',
        en: 'Free Emergency Healthcare & Vaccines',
      },
      body: {
        ar: 'توفر مستوصفات مجانية في المشاعر للحالات المستعجلة للحاج والعامل، وتوفير اللقاحات مجانًا داخل السعودية.',
        tr: 'Meşair bölgesinde hacı ve çalışanların acil durumları için ücretsiz poliklinikler ve Suudi Arabistan içinde ücretsiz aşılar.',
        en: 'Free clinics in Masha’ir for urgent cases for pilgrims and workers, plus free vaccines inside Saudi Arabia.',
      },
    },
    {
      id: 4,
      title: {
        ar: 'الإقلاع من مطار صبيحة (SAW) والهبوط في المدينة أولًا',
        tr: 'Sabiha Gökçen (SAW) Kalkış ve Önce Medine’ye İniş',
        en: 'Departure from Sabiha (SAW) & Landing in Madinah First',
      },
      body: {
        ar: 'نقطة انطلاق مريحة من مطار صبيحة والوصول إلى المدينة المنورة أولًا وزيارة المسجد النبوي الشريف قبل التوجه لمكة المكرمة.',
        tr: 'Sabiha Gökçen’den konforlu başlangıç, önce Medine-i Münevvere’ye varış ve Mekke’ye geçmeden önce Mescid-i Nebevî ziyareti.',
        en: 'Convenient departure from Sabiha Airport, arriving in Madinah first and visiting Al-Masjid an-Nabawi before heading to Makkah.',
      },
    },
    {
      id: 5,
      title: {
        ar: 'سكن المدينة بعمائر تأثيث فندقي',
        tr: 'Medine’de Otel Konforunda Binalarda Konaklama',
        en: 'Madinah Stay in Hotel-Furnished Buildings',
      },
      body: {
        ar: 'إقامة مريحة ومجهزة بالكامل في المدينة المنورة ضمن عمائر مؤثثة تأثيثًا فندقيًا.',
        tr: 'Medine-i Münevvere’de otel konforunda tam donanımlı binalarda rahat konaklama.',
        en: 'Comfortable, fully equipped stay in Madinah within hotel-furnished buildings.',
      },
    },
    {
      id: 6,
      title: {
        ar: 'مرونة النقل بين المدينة ومكة',
        tr: 'Medine ve Mekke Arası Esnek Transfer',
        en: 'Flexible Transport Between Madinah & Makkah',
      },
      body: {
        ar: 'توفير باصات أو سيارات خاصة حسب أعداد المجموعة لضمان راحة التنقل بين المدينتين.',
        tr: 'İki şehir arası rahat ulaşım için grup sayısına göre otobüs veya özel araç temini.',
        en: 'Buses or private cars provided based on group size to ensure comfortable intercity travel.',
      },
    },
    {
      id: 7,
      title: {
        ar: 'مرونة عائلية فريدة وسعر واحد في مكة',
        tr: 'Mekke’de Ailelere Özel Esneklik ve Tek Fiyat',
        en: 'Unique Family Flexibility & Single Price in Makkah',
      },
      body: {
        ar: 'شقق شارع صدقي هي رباعية الأصل، ومع ذلك يمكن للعائلات الثنائية أو الثلاثية السكن في نفس الشقة دون أي اختلاف في السعر (9,450$ ثابت للجميع)، مع توفر خيار فنادق للمجموعات الراغبة برسوم إضافية.',
        tr: 'Sıdkı Caddesi daireleri aslen 4 kişiliktir; ancak 2 veya 3 kişilik aileler fiyat farkı olmadan aynı dairede kalabilir (herkes için sabit 9.450$). İsteyen gruplar için ek ücretle otel seçeneği de mevcuttur.',
        en: 'Sidqi Street apartments are quad-base, yet 2- or 3-person families can stay in the same apartment with no price difference ($9,450 fixed for all), with an optional hotel upgrade for groups at extra cost.',
      },
    },
    {
      id: 8,
      title: {
        ar: 'إنهاء الفحص الطبي في تركيا',
        tr: 'Sağlık Kontrolünün Türkiye’de Tamamlanması',
        en: 'Medical Exam Completed in Turkey',
      },
      body: {
        ar: 'تسهيل الإجراءات على العملاء بإجراء الفحص الطبي في تركيا قبل السفر.',
        tr: 'Seyahat öncesinde sağlık kontrolünün Türkiye’de yapılmasıyla işlemlerin kolaylaştırılması.',
        en: 'Streamlining procedures for clients by completing the medical check in Turkey before travel.',
      },
    },
    {
      id: 9,
      title: {
        ar: 'استقلالية وتحكم كامل للعميل',
        tr: 'Müşteri İçin Tam Bağımsızlık ve Kontrol',
        en: 'Full Independence & Client Control',
      },
      body: {
        ar: 'جواز السفر وحسابا «أبشر» و«قوى» تحت تحكّم العميل بالكامل منذ اليوم الأول.',
        tr: 'Pasaport ile «Absher» ve «Qiwa» hesapları ilk günden itibaren tamamen müşterinin kontrolündedir.',
        en: 'Passport, Absher, and Qiwa accounts remain under the client’s full control from day one.',
      },
    },
    {
      id: 10,
      title: {
        ar: 'إقامة رسمية صادرة من مكة المكرمة',
        tr: 'Mekke-i Mükerreme Çıkışlı Resmi İkamet',
        en: 'Official Residency Issued from Makkah',
      },
      body: {
        ar: 'هوية مقيم صادرة تحديدًا من العاصمة المقدسة / مكة المكرمة، مما يمنح العميل وضعًا نظاميًا ثابتًا ومميزًا داخل المدينة.',
        tr: 'Özellikle Kutsal Başkent / Mekke-i Mükerreme’den çıkarılan mukim kimliği, müşteriye şehir içinde sabit ve ayrıcalıklı yasal statü sağlar.',
        en: 'Resident ID issued specifically from the Holy Capital / Makkah Al-Mukarramah, granting a stable and distinct legal status in the city.',
      },
    },
    {
      id: 11,
      title: {
        ar: 'تغطية شاملة لمدة شهر كامل (15 ذو القعدة – 15 ذو الحجة)',
        tr: 'Tam 1 Ay Kapsamlı Hizmet (15 Zilkade – 15 Zilhicce)',
        en: 'Full 1-Month Coverage (15 Dhul Qi’dah – 15 Dhul Hijjah)',
      },
      body: {
        ar: 'السعر يشمل كافة الخدمات والرسوم خلال كامل هذه الفترة من تاريخ الوصول وحتى تاريخ العودة.',
        tr: 'Fiyat, varış tarihinden dönüş tarihine kadar bu dönemin tamamındaki tüm hizmetleri ve harçları kapsar.',
        en: 'The price covers all services and fees throughout this entire period from arrival until return.',
      },
    },
    {
      id: 12,
      title: {
        ar: 'مخيم عرفات مكيّف ومفصول بالكامل',
        tr: 'Tamamen Klimalı ve Ayrı Arafat Kampı',
        en: 'Air-Conditioned & Fully Separated Arafat Camp',
      },
      body: {
        ar: 'صالون رجال + صالون نساء، تكييف، وجبات في عرفة، ودورات مياه نظيفة ومنفصلة للرجال والنساء.',
        tr: 'Erkek salonu + kadın salonu, klima, Arafat’ta yemekler ve kadın-erkek ayrı temiz tuvaletler.',
        en: 'Men’s lounge + women’s lounge, air conditioning, meals at Arafat, and clean separated restrooms for men and women.',
      },
    },
    {
      id: 13,
      title: {
        ar: 'ميزة موقع شارع صدقي وحافلات النقل الترددي الرسمية',
        tr: 'Sıdkı Caddesi Konum Avantajı & Devlet Ring Otobüsleri',
        en: 'Sidqi Street Location Advantage & Official Shuttle Buses',
      },
      body: {
        ar: 'يقع شارع صدقي في حي العزيزية القريب من المشاعر المقدسة والجمرات (ونحو 3.5–5 كم عن المسجد الحرام)، وتنطلق قربه في موسم الحج حافلات النقل العام والترددي الرسمية (حافلات مكة وسابتكو) لتسهيل التنقل نحو الحرم والمشاعر رغم القيود المرورية.',
        tr: 'Sıdkı Caddesi, Mekke’de Meşair ve Cemarat (Şeytan Taşlama) hattına yakın Aziziye bölgesindedir (Mescid-i Haram’a yaklaşık 3,5–5 km). Hac mevsiminde özel araç kısıtlamalarında hemen yakınından resmi devlet/toplu taşıma ring otobüsleri (Mekke Otobüsleri / SAPTCO) kalkarak Harem’e ve Meşair’e ulaşımı kolaylaştırır.',
        en: 'Sidqi Street sits in Al-Aziziyah near the Holy Sites and Jamarat (approx. 3.5–5 km from Al-Masjid al-Haram). During Hajj traffic restrictions, official state/public shuttle buses (Makkah Buses & SAPTCO) operate nearby, making transit toward the Haram and Masha’ir smooth.',
      },
    },
    {
      id: 14,
      title: {
        ar: 'تنظيم بصري وميداني واضح',
        tr: 'Net Görsel ve Saha Düzeni',
        en: 'Clear Visual & Field Organization',
      },
      body: {
        ar: 'ارتداء سديري أو جاكيت رسمي مع حمل بطاقة نسك عمل وتصريح عمل لتنظيم المجموعة وسهولة التعرف عليها ميدانيًا.',
        tr: 'Grubun düzeni ve sahada kolay tanınması için Nusuk çalışma kartı ve çalışma izni ile birlikte resmi yelek veya ceket giyilir.',
        en: 'Wearing an official vest or jacket along with carrying a Nusk Work Card and Work Permit for group organization and easy field identification.',
      },
    },
    {
      id: 15,
      title: {
        ar: 'تجربة "كل شيء مشمول" للسنة الأولى',
        tr: '1. Yıl İçin "Her Şey Dahil" Deneyimi',
        en: '"All-Inclusive" Year 1 Experience',
      },
      body: {
        ar: 'مبلغ 9,450 دولارًا أمريكيًا يغطي كافة الرسوم الحكومية ورسوم النظام للسنة الأولى بدون استثناء، وتتحمّلها الشركة فعليًا.',
        tr: '9.450 ABD Doları tutarı, 1. yılın tüm devlet ve sistem harçlarını istisnasız kapsar ve bunlar fiilen şirket tarafından karşılanır.',
        en: 'The $9,450 USD covers all government and system fees for the first year without exception, borne directly by the company.',
      },
    },
    {
      id: 16,
      title: {
        ar: 'ضبط مواعيد العودة وفق المناسك',
        tr: 'Menasiğe Uygun Dönüş Tarihleri',
        en: 'Return Dates Aligned with Rituals',
      },
      body: {
        ar: 'تذاكر العودة المشمولة مضبوطة بين 13 و15 ذي الحجة (أو بعد ظهر 12 ذي الحجة للمتعجلين) بما يضمن إتمام أيام التشريق، مع خيار «تأشيرة خروج وعودة متعددة» اختياري خلال السنة الأولى.',
        tr: 'Dahil dönüş biletleri Teşrik günlerinin tamamlanmasını sağlayacak şekilde 13–15 Zilhicce (veya acele edenler için 12 Zilhicce öğleden sonra) olarak ayarlanmıştır; 1. yıl içinde isteğe bağlı «çoklu çıkış-dönüş vizesi» seçeneği vardır.',
        en: 'Included return tickets are set between 13–15 Dhul Hijjah (or afternoon of 12th for Muta’ajjilin) ensuring completion of Tashreeq days, with an optional multiple exit & re-entry visa during Year 1.',
      },
    },
    {
      id: 17,
      title: {
        ar: 'دقة المسميات للمسار العائلي',
        tr: 'Aile Yolu İçin Doğru Unvan Seçimi',
        en: 'Accurate Job Titles for Family Track',
      },
      body: {
        ar: 'اعتماد مطابقة المسميات الإشرافية/التخصصية مسبقًا في منصة «قوى» (مثل: مشرف خدمات، مهندس، فني متخصص) وتوثيق الشهادات بـ الأبوستيل لضمان أهلية الاستقدام العائلي في «أبشر».',
        tr: '«Absher» üzerinden aile getirme uygunluğunu sağlamak için «Qiwa» platformunda denetleyici/uzman unvanların (hizmet denetçisi, mühendis, uzman teknisyen vb.) önceden eşleştirilmesi ve belgelerin Apostil ile onaylanması.',
        en: 'Pre-matching supervisory/specialist titles on Qiwa (such as service supervisor, engineer, specialist technician) and apostilling certificates to ensure family sponsorship eligibility on Absher.',
      },
    },
    {
      id: 18,
      title: {
        ar: 'الشفافية الفقهية والتوثيق الميداني',
        tr: 'Fıkhi Şeffaflık ve Saha Belgelemesi',
        en: 'Jurisprudential Transparency & Field Documentation',
      },
      body: {
        ar: 'توضيح صريح في كتيب البرنامج بأن ذبيحة الجبران تُذبح داخل حدود الحرم وتوزَّع على فقرائه، مع إمكانية إرسال مندوب للإشراف وتوفير إيصال موثّق.',
        tr: 'Program kitapçığında cebran kurbanının Harem sınırları içinde kesilip fakirlerine dağıtıldığı açıkça belirtilir; gözetim için temsilci gönderme ve belgeli makbuz alma imkânı sunulur.',
        en: 'Explicitly stated in the program booklet that the Jibran sacrifice is slaughtered within the Haram boundaries and distributed to its poor, with the option to send a representative to supervise and receive a documented receipt.',
      },
    },
    {
      id: 19,
      title: {
        ar: 'خيارات ذكية لجميع الأعمار',
        tr: 'Tüm Yaşlar İçin Akıllı Seçenekler',
        en: 'Smart Options for All Ages',
      },
      body: {
        ar: 'وُفِّر مساران متكاملان: المسار الاستثماري المستقل (يبدأ من 16,500$ لمن يرغب في الدخول بدون كفيل أو لمن تجاوز عمره 60 سنة) أو المسار العائلي عبر الأبناء لكبار السن (فوق 59 / 60 سنة).',
        tr: 'İki tamamlayıcı yol sunulur: Bağımsız Yatırım Yolu (kefilsiz girmek isteyenler veya yaşı 60 üstü olanlar için 16.500$’dan başlar) ya da ileri yaş (59 / 60 yaş üstü) için Çocuklar Üzerinden Aile Yolu.',
        en: 'Two integrated paths are provided: the Independent Investment Track (starting from $16,500 for those wishing to enter without a sponsor or aged over 60) or the Family Track via children for seniors (above 59 / 60 years).',
      },
    },
  ],

  costPillars: [
    {
      id: 'setup',
      number: '1',
      title: {
        ar: 'رسوم التأسيس والرخصة',
        tr: 'Kuruluş ve Ruhsat Harçları',
        en: 'Setup & Licensing Fees',
      },
      items: [
        { ar: 'تأشيرة عمل دائمة', tr: 'Daimi çalışma vizesi', en: 'Permanent work visa' },
        { ar: 'إصدار هوية مقيم', tr: 'Mukim kimliği çıkarılması', en: 'Resident ID issuance' },
        { ar: 'رخصة عمل رسمية', tr: 'Resmi çalışma ruhsatı', en: 'Official work permit/license' },
        { ar: 'رسوم حكومية سنة 1', tr: '1. yıl devlet harçları', en: 'Year 1 government fees' },
        { ar: 'خيار خروج وعودة متعددة (اختياري)', tr: 'Çoklu giriş-çıkış seçeneği (isteğe bağlı)', en: 'Multiple exit & re-entry option (optional)' },
      ],
    },
    {
      id: 'health',
      number: '2',
      title: {
        ar: 'التأمين الطبي والصحة',
        tr: 'Sağlık Sigortası ve Sağlık',
        en: 'Medical Insurance & Health',
      },
      items: [
        { ar: 'تغطية تأمينية', tr: 'Sağlık sigortası kapsamı', en: 'Insurance coverage' },
        { ar: 'فحص طبي في تركيا', tr: 'Türkiye’de sağlık kontrolü', en: 'Medical check in Turkey' },
        { ar: 'لقاحات مجانية بالسعودية', tr: 'Suudi Arabistan’da ücretsiz aşılar', en: 'Free vaccines in Saudi Arabia' },
        { ar: 'مستوصفات مجانية للحالات المستعجلة', tr: 'Acil durumlar için ücretsiz poliklinikler', en: 'Free clinics for urgent cases' },
      ],
    },
    {
      id: 'travel',
      number: '3',
      title: {
        ar: 'السفر والسكن والمشاعر',
        tr: 'Seyahat, Konaklama ve Meşair',
        en: 'Travel, Stay & Masha’ir',
      },
      items: [
        { ar: 'تذاكر الطيران (من صبيحة)', tr: 'Uçak biletleri (Sabiha Gökçen’den)', en: 'Flight tickets (from Sabiha Airport)' },
        { ar: 'الهبوط بالمدينة أولًا (عمائر تأثيث فندقي)', tr: 'Önce Medine’ye iniş (otel konforunda binalar)', en: 'Landing in Madinah first (hotel-furnished buildings)' },
        { ar: 'نقل لمكة (باصات/سيارات خاصة)', tr: 'Mekke’ye transfer (otobüs/özel araç)', en: 'Transfer to Makkah (buses/private cars)' },
        { ar: 'شقق شارع صدقي (رباعية/ مرونة للعائلات بسعر واحد)', tr: 'Sıdkı Caddesi daireleri (4 kişilik / ailelere tek fiyatla esneklik)', en: 'Sidqi Street apartments (quad / family flexibility at one price)' },
        { ar: 'خيار فنادق للمجموعات (إضافي)', tr: 'Gruplar için otel seçeneği (ek ücretli)', en: 'Hotel option for groups (additional fee)' },
        { ar: 'وجبتان يوميًا مشمولتان', tr: 'Günde 2 öğün yemek dahil', en: '2 meals daily included' },
        { ar: 'باصات قريبة من شارع صدقي', tr: 'Sıdkı Caddesi yakını otobüsler', en: 'Buses near Sidqi Street' },
        { ar: 'يوم التروية ومزدلفة (دون منى)', tr: 'Terviye günü ve Müzdelife (Mina hariç)', en: 'Day of Tarwiyah & Muzdalifah (without Mina)' },
        { ar: 'مخيم عرفات المكيّف (صالونات + وجبات + دورات مياه)', tr: 'Klimalı Arafat kampı (salonlar + yemekler + tuvaletler)', en: 'Air-conditioned Arafat camp (lounges + meals + restrooms)' },
        { ar: 'ذبح موثق داخل الحرم', tr: 'Harem içinde belgeli kurban kesimi', en: 'Documented sacrifice inside Haram' },
        { ar: 'فترة كاملة: 15 ذو القعدة – 15 ذو الحجة', tr: 'Tam dönem: 15 Zilkade – 15 Zilhicce', en: 'Full period: 15 Dhul Qi’dah – 15 Dhul Hijjah' },
        { ar: 'العودة: 13–15 ذي الحجة (أو بعد ظهر 12 للمتعجلين)', tr: 'Dönüş: 13–15 Zilhicce (veya acele edenler için 12’si öğleden sonra)', en: 'Return: 13–15 Dhul Hijjah (or afternoon of 12th for Muta’ajjilin)' },
      ],
    },
  ],

  arafatSpecs: [
    { ar: 'صالون منفصل للرجال', tr: 'Erkekler için ayrı salon', en: 'Separate lounge for men' },
    { ar: 'صالون منفصل للنساء', tr: 'Kadınlar için ayrı salon', en: 'Separate lounge for women' },
    { ar: 'تكييف كامل للمخيم', tr: 'Kampın tamamında klima', en: 'Full air conditioning for the camp' },
    { ar: 'وجبات متوفرة في عرفة', tr: 'Arafat’ta yemek hizmeti', en: 'Meals provided at Arafat' },
    { ar: 'دورات مياه نظيفة ومفصولة للرجال والنساء', tr: 'Kadın ve erkekler için ayrı temiz tuvaletler', en: 'Clean separated restrooms for men and women' },
  ],

  stayDetails: [
    {
      label: { ar: 'الإقلاع ومسار الرحلة', tr: 'Kalkış ve Uçuş Rotası', en: 'Departure & Flight Route' },
      text: {
        ar: 'الإقلاع من مطار صبيحة (SAW)، والهبوط في المدينة المنورة أولًا ضمن البرنامج، ثم الانتقال إلى مكة المكرمة عبر باصات أو سيارات خاصة حسب الأعداد.',
        tr: 'Sabiha Gökçen Havalimanı’ndan (SAW) kalkış, program kapsamında ilk olarak Medine-i Münevvere’ye iniş, ardından kişi sayısına göre otobüs veya özel araçlarla Mekke-i Mükerreme’ye geçiş.',
        en: 'Departure from Sabiha Gökçen Airport (SAW), landing in Madinah first as part of the program, then transferring to Makkah via buses or private cars depending on group size.',
      },
    },
    {
      label: { ar: 'السكن في المدينة المنورة', tr: 'Medine-i Münevvere Konaklaması', en: 'Accommodation in Madinah' },
      text: {
        ar: 'عمائر مؤثثة تأثيثًا فندقيًا.',
        tr: 'Otel konforunda döşenmiş binalar.',
        en: 'Hotel-furnished buildings.',
      },
    },
    {
      label: { ar: 'الصحة واللقاحات', tr: 'Sağlık ve Aşılar', en: 'Health & Vaccines' },
      text: {
        ar: 'الفحص الطبي يتم في تركيا قبل السفر؛ الأدوية الخاصة يحضرها كل مشارك بنفسه؛ الحالات المستعجلة تخدمها مستوصفات مجانية في المشاعر للحاج والعامل؛ واللقاحات توفرها السعودية مجانًا.',
        tr: 'Sağlık kontrolü seyahat öncesi Türkiye’de yapılır; kişisel ilaçları her katılımcı kendisi getirir; acil durumlara Meşair’deki ücretsiz poliklinikler hizmet verir; aşılar Suudi Arabistan tarafından ücretsiz sağlanır.',
        en: 'Medical check is done in Turkey before travel; each participant brings their own personal medications; urgent cases are served by free clinics in Masha’ir for pilgrims and workers; vaccines are provided free by Saudi Arabia.',
      },
    },
    {
      label: { ar: 'الإعاشة اليومية', tr: 'Günlük Yemek Hizmeti', en: 'Daily Meals' },
      text: {
        ar: 'وجبتان يوميًا مشمولتان في السعر طوال مدة البرنامج.',
        tr: 'Program süresi boyunca günde 2 öğün yemek fiyata dahildir.',
        en: 'Two meals daily are included in the price throughout the program.',
      },
    },
    {
      label: { ar: 'البطاقة والتجهيز الميداني', tr: 'Kart ve Saha Hazırlığı', en: 'Card & Field Gear' },
      text: {
        ar: 'تصريح عمل بالمشاعر المقدسة (بطاقة نسك عمل) مع سديري أو جاكيت رسمي.',
        tr: 'Kutsal Mekânlarda çalışma izni (Nusuk Çalışma Kartı) ve resmi yelek veya ceket.',
        en: 'Work permit in the Holy Sites (Nusk Work Card) with an official vest or jacket.',
      },
    },
    {
      label: { ar: 'المشاعر والنقل', tr: 'Meşair ve Ulaşım', en: 'Masha’ir & Transport' },
      text: {
        ar: 'يشمل البرنامج يوم التروية ومزدلفة (ولا يشمل منى)، مع توفر باصات قريبة من شارع صدقي في موسم الحج، والمبيت في شارع صدقي.',
        tr: 'Program Terviye günü ve Müzdelife’yi kapsar (Mina hariçtir); hac mevsiminde Sıdkı Caddesi yakınında otobüsler bulunur ve geceleme Sıdkı Caddesi’nde yapılır.',
        en: 'The program covers the Day of Tarwiyah and Muzdalifah (excluding Mina), with nearby buses from Sidqi Street during Hajj season and overnight stay on Sidqi Street.',
      },
    },
    {
      label: { ar: 'توفير الإحرام', tr: 'İhram Temini', en: 'Ihram Provision' },
      text: {
        ar: 'فريق الشركة الميداني يتكفل بإحضار الإحرام وتوفيره للرجال عند دخول عرفات.',
        tr: 'Şirketin saha ekibi, Arafat’a girişte erkekler için ihramı temin edip ulaştırmayı üstlenir.',
        en: 'The company’s field team provides and supplies Ihram for men upon entering Arafat.',
      },
    },
    {
      label: {
        ar: 'المزايا الاستراتيجية لموقع شارع صدقي وحافلات الدولة في الحج',
        tr: 'Sıdkı Caddesi Konum Avantajı & Hac Dönemi Devlet Otobüsleri',
        en: 'Sidqi Street Location Advantage & Official Hajj Buses',
      },
      text: {
        ar: 'يقع شارع صدقي في قلب حي العزيزية بمكة المكرمة، ويُعد من أقرب المحاور السكنية إلى مشعر منى والجمرات (على بُعد نحو 3.5–5 كم من المسجد الحرام). وخلال موسم الحج ومنع السيارات الخاصة، تنطلق قرب شارع صدقي ومحاور العزيزية حافلات النقل العام والترددي الرسمية (حافلات مكة وشركة سابتكو) التي تربط المنطقة بالمسجد الحرام والمشاعر بانتظام.',
        tr: 'Sıdkı Caddesi, Mekke’nin Aziziye bölgesinde yer alır; Mina ve Cemarat (Şeytan Taşlama) hattına en yakın merkezi konaklama noktalarından biridir (Mescid-i Haram’a yaklaşık 3,5–5 km). Hac döneminde özel araç girişlerinin sınırlandığı günlerde, Sıdkı Caddesi yakınından resmi devlet ve toplu taşıma otobüsleri (Mekke Otobüsleri ve SAPTCO ring/shuttle hatları) kalkarak hem Mescid-i Haram terminallerine hem Meşair güzergâhına düzenli ulaşım sağlar.',
        en: 'Sidqi Street is located in Al-Aziziyah, Makkah—one of the closest residential hubs to Mina and Jamarat (approx. 3.5–5 km from Al-Masjid al-Haram). During Hajj season when private vehicles are restricted, official state and public transit buses (Makkah Buses and SAPTCO shuttle routes) operate near Sidqi Street and Al-Aziziyah axes, connecting smoothly to Al-Masjid al-Haram terminals and Masha’ir.',
      },
    },
    {
      label: { ar: 'الموقع السكني في مكة', tr: 'Mekke Konaklama Lokasyonu', en: 'Makkah Housing Location' },
      text: {
        ar: 'شقق مفروشة نظيفة وجاهزة بالكامل في شارع صدقي / العزيزية (رباعية الأصل مع مرونة للعائلات الثنائية أو الثلاثية في نفس الشقة دون أي فرق في السعر)، مع توفر خيار فنادق للمجموعات التي ترغب بذلك برسوم إضافية تُحدد عند الاتفاق.',
        tr: 'Sıdkı Caddesi / Aziziye bölgesinde temiz ve tam hazır eşyalı daireler (aslen 4 kişilik olup 2 veya 3 kişilik aileler fiyat farkı olmadan aynı dairede kalabilir); isteyen gruplar için anlaşma sırasında belirlenen ek ücretle otel seçeneği mevcuttur.',
        en: 'Clean, fully ready furnished apartments in Sidqi Street / Al-Aziziyah (quad base with flexibility for 2- or 3-person families in the same apartment at no price difference), plus an optional hotel upgrade for groups at an additional fee agreed upon booking.',
      },
    },
    {
      label: { ar: 'التزام الشركة الكامل', tr: 'Şirketin Tam Taahhüdü', en: 'Full Company Commitment' },
      text: {
        ar: 'تتحمل الشركة المسؤولية التنظيمية والقانونية الكاملة تجاه العملاء طالما التزم العميل بتعليمات الشركة وشروطها.',
        tr: 'Müşteri şirketin talimatlarına ve şartlarına uyduğu sürece, şirket müşterilere karşı tüm organizasyonel ve yasal sorumluluğu üstlenir.',
        en: 'The company bears full organizational and legal responsibility toward clients as long as the client adheres to the company’s instructions and terms.',
      },
    },
  ],
};
