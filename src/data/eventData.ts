export interface RoundPhase {
  id: 'invite' | 'explore' | 'distill';
  index: string;
  durationMinutes: number;
  durationLabel: string;
  title: string;
  subtitle: string;
  guidance: string;
  promptQuestion: string;
}

export interface StructureStep {
  number: string;
  title: string;
  description: string;
}

export interface RequestTypeOption {
  id: string;
  title: string;
  description: string;
  sampleQuestion: string;
}

export interface MentorGuideline {
  number: string;
  title: string;
  description: string;
}

export interface ScheduleBlock {
  id: string;
  clock: string;
  duration: string;
  title: string;
  description: string;
  isMainBlock?: boolean;
}

export const EVENT_META = {
  brand: 'אחד על אחד 2026',
  fullTitle: 'אחד על אחד | כנס הקונטקט הישראלי 2026',
  year: '2026',
  facilitatorLabel: 'מנחה',
  facilitatorName: 'נדב אלבה שרון',
  facilitatorFullLine: 'מנחה: נדב אלבה שרון',
  date: '20.12.2026',
  shortDate: '20.12',
  hours: '18:00–20:00',
  afterHoursNote: 'ולאחר מכן ג׳אם פתוח עד חצות',
  duration: 'שעתיים (5 סבבים של 20 דקות)',
  totalRounds: 5,
  roundMinutes: 20,
} as const;

export const EVENT_IMAGES = {
  heroDance: '/src/assets/images/hero_contact_dance_1797072081065.jpg',
  studioStillness: '/src/assets/images/studio_space_stillness_1797072082680.jpg',
  facilitatorMovement: '/assets/aistudio/image_881774e0.png',
} as const;

export const ESSENCE_COPY = {
  heading: 'אי של שקט, אינטימיות ומיקוד בלב הכנס',
  lead: 'אירוע "אחד על אחד" נועד ליצור אי של שקט, אינטימיות ומיקוד בלב הכנס. זהו מרחב בטוח ומזמין המאפשר לכל משתתף לפגוש מורה, רוקד מנוסה או מאפשר לזמן של הקשבה עמוקה.',
  body: 'בניגוד לרעש ולמורכבות של ג׳אם פתוח, כאן אנו מחדדים את המודעות התנועתית ומפנים קשב אל המתרחש בגוף. המפגש בנוי ממקטעים קצרים ומתחלפים המיועדים לשיחה, חקירה או ריקוד זוגי ממוקד.',
};

export const ROUND_PHASES: RoundPhase[] = [
  {
    id: 'invite',
    index: '01',
    durationMinutes: 5,
    durationLabel: '5 דקות',
    title: 'הזמנה והגדרת גבולות',
    subtitle: 'מה חוקרים יחד בסבב הזה?',
    guidance:
      'פתיחה מילולית שקטה ובהירה: המשתתף משתף בבקשה, בשאלה או בצורך הגופני, ושני הצדדים מסכימים על גבולות המגע, הקצב ומילות הביטחון.',
    promptQuestion: 'מה הייתי רוצה לחקור או לחוות ב-10 הדקות הקרובות?',
  },
  {
    id: 'explore',
    index: '02',
    durationMinutes: 10,
    durationLabel: '10 דקות',
    title: 'חקירה גופנית ומעוף משותף',
    subtitle: 'עבודה תנועתית ממוקדת והקשבה למשקל',
    guidance:
      'כניסה לתוך הריקוד או התרגול סביב השאלה שנבחרה. הקשב מופנה פנימה — אל כוח המשיכה, נקודת המגע, הנשימה וההיענות המשותפת במרחב.',
    promptQuestion: 'איך מרגיש הכובד שלך עכשיו, והיכן נוצר חופש תנועה?',
  },
  {
    id: 'distill',
    index: '03',
    durationMinutes: 5,
    durationLabel: '5 דקות',
    title: 'זיקוק ותובנה לסיום',
    subtitle: 'איסוף משותף ומעבר נקי לסבב הבא',
    guidance:
      'עצירה רכה, שיתוף הדדי במה שעלה בגוף ובמפגש, זיקוק תובנה אחת שאפשר לקחת הלאה אל הכנס, והודיה הדדית לפני צליל הקערה הטיבטית.',
    promptQuestion: 'מהי תחושה אחת או תובנה אחת שנשארת איתי מהמפגש הזה?',
  },
];

