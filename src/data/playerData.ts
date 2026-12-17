export interface SeasonStatsSet {
  id: string;
  label: string;
  competition: string;
  period: string;
  matches: number;
  starts: number;
  minutes: number;
  goals: number;
  assists: number;
  rating: string;
  shotsOnTargetPct: string;
  goalConversionPct: string;
  minutesPerGoal: number;
  keyPasses: number;
  crossAccuracyPct: string;
  progressiveRuns: number;
  xG: string;
  xA: string;
}

export interface MatchRecord {
  id: string;
  date: string;
  competition: string;
  team: string;
  opponent: string;
  score: string;
  result: 'فوز' | 'تعادل' | 'خسارة';
  isHome: boolean;
  minutes: number;
  goals: number;
  assists: number;
  shotsOnTarget: number;
  keyPasses: number;
  rating: number;
  role: string;
  summary: string;
}

export interface CareerStage {
  id: string;
  period: string;
  team: string;
  role: string;
  league: string;
  matches: number;
  goals: number;
  assists: number;
  highlight: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  context: string;
  year: string;
}

export interface NewsArticle {
  id: string;
  index: string;
  source: string;
  date: string;
  referenceId?: string;
  title: string;
  subtitle: string;
  caption?: string;
  quote?: string;
  paragraphs: string[];
  hasPhoto?: boolean;
}

export interface TechnicalTrait {
  name: string;
  score: number;
  description: string;
}

export const PLAYER_INFO = {
  name: 'علي مثنى حسن',
  englishName: 'Ali Muthanna Hassan',
  club: 'نادي القوة الجوية',
  clubNickname: 'الصقور',
  league: 'دوري نجوم العراق',
  nationalTeam: 'المنتخب العراقي',
  nationalTeamNickname: 'أسود الرافدين',
  shirtNumber: 4,
  birthDate: '2 أبريل 2005',
  currentAge: 21,
  signingAge: 17,
  signingDate: '15 سبتمبر 2022',
  position: 'مهاجم (رأس حربة / متأخر)',
  primaryFoot: 'كلتا القدمين',
  youthClub: 'القوة الجوية (2020–2022)',
  imagePath: '/assets/aistudio/as_87761cf2.jpg',
  imageCaption:
    'علي مثنى حسن (بالقميص الأبيض رقم 4) خلال احتفاله بانتصار المنتخب العراقي أمام الجماهير.',
  totals: {
    matches: 50,
    goals: 23,
    assists: 14,
    goalContributions: 37,
    averageRating: '7.64',
  },
  socials: [
    {
      platform: 'Instagram',
      handle: '@v.35c',
      url: 'https://www.instagram.com/v.35c/',
    },
    {
      platform: 'TikTok',
      handle: '@ali.muthanna3',
      url: 'https://www.tiktok.com/@ali.muthanna3',
    },
  ],
};

export const SEASON_STATS: SeasonStatsSet[] = [
  {
    id: 'career',
    label: 'إجمالي المسيرة (الفريق الأول)',
    competition: 'جميع البطولات الرسمية',
    period: '2022 – 2026',
    matches: 50,
    starts: 42,
    minutes: 3780,
    goals: 23,
    assists: 14,
    rating: '7.64',
    shotsOnTargetPct: '58%',
    goalConversionPct: '24%',
    minutesPerGoal: 164,
    keyPasses: 68,
    crossAccuracyPct: '44%',
    progressiveRuns: 112,
    xG: '19.8',
    xA: '11.9',
  },
  {
    id: '2025-2026',
    label: 'موسم 2025–2026',
    competition: 'دوري نجوم العراق والكأس',
    period: '2025 – 2026',
    matches: 18,
    starts: 17,
    minutes: 1495,
    goals: 10,
    assists: 6,
    rating: '7.82',
    shotsOnTargetPct: '62%',
    goalConversionPct: '27%',
    minutesPerGoal: 149,
    keyPasses: 29,
    crossAccuracyPct: '47%',
    progressiveRuns: 46,
    xG: '8.4',
    xA: '4.9',
  },
  {
    id: '2024-2025',
    label: 'موسم 2024–2025',
    competition: 'دوري نجوم العراق (أفضل لاعب شاب)',
    period: '2024 – 2025',
    matches: 22,
    starts: 19,
    minutes: 1685,
    goals: 9,
    assists: 7,
    rating: '7.58',
    shotsOnTargetPct: '56%',
    goalConversionPct: '22%',
    minutesPerGoal: 187,
    keyPasses: 31,
    crossAccuracyPct: '43%',
    progressiveRuns: 49,
    xG: '8.1',
    xA: '5.6',
  },
  {
    id: 'iraq-nt',
    label: 'المنتخب العراقي',
    competition: 'التصفيات القارية والوديات الدولية',
    period: '2024 – 2026',
    matches: 10,
    starts: 6,
    minutes: 600,
    goals: 4,
    assists: 1,
    rating: '7.45',
    shotsOnTargetPct: '55%',
    goalConversionPct: '25%',
    minutesPerGoal: 150,
    keyPasses: 8,
    crossAccuracyPct: '40%',
    progressiveRuns: 17,
    xG: '3.3',
    xA: '1.4',
  },
];