export const STRUCTURE_STEPS: StructureStep[] = [
  {
    number: '01',
    title: 'המאפשרים בעמדות קבועות',
    description: 'במרחב פזורים מורים ורוקדים מנוסים בעמדות קבועות, ממתינים לכל סבב בנוכחות שקטה ופתוחה.',
  },
  {
    number: '02',
    title: 'בחירה חופשית עם צלצול הפעמון',
    description: 'עם צלצול הפעמון, אתם בוחרים מאפשר שנעים ומסקרן לכם לפנות אליו לסבב הקרוב.',
  },
  {
    number: '03',
    title: 'מפגש ממוקד של 20 דקות',
    description: 'עבודה אינטימית ומדויקת המחולקת לשלושה מקטעים: 5 דקות הזמנה, 10 דקות חקירה גופנית, 5 דקות זיקוק.',
  },
  {
    number: '04',
    title: 'מעברים זורמים בין סבבים',
    description: 'בסיום כל סבב המשתתפים זזים והמאפשרים נשארים בעמדתם. ניתן לבחור מאפשר חדש או לחזור לאותו אחד.',
  },
];

export const PARTICIPANT_REQUEST_TYPES: RequestTypeOption[] = [
  {
    id: 'tabula-rasa',
    title: 'מפגש "טבולה רסה"',
    description: 'ריקוד פשוט, בלי נושא מוגדר מראש — לתת לגוף לדבר ולגלות מה נוצר ברגע.',
    sampleQuestion: 'אני רוצה לפתוח בריקוד שקט בלי נושא מוגדר ולהקשיב למה שיעלה במגע.',
  },
  {
    id: 'technical',
    title: 'חקירה טכנית',
    description: 'שאלה ספציפית מעולם הקונטקט — עבודה על ציר, משקל, נפילה או נקודת גלגול.',
    sampleQuestion: 'איך לשמור על סנטר יציב ונושם בזמן הישענות והעברת משקל?',
  },
  {
    id: 'reflective',
    title: 'דיון רפלקטיבי',
    description: 'שיחה כנה וצלולה על חוויה מהכנס, קושי שעלה בג׳אם או תובנה שרוצים לפרק יחד.',
    sampleQuestion: 'אשמח לדבר על רגע מהכנס שבו איבדתי קשב לעצמי ולבדוק איך חוזרים לעוגן.',
  },
  {
    id: 'personal',
    title: 'בקשה אישית',
    description: 'התמודדות עם פחד, סקרנות תנועתית, שמירה על גבול או צורך ספציפי של הגוף.',
    sampleQuestion: 'אני רוצה לתרגל כניסה איטית לקרקע ולבדוק מה מרגיש בטוח ונוח עבורי.',
  },
];

export const PARTICIPANT_HIGHLIGHTS = [
  {
    title: 'תקשורת פתוחה ומעודדת',
    description: 'עודדו את המאפשר לשתף אתכם במה שהוא רואה ומרגיש בתנועה — השקיפות בונה אמון ולמידה.',
  },
  {
    title: 'בטיחות ומילות ביטחון',
    description: 'הכינו מראש מילות ביטחון ברורות ("עצור!", "פיקאצ׳ו" או כל מילה שמרגישה לכם טבעית). היכולת לומר "לא" היא הבסיס ליכולת לומר "כן".',
  },
];