export const TECHNICAL_TRAITS: TechnicalTrait[] = [
  {
    name: 'السرعة الانفجارية في المساحات الضيقة',
    score: 88,
    description: 'انطلاقة أولى حادة تمنحه أفضلية في كسر التكتلات الدفاعية.',
  },
  {
    name: 'الذكاء التموضعي داخل المنطقة',
    score: 86,
    description: 'قراءة مستمرة لمسار الكرة والاختباء بين قلبي الدفاع.',
  },
  {
    name: 'الإنهاء الدقيق بكلتا القدمين',
    score: 85,
    description: 'تنوع زوايا التسديد بالقدمين اليمنى واليسرى تحت الضغط.',
  },
  {
    name: 'التحول السريع من الدفاع إلى الهجوم',
    score: 84,
    description: 'استلام الكرة في أنصاف المساحات وقيادة الهجمات المرتدة.',
  },
  {
    name: 'إجادة التعامل مع الكرات العرضية',
    score: 80,
    description: 'توقيت مميز للارتقاء والتحرك نحو القائم القريب.',
  },
  {
    name: 'صناعة اللعب والتمريرات الحاسمة',
    score: 82,
    description: 'متصدر تمريرات القوة الجوية الحاسمة في عام 2025.',
  },
];

export const RECENT_MATCHES: MatchRecord[] = [
  {
    id: 'm1',
    date: '14 ديسمبر 2026',
    competition: 'دوري نجوم العراق',
    team: 'القوة الجوية',
    opponent: 'الزوراء',
    score: '2 – 1',
    result: 'فوز',
    isHome: true,
    minutes: 90,
    goals: 1,
    assists: 1,
    shotsOnTarget: 3,
    keyPasses: 4,
    rating: 8.7,
    role: 'مهاجم متأخر',
    summary: 'سجل هدف التعادل بتسديدة متقنة بالقدم اليسرى وصنع هدف الفوز في الدقائق الأخيرة.',
  },
  {
    id: 'm2',
    date: '06 ديسمبر 2026',
    competition: 'دوري نجوم العراق',
    team: 'القوة الجوية',
    opponent: 'أربيل',
    score: '3 – 0',
    result: 'فوز',
    isHome: false,
    minutes: 82,
    goals: 2,
    assists: 0,
    shotsOnTarget: 4,
    keyPasses: 2,
    rating: 8.9,
    role: 'رأس حربة صريح',
    summary: 'ثنائية حاسمة بعد استغلال الكرات العرضية والتحول الهجومي السريع.',
  },
  {
    id: 'm3',
    date: '25 نوفمبر 2026',
    competition: 'التصفيات القارية',
    team: 'العراق',
    opponent: 'عُمان',
    score: '2 – 0',
    result: 'فوز',
    isHome: true,
    minutes: 74,
    goals: 1,
    assists: 0,
    shotsOnTarget: 2,
    keyPasses: 2,
    rating: 7.9,
    role: 'مهاجم متأخر',
    summary: 'افتتح التسجيل بقميص أسود الرافدين رقم 4 بتحرك ذكي خلف خط الدفاع.',
  },
  {
    id: 'm4',
    date: '18 نوفمبر 2026',
    competition: 'دوري نجوم العراق',
    team: 'القوة الجوية',
    opponent: 'الشرطة',
    score: '1 – 1',
    result: 'تعادل',
    isHome: false,
    minutes: 90,
    goals: 0,
    assists: 1,
    shotsOnTarget: 1,
    keyPasses: 3,
    rating: 7.5,
    role: 'مهاجم متأخر',
    summary: 'صنع الهدف الوحيد بتمريرة بينية كسرت خط التسلل في الشوط الثاني.',
  },
  {
    id: 'm5',
    date: '09 نوفمبر 2026',
    competition: 'دوري نجوم العراق',
    team: 'القوة الجوية',
    opponent: 'الطلبة',
    score: '2 – 0',
    result: 'فوز',
    isHome: true,
    minutes: 86,
    goals: 1,
    assists: 0,
    shotsOnTarget: 3,
    keyPasses: 1,
    rating: 7.8,
    role: 'رأس حربة صريح',
    summary: 'حسم المواجهة بهدف من داخل منطقة الست ياردات بعد متابعة كرة عرضية.',
  },
  {
    id: 'm6',
    date: '28 أكتوبر 2026',
    competition: 'بطولة الكأس',
    team: 'القوة الجوية',
    opponent: 'الميناء',
    score: '4 – 1',
    result: 'فوز',
    isHome: true,
    minutes: 78,
    goals: 1,
    assists: 2,
    shotsOnTarget: 2,
    keyPasses: 5,
    rating: 8.6,
    role: 'مهاجم متأخر',
    summary: 'أداء هجومي متكامل أسهم خلاله في ثلاثة أهداف من أصل أربعة.',
  },
];

export const CAREER_TIMELINE: CareerStage[] = [
  {
    id: 'c1',
    period: 'سبتمبر 2022 – الآن',
    team: 'نادي القوة الجوية (الفريق الأول)',
    role: 'مهاجم (رأس حربة / متأخر) · القميص #4',
    league: 'دوري نجوم العراق',
    matches: 40,
    goals: 19,
    assists: 13,
    highlight: 'ثبّت أقدامه أساسياً في التشكيلة وتُوّج بجائزة أفضل لاعب شاب 2024–2025.',
  },
  {
    id: 'c2',
    period: 'نوفمبر 2024 – الآن',
    team: 'المنتخب العراقي الأول (أسود الرافدين)',
    role: 'مهاجم · القميص #4',
    league: 'التصفيات القارية والمباريات الدولية',
    matches: 10,
    goals: 4,
    assists: 1,
    highlight: 'تم استدعاؤه لقائمة المنتخب الأول بعد تألقه القاري والمحلي.',
  },
  {
    id: 'c3',
    period: '2021 – 2022',
    team: 'منتخبات العراق للفئات العمرية (الشباب والناشئين)',
    role: 'مهاجم صريح',
    league: 'بطولات الفئات العمرية',
    matches: 16,
    goals: 14,
    assists: 4,
    highlight: 'المركز الأول وحاصد لقب هداف البطولات الودية والرسمية.',
  },
  {
    id: 'c4',
    period: '2020 – سبتمبر 2022',
    team: 'الفئات السنية لنادي القوة الجوية',
    role: 'مهاجم',
    league: 'دوري الفئات السنية العراقي',
    matches: 34,
    goals: 28,
    assists: 9,
    highlight: 'صُعّد إلى الفريق الأول بعقد رسمي في 15 سبتمبر 2022 بسن 17 عاماً.',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'a1',
    title: 'أفضل لاعب شاب في الدوري العراقي الممتاز',
    context: 'رابطة دوري نجوم العراق · موسم 2024–2025',
    year: '2025',
  },
  {
    id: 'a2',
    title: 'متصدر تمريرات القوة الجوية الحاسمة',
    context: 'إحصائيات صناعة اللعب · شبكة الكرة العراقية',
    year: '2025',
  },
  {
    id: 'a3',
    title: 'بطولة الفئات العمرية للشباب والناشئين — المركز الأول',
    context: 'منتخب العراق للفئات العمرية',
    year: '2022',
  },
  {
    id: 'a4',
    title: 'هداف البطولات الودية والرسمية (الفئات السنية)',
    context: 'مشاركات المنتخب والنادي · 2021–2022',
    year: '2022',
  },
];