export const MENTOR_GUIDELINES: MentorGuideline[] = [
  {
    number: '01',
    title: 'הכנה ועוגנים פנימיים',
    description: 'בואו עם עוגנים פנימיים ברורים שמזינים את ההקשבה שלכם (למשל: תנועה ספירלית, Rolling Point או עבודת כובד).',
  },
  {
    number: '02',
    title: 'מיקוד לשאלה אחת',
    description: 'עזרו למשתתף לזקק שאלה אחת ברורה וברת-יישום ל-10 דקות של חקירה משותפת.',
  },
  {
    number: '03',
    title: 'הובלה והפניית קשב פנימה',
    description: 'כוונו את הקשב אל התחושה החיה בגוף ("איך מרגיש הכובד שלך עכשיו?").',
  },
  {
    number: '04',
    title: 'אתיקה ושקיפות מלאה',
    description: 'היו ערים ליחסי הכוח (Power Imbalance) הטבעיים בתפקיד המנטור ופעלו בשקיפות, בהירות ורגישות מלאה.',
  },
  {
    number: '05',
    title: 'הקשבה לעצמכם',
    description: 'היו במקום נוח ומאוזן עבורכם, שמרו על הגבולות שלכם ואמרו "לא" כשמרגיש לכם נכון.',
  },
];

export const SCHEDULE_BLOCKS: ScheduleBlock[] = [
  {
    id: 'tuning-in',
    clock: '18:00–18:15',
    duration: '15 דקות',
    title: 'פתיחה, התכווננות וחימום תפיסתי (Tuning In)',
    description: 'התכנסות במרחב עם נדב אלבה שרון, כיוונון הנשימה, היכרות עם מבנה הסבבים והגדרת מרחב בטוח.',
  },
  {
    id: 'rounds',
    clock: '18:15–19:55',
    duration: '100 דקות',
    title: '5 סבבי עבודה של אחד על אחד',
    description: 'חמישה סבבים רציפים של 20 דקות (5 דק׳ הזמנה · 10 דק׳ חקירה · 5 דק׳ זיקוק), עם מעבר פתוח בין עמדות המאפשרים.',
    isMainBlock: true,
  },
  {
    id: 'cool-down',
    clock: '19:55–20:00',
    duration: '5 דקות',
    title: 'סיום והתאוששות (Cool Down)',
    description: 'סגירה משותפת ורכה של האירוע, הטמעת החוויות ומעבר טבעי אל הג׳אם הפתוח.',
  },
  {
    id: 'open-jam',
    clock: '20:00–00:00',
    duration: '4 שעות',
    title: 'ג׳אם קונטקט פתוח עד חצות',
    description: 'המרחב נפתח לריקוד חופשי וקהילתי בהמשך ישיר לאיכות ההקשבה שנבנתה ב"אחד על אחד".',
  },
];

export const ROUND_CLOCK_SLOTS = [
  { round: 1, range: '18:15–18:35' },
  { round: 2, range: '18:35–18:55' },
  { round: 3, range: '18:55–19:15' },
  { round: 4, range: '19:15–19:35' },
  { round: 5, range: '19:35–19:55' },
];

export const FACILITATOR_BIO = {
  name: 'נדב אלבה שרון',
  role: 'מנחה אירוע אחד על אחד · כנס הקונטקט הישראלי 2026',
  summary:
    'רקדן, יוצר, אמן כוח משיכה ומורה לקונטקט אימפרוביזציה. מייסד מיזם "ליפול לאיזון" לסדנאות תנועה וקונטקט, החוקר את המפגש בין שיווי משקל, נפילה, הקשבה עמוקה ודיאלוג גופני מדויק.',
  focusNote:
    'בהנחייתו של נדב, אירוע "אחד על אחד" 2026 שם דגש על חקירה סקרנית של כובד ותמיכה, שקיפות בין שותפים, ויצירת מרחב שבו כל שאלה תנועתית מקבלת זמן ונשימה.',
};

export const LEARNING_COMPANION = {
  url: 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/',
  name: 'EYE-on-CI',
  focusStatement:
    'היכולת למצוא עוגן פנימי, נינוחות ושקט בתוך המגע והתנועה, כך שהגוף נחווה כבית בטוח גם בתוך אי-ודאות.',
  footerInvite: 'רוצים להמשיך להעמיק את התרגול? המשיכו עם מלווה הלמידה האישי לקונטקט אימפרוביזציה',
} as const;