export const KOOORA_FEATURE_ARTICLE: NewsArticle = {
  id: 'kooora-736809',
  index: 'تقرير كووورة',
  source: 'كووورة (Kooora)',
  date: '15 سبتمبر 2022',
  referenceId: '#736809',
  title: 'القوة الجوية يضم ويثبّت موهبته الشابة علي مثنى حسن رسمياً بالقميص رقم 4',
  subtitle:
    'أعلن نادي القوة الجوية العراقي رسمياً تصعيد وتثبيت المهاجم الشاب علي مثنى حسن (17 عاماً) ضمن قائمة الفريق الأول بالقميص رقم 4، بعد تألقه اللافت مع منتخبات الفئات العمرية.',
  caption:
    'علي مثنى حسن (بالقميص الأبيض رقم 4) خلال احتفاله بانتصار المنتخب العراقي أمام الجماهير.',
  quote:
    '«يجمع علي مثنى حسن بين اللعب كرأس حربة صريح ومهاجم متأخر، ويتميز بالسرعة الانفجارية والذكاء التموضعي والإنهاء الدقيق بكلتا القدمين.»',
  hasPhoto: true,
  paragraphs: [
    'أتم نادي القوة الجوية العراقي، اليوم الخميس، إجراءات تثبيت وتصعيد مهاجمه الشاب علي مثنى حسن (17 عاماً) إلى صفوف الفريق الأول بعقد رسمي، ليرتدي القميص رقم 4 استعداداً لانطلاق منافسات الموسم الكروي الجديد 2022–2023.',
    'وجاءت خطوة إدارة «الصقور» بعد المستويات المميزة التي قدمها اللاعب المولود في 2 أبريل 2005 ضمن الفئات العمرية للنادي منذ انضمامه عام 2020، حيث لفت أنظار الجهاز الفني بقدرته العالية على اللعب كرأس حربة صريح أو كمهاجم متأخر.',
    'وتألق علي مثنى حسن مؤخراً رفقة منتخبات العراق للفئات العمرية (الشباب والناشئين)، متوجاً بالمركز الأول وحاصداً لقب هداف البطولة في عدة مشاركات ودية ورسمية، ليؤكد مكانته كأحد أبرز المواهب الهجومية الصاعدة في الكرة العراقية.',
    'ويتميز مهاجم القوة الجوية الجديد بالسرعة الانفجارية في المساحات الضيقة، والذكاء التموضعي، إضافة إلى دقته في التسديد بكلتا القدمين وإجادة التعامل مع الكرات العرضية والتحول السريع من الدفاع إلى الهجوم.',
  ],
};

export const RELATED_NEWS: NewsArticle[] = [
  {
    id: 'n1',
    index: '01',
    source: 'قنوات الكأس الرياضية (Alkass)',
    date: '17 ديسمبر 2026',
    referenceId: '#109378',
    title: 'علي مثنى حسن.. نجم القوة الجوية والمنتخب العراقي يواصل التألق بقميص «الصقور» وأسود الرافدين',
    subtitle:
      'تقرير موسع يرصد مسيرة المهاجم الشاب منذ تثبيته في القوة الجوية عام 2022 وحتى بلوغه 50 مباراة بـ 37 مساهمة تهديفية.',
    hasPhoto: true,
    quote:
      '«الرقم 4 في خط هجوم الصقور وأسود الرافدين لم يعد مجرد موهبة صاعدة، بل ركيزة حاسمة في التحولات الهجومية.»',
    paragraphs: [
      'يواصل علي مثنى حسن، مهاجم نادي القوة الجوية والمنتخب العراقي، تقديم مستويات لافتة خلال الموسم الحالي، بعدما وصل إلى 50 مباراة رسمية سجل خلالها 23 هدفاً وصنع 14 تمريرة حاسمة.',
      'ولفت التقرير إلى مرونة اللاعب التكتيكية بين مركزي رأس الحربة الصريح والمهاجم المتأخر، ما يمنح الجهاز الفني حلولاً متعددة في الاختراق من العمق أو استغلال الكرات العرضية.',
      'كما سلطت قنوات الكأس الضوء على حضوره الجماهيري المتنامي وتأثيره المباشر في مباريات القمة داخل دوري نجوم العراق واستحقاقات المنتخب العراقي.',
    ],
  },
  {
    id: 'n2',
    index: '02',
    source: 'AFC Football Report',
    date: '10 يناير 2026',
    title: 'Ali Muthanna Hassan: Iraq’s Versatile Forward Shining at Al-Quwa Al-Jawiya',
    subtitle:
      'تقرير قاري يسلط الضوء على تطور علي مثنى حسن التكتيكي ودوره في المنظومة الهجومية لنادي القوة الجوية.',
    paragraphs: [
      'أفرد تقرير الاتحاد الآسيوي مساحة تحليلية للمهاجم العراقي الشاب علي مثنى حسن، مشيراً إلى قدرته الفائقة على اللعب بكلتا القدمين والتحرك في أنصاف المساحات.',
      'وأوضح التقرير أن بلوغ اللاعب حاجز العشرين عاماً مع هذا الرصيد من المشاركات التنافسية يضعه ضمن أبرز الأسماء المرشحة للسطوع في الاستحقاقات القارية المقبلة.',
    ],
  },
  {
    id: 'n3',
    index: '03',
    source: 'شبكة الكرة العراقية',
    date: '12 ديسمبر 2025',
    title: 'إحصائيات صناعة اللعب: علي مثنى حسن يتصدر تمريرات القوة الجوية الحاسمة في 2025',
    subtitle:
      'قراءة رقمية تؤكد تفوق علي مثنى حسن في التمريرات المفتاحية وصناعة الفرص المحققة خلال عام 2025.',
    paragraphs: [
      'كشفت الأرقام الختامية لعام 2025 تصدر علي مثنى حسن لقائمة لاعبي القوة الجوية في التمريرات الحاسمة وصناعة الفرص من اللعب المفتوح.',
      'وجمع اللاعب بين حاسة التهديف داخل المنطقة والقدرة على التمرير الحاسم لزملائه عند سحب المدافعين نحو الأطراف.',
    ],
  },
  {
    id: 'n4',
    index: '04',
    source: 'رابطة دوري نجوم العراق',
    date: '29 مايو 2025',
    title: 'اختيار علي مثنى حسن أفضل لاعب شاب في الدوري العراقي الممتاز لموسم 2024-2025',
    subtitle:
      'تتويج رسمي لمهاجم القوة الجوية بعد موسم استثنائي ساهم فيه بـ 16 هدفاً بين التسجيل والصناعة.',
    paragraphs: [
      'أعلنت رابطة دوري نجوم العراق فوز مهاجم نادي القوة الجوية علي مثنى حسن بجائزة أفضل لاعب شاب لموسم 2024–2025 بتصويت المدربين والإعلاميين.',
      'وجاء التتويج تتويجاً لثبات مستواه طوال 22 مباراة خاضها في المسابقة المحلية.',
    ],
  },
  {
    id: 'n5',
    index: '05',
    source: 'وكالة الأنباء العراقية (واع)',
    date: '14 مارس 2025',
    title: 'علي مثنى حسن.. الموهبة الهجومية الصاعدة في صفوف الصقور',
    subtitle:
      'حوار صحفي ومراجعة لمحطات اللاعب منذ انضمامه لفئات القوة الجوية عام 2020 وحتى تمثيل الفريق الأول.',
    paragraphs: [
      'استعرضت وكالة الأنباء العراقية المسيرة المبكرة للمهاجم علي مثنى حسن، مؤكدة أن التزامه التدريبي سرع من دمجه مع الفريق الأول منذ عام 2022.',
      'وأشاد محللون فنيون بجرأته في المواجهات الفردية وفاعليته في التحول السريع من الدفاع إلى الهجوم.',
    ],
  },
  {
    id: 'n6',
    index: '06',
    source: 'الاتحاد العراقي لكرة القدم',
    date: '18 نوفمبر 2024',
    title: 'استدعاء علي مثنى حسن لقائمة أسود الرافدين استعداداً للتصفيات القارية',
    subtitle:
      'خطوة دولية بارزة بانضمام هداف الفئات العمرية السابق إلى معسكر المنتخب الوطني الأول.',
    paragraphs: [
      'ضم الجهاز الفني للمنتخب العراقي المهاجم علي مثنى حسن إلى القائمة الرسمية المستدعاة للاستحقاقات القارية.',
      'ويحمل اللاعب القميص رقم 4 مع المنتخب الوطني مواصلاً رحلته التي بدأت بالتألق في منتخبات الناشئين والشباب.',
    ],
  },
];
