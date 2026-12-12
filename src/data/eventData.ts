export type Locale = 'he' | 'en';

export type ScreenId =
  | 'cover'
  | 'essence'
  | 'rounds'
  | 'participants'
  | 'mentors'
  | 'facilitator'
  | 'schedule';

export interface RoundPhase {
  id: 'invite' | 'explore' | 'distill';
  index: string;
  durationMinutes: number;
  durationLabel: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  guidance: string;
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
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface MentorGuideline {
  number: string;
  title: string;
  description: string;
}

export interface TimelineSlot {
  time: string;
  clock: string;
  desc: string;
}

export interface FullDayScheduleItem {
  clock: string;
  title: string;
  details?: string[];
  isCurrentEvent?: boolean;
}

export interface LocaleContent {
  meta: {
    pageTitle: string;
    brand: string;
    fullTitle: string;
    year: string;
    facilitatorName: string;
    facilitatorFullLine: string;
    shortDate: string;
    hours: string;
    todayPrefix: string;
    dateLabel: string;
    hoursSuffix: string;
    venue: string;
    durationLine: string;
    totalRounds: number;
  };
  nav: {
    ariaLabel: string;
    mobileTabAriaLabel: string;
    scheduleCta: string;
    switchLangLabel: string;
    switchLangAria: string;
    screens: { id: ScreenId; label: string }[];
  };
  cover: {
    title: string;
    facilitatorAlt: string;
    facilitatorLinkHint: string;
    startCta: string;
    fullScheduleCta: string;
  };
  essence: {
    kicker: string;
    heading: string;
    leadBefore: string;
    leadHighlight: string;
    leadAfter: string;
    body: string;
  };
  rounds: {
    kicker: string;
    heading: string;
    tabAnatomy: string;
    tabFlow: string;
    phases: RoundPhase[];
    steps: StructureStep[];
  };
  participants: {
    kicker: string;
    heading: string;
    intro: string;
    tabRequests: string;
    tabSafety: string;
    requests: RequestTypeOption[];
    highlights: HighlightItem[];
  };
  mentors: {
    kicker: string;
    heading: string;
    intro: string;
    guidelines: MentorGuideline[];
  };
  facilitator: {
    kicker: string;
    name: string;
    imageAlt: string;
    summary: string;
    tagsLine: string;
  };
  schedule: {
    kicker: string;
    heading: string;
    tabTimeline: string;
    tabTimer: string;
    timeline: TimelineSlot[];
    afterNote: string;
    fullDayButtonShow: string;
    fullDayButtonHide: string;
    fullDayHeading: string;
    fullDayVenue: string;
    fullDayItems: FullDayScheduleItem[];
  };
  timer: {
    roundGroupAria: string;
    roundPrefix: string;
    bowlButton: string;
    muteAria: string;
    unmuteAria: string;
    playButton: string;
    pauseButton: string;
    nextPhaseButton: string;
    resetButton: string;
    gongRuleNote: string;
    roundTotalLeftLabel: string;
    alertRoundStart: string;
    alertPhaseSilent: string;
    alertRoundEnd: string;
    visualOnlyTag: string;
    gongPlayedTag: string;
  };
  companion: {
    url: string;
    name: string;
    focusStatement: string;
    footerInvite: string;
  };
  association: {
    url: string;
    label: string;
  };
  stepper: {
    prevFallback: string;
    nextFallback: string;
  };
}

export const EVENT_IMAGES = {
  facilitatorPortrait: `${import.meta.env.BASE_URL}assets/aistudio/image_881774e0.png`,
} as const;

export function isEventDayToday(now: Date = new Date()): boolean {
  return now.getFullYear() === 2026 && now.getMonth() === 11 && now.getDate() === 12;
}

export const CONTENT: Record<Locale, LocaleContent> = {
  he: {
    meta: {
      pageTitle: 'אחד על אחד | כנס הקונטקט הישראלי 2026',
      brand: 'אחד על אחד 2026',
      fullTitle: 'אחד על אחד | כנס הקונטקט הישראלי 2026',
      year: '2026',
      facilitatorName: 'נדב אלבה שרון',
      facilitatorFullLine: 'מנחה: נדב אלבה שרון',
      shortDate: '12/12',
      hours: '18:00–20:00',
      todayPrefix: 'היום',
      dateLabel: 'שבת ה12 בדצמבר',
      hoursSuffix: 'בית דני · 18:00–20:00 (ואחריו ג׳אם וסיום הכנס עד 22:30)',
      venue: 'בית דני',
      durationLine: 'משך: שעתיים (5 סבבים של 15 דקות)',
      totalRounds: 5,
    },
    nav: {
      ariaLabel: 'ניווט בין מסכי המדריך',
      mobileTabAriaLabel: 'בחירת מסך',
      scheduleCta: 'לו״ז וטיימר',
      switchLangLabel: 'EN',
      switchLangAria: 'Switch language to English',
      screens: [
        { id: 'cover', label: 'פתיחה' },
        { id: 'essence', label: 'מהות' },
        { id: 'rounds', label: 'סבבים' },
        { id: 'participants', label: 'משתתפים' },
        { id: 'mentors', label: 'מאפשרים' },
        { id: 'facilitator', label: 'מנחה' },
        { id: 'schedule', label: 'לו״ז' },
      ],
    },
    cover: {
      title: 'אחד על אחד | כנס הקונטקט הישראלי 2026',
      facilitatorAlt: 'נדב אלבה שרון — מנחה אירוע אחד על אחד',
      facilitatorLinkHint: 'לפרופיל המנחה',
      startCta: 'כניסה למדריך',
      fullScheduleCta: 'לו״ז מלא — שבת 12/12',
    },
    essence: {
      kicker: '01 · מהות האירוע',
      heading: 'מרחב אינטימי בתוך הכנס',
      leadBefore:
        'אירוע ״אחד על אחד״ נועד ליצור אי של שקט, אינטימיות ומיקוד בלב הכנס. זהו מרחב בטוח ומזמין המאפשר לכל משתתף לפגוש מורה, רוקד מנוסה או מאפשר לזמן של ',
      leadHighlight: 'הקשבה עמוקה',
      leadAfter: '.',
      body: 'בניגוד לרעש ולמורכבות של ג׳אם פתוח, כאן אנו מחדדים את המודעות התנועתית ומפנים קשב אל המתרחש בגוף. המפגש בנוי ממקטעים קצרים ומתחלפים המיועדים לשיחה, חקירה או ריקוד זוגי ממוקד.',
    },
    rounds: {
      kicker: '02 · מבנה הסבבים',
      heading: 'איך זה עובד?',
      tabAnatomy: 'מבנה המפגש (15 דק׳)',
      tabFlow: 'התנהלות במרחב',
      phases: [
        {
          id: 'invite',
          index: '01',
          durationMinutes: 3,
          durationLabel: '3 דקות',
          shortLabel: 'הזמנה',
          title: 'הזמנה והגדרת גבולות',
          subtitle: 'מה חוקרים יחד בסבב הזה?',
          guidance:
            'פתיחה מילולית שקטה ובהירה: המשתתף משתף בבקשה, בשאלה או בצורך הגופני, ושני הצדדים מסכימים על גבולות המגע, הקצב ומילות הביטחון.',
        },
        {
          id: 'explore',
          index: '02',
          durationMinutes: 9,
          durationLabel: '9 דקות',
          shortLabel: 'חקירה',
          title: 'חקירה גופנית ומעוף משותף',
          subtitle: 'עבודה תנועתית ממוקדת והקשבה למשקל',
          guidance:
            'כניסה לתוך הריקוד או התרגול סביב השאלה שנבחרה. הקשב מופנה פנימה — אל כוח המשיכה, נקודת המגע, הנשימה וההיענות המשותפת במרחב.',
        },
        {
          id: 'distill',
          index: '03',
          durationMinutes: 3,
          durationLabel: '3 דקות',
          shortLabel: 'זיקוק',
          title: 'זיקוק ותובנה לסיום',
          subtitle: 'איסוף משותף ומעבר נקי לסבב הבא',
          guidance:
            'עצירה רכה, שיתוף הדדי במה שעלה בגוף ובמפגש, זיקוק תובנה אחת שאפשר לקחת הלאה אל הכנס, והודיה הדדית לפני צליל הגונג לסיום הסבב.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'המאפשרים בעמדות קבועות',
          description:
            'במרחב פזורים מורים ורוקדים מנוסים בעמדות קבועות, ממתינים לכל סבב בנוכחות שקטה ופתוחה.',
        },
        {
          number: '02',
          title: 'בחירה חופשית עם צליל הגונג',
          description:
            'עם צליל הקערה הטיבטית בתחילת הסבב, אתם בוחרים מאפשר שנעים ומסקרן לכם לפנות אליו לסבב הקרוב.',
        },
        {
          number: '03',
          title: 'מפגש ממוקד של 15 דקות',
          description:
            'עבודה אינטימית ומדויקת המחולקת לשלושה מקטעים: 3 דקות הזמנה, 9 דקות חקירה גופנית, 3 דקות זיקוק (גונג בתחילת ובסוף הסבב, והתראה חזותית בלבד בין השלבים).',
        },
        {
          number: '04',
          title: 'מעברים זורמים בין סבבים',
          description:
            'בסיום כל סבב המשתתפים זזים והמאפשרים נשארים בעמדתם. ניתן לבחור מאפשר חדש או לחזור לאותו אחד.',
        },
      ],
    },
    participants: {
      kicker: '03 · למשתתפים',
      heading: 'היו ״סוכני מחקר עצמאיים״',
      intro: 'זה הזמן שלכם לקחת אחריות על המסע האישי. הגיעו מוכנים ומכוונים (Tuned In).',
      tabRequests: 'מה אפשר לבקש?',
      tabSafety: 'תקשורת ובטיחות',
      requests: [
        {
          id: 'tabula-rasa',
          title: 'מפגש ״טבולה רסה״',
          description: 'ריקוד פשוט, בלי נושא מוגדר מראש — לתת לגוף לדבר ולגלות מה נוצר ברגע.',
        },
        {
          id: 'technical',
          title: 'חקירה טכנית',
          description: 'שאלה ספציפית (למשל: ״איך לשמור על סנטר בהישענות?״).',
        },
        {
          id: 'reflective',
          title: 'דיון רפלקטיבי',
          description: 'שיחה על חוויה מהכנס, קושי שעלה בג׳אם או תובנה שרוצים לברר יחד.',
        },
        {
          id: 'personal',
          title: 'בקשה אישית',
          description: 'התמודדות עם פחד, סקרנות או צורך ספציפי של הגוף.',
        },
      ],
      highlights: [
        {
          title: 'תקשורת פתוחה ומעודדת',
          description:
            'עודדו את המאפשר לשתף אתכם במה שהוא רואה ומרגיש בתנועה — השקיפות בונה אמון ולמידה.',
        },
        {
          title: 'בטיחות ומילות ביטחון',
          description:
            'הכינו מילות ביטחון (״עצור!״, ״פיקאצ׳ו״). היכולת לומר ״לא״ היא הבסיס ליכולת לומר ״כן״.',
        },
      ],
    },
    mentors: {
      kicker: '04 · למאפשרים (מנטורים)',
      heading: 'הקשבה, שקיפות וגבולות',
      intro: 'תפקידכם להאיר נתיב אישי לרוקד, תוך שמירה על גבולות ברורים.',
      guidelines: [
        {
          number: '01',
          title: 'הכנה ועוגנים פנימיים',
          description: 'בואו עם עוגנים פנימיים (למשל: תנועה ספירלית, Rolling Point).',
        },
        {
          number: '02',
          title: 'מיקוד לשאלה אחת',
          description: 'עזרו למשתתף לזקק שאלה אחת ליישום ב-9 דקות החקירה.',
        },
        {
          number: '03',
          title: 'הובלה והפניית קשב פנימה',
          description: 'כוונו את הקשב פנימה (״איך מרגיש הכובד שלך עכשיו?״).',
        },
        {
          number: '04',
          title: 'אתיקה ושקיפות מלאה',
          description: 'היו ערים ליחסי הכוח (Power Imbalance) ופעלו בשקיפות מלאה.',
        },
        {
          number: '05',
          title: 'היו קשובים לעצמכם',
          description: 'היו במקום נוח לכם, אמרו ״לא״ כשמרגיש לכם נכון.',
        },
      ],
    },
    facilitator: {
      kicker: '05 · מנחה האירוע',
      name: 'נדב אלבה שרון',
      imageAlt: 'נדב אלבה שרון — מנחה אירוע אחד על אחד בכנס הקונטקט 2026',
      summary:
        'רקדן, יוצר, אמן כוח משיכה ומורה לקונטקט אימפרוביזציה. מייסד מיזם ״ליפול לאיזון״ לסדנאות תנועה וקונטקט, החוקר את המפגש בין שיווי משקל, נפילה, הקשבה עמוקה ודיאלוג גופני מדויק.',
      tagsLine: 'קונטקט אימפרוביזציה · עבודת כוח משיכה · ליפול לאיזון',
    },
    schedule: {
      kicker: '06 · שבת 12/12 · בית דני · 18:00–20:00',
      heading: 'לו״ז האירוע המלא',
      tabTimeline: 'לוח זמנים',
      tabTimer: 'טיימר סבבים',
      timeline: [
        {
          time: '15 דקות',
          clock: '18:00–18:15',
          desc: 'פתיחה, התכווננות וחימום תפיסתי (Tuning In).',
        },
        {
          time: '100 דקות',
          clock: '18:15–19:55',
          desc: '5 סבבי עבודה (15 דקות כל סבב + מעברים בין הסבבים).',
        },
        {
          time: '5 דקות',
          clock: '19:55–20:00',
          desc: 'סיום והתאוששות (Cool Down) – מעבר רך לג׳אם ולסיום אירועי הכנס (20:00–22:30).',
        },
      ],
      afterNote: 'מנחה: נדב אלבה שרון · בית דני · ג׳אם וסיום הכנס 20:00–22:30',
      fullDayButtonShow: 'לו״ז מלא — שבת 12/12 (בית דני)',
      fullDayButtonHide: 'הסתרת הלו״ז המלא של יום שבת',
      fullDayHeading: 'שבת 12/12 · בית דני',
      fullDayVenue: 'לוח הזמנים המלא ליום שבת בכנס הקונטקט',
      fullDayItems: [
        {
          clock: '10:00–14:00',
          title: 'אינטנסיבים',
          details: ['בום גון לי ותומר נבות', 'אנג׳ליקה דוני'],
        },
        {
          clock: '16:00–18:00',
          title: 'שיעורים',
          details: ['טלי זבילביץ / ורדי צח / אורי דיקר'],
        },
        {
          clock: '18:00–20:00',
          title: 'אחד על אחד',
          details: ['מנחה: נדב אלבה שרון'],
          isCurrentEvent: true,
        },
        {
          clock: '18:00–20:00',
          title: 'The ___ Between Us',
          details: ['הקרנת סרט של היוצרת מעיין ריטר + שיחה'],
        },
        {
          clock: '20:00–22:30',
          title: 'ג׳אם וסיום אירועי הכנס',
          details: ['מוזיקאי: אלדר ברוך'],
        },
      ],
    },
    timer: {
      roundGroupAria: 'בחירת סבב',
      roundPrefix: 'סבב',
      bowlButton: 'גונג קערה טיבטית',
      muteAria: 'השתקת צליל גונג',
      unmuteAria: 'הפעלת צליל גונג',
      playButton: 'הפעלת סבב',
      pauseButton: 'השהיה',
      nextPhaseButton: 'שלב הבא',
      resetButton: 'איפוס',
      gongRuleNote: 'גונג בתחילת ובסוף סבב (15 דק׳) · התראה חזותית בלבד בין שלבים',
      roundTotalLeftLabel: 'נותר בסבב (15 דק׳)',
      alertRoundStart: 'תחילת סבב',
      alertPhaseSilent: 'מעבר שלב',
      alertRoundEnd: 'סיום סבב',
      visualOnlyTag: 'התראה חזותית בלבד · ללא צליל',
      gongPlayedTag: 'צליל גונג',
    },
    companion: {
      url: 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/',
      name: 'EYE-on-CI',
      focusStatement:
        'היכולת למצוא עוגן פנימי, נינוחות ושקט בתוך המגע והתנועה, כך שהגוף נחווה כבית בטוח גם בתוך אי-ודאות.',
      footerInvite: 'רוצים להמשיך להעמיק את התרגול? המשיכו עם מלווה הלמידה האישי לקונטקט אימפרוביזציה',
    },
    association: {
      url: 'https://www.contactil.org/',
      label: 'עמותת הקונטקט הישראלית · contactil.org',
    },
    stepper: {
      prevFallback: 'הקודם',
      nextFallback: 'הבא',
    },
  },

  en: {
    meta: {
      pageTitle: 'One on One | Israeli Contact Conference 2026',
      brand: 'One on One 2026',
      fullTitle: 'One on One | Israeli Contact Conference 2026',
      year: '2026',
      facilitatorName: 'Nadav Alba Sharon',
      facilitatorFullLine: 'Facilitator: Nadav Alba Sharon',
      shortDate: '12/12',
      hours: '18:00–20:00',
      todayPrefix: 'Today',
      dateLabel: 'Saturday, December 12',
      hoursSuffix: 'Beit Dani · 18:00–20:00 (followed by Closing Jam until 22:30)',
      venue: 'Beit Dani',
      durationLine: 'Duration: 2 hours (5 rounds of 15 minutes)',
      totalRounds: 5,
    },
    nav: {
      ariaLabel: 'Guide screen navigation',
      mobileTabAriaLabel: 'Select screen',
      scheduleCta: 'Schedule & Timer',
      switchLangLabel: 'עברית',
      switchLangAria: 'החלפת שפה לעברית',
      screens: [
        { id: 'cover', label: 'Home' },
        { id: 'essence', label: 'Essence' },
        { id: 'rounds', label: 'Rounds' },
        { id: 'participants', label: 'Participants' },
        { id: 'mentors', label: 'Mentors' },
        { id: 'facilitator', label: 'Host' },
        { id: 'schedule', label: 'Schedule' },
      ],
    },
    cover: {
      title: 'One on One | Israeli Contact Conference 2026',
      facilitatorAlt: 'Nadav Alba Sharon — One on One Facilitator',
      facilitatorLinkHint: 'Meet the facilitator',
      startCta: 'Enter the Guide',
      fullScheduleCta: 'Full Schedule — Sat 12/12',
    },
    essence: {
      kicker: '01 · Event Essence',
      heading: 'An Intimate Space Inside the Conference',
      leadBefore:
        'The "One on One" event creates an island of stillness, intimacy, and focus at the heart of the conference. It is a safe, welcoming space where each participant can meet a teacher, experienced dancer, or facilitator for dedicated ',
      leadHighlight: 'deep listening',
      leadAfter: '.',
      body: 'In contrast to the energy and complexity of an open jam, here we sharpen somatic awareness and bring attention to what is unfolding in the body. The evening consists of short, rotating sessions for dialogue, focused inquiry, or duet dancing.',
    },
    rounds: {
      kicker: '02 · Round Structure',
      heading: 'How Does It Work?',
      tabAnatomy: 'Session Flow (15 min)',
      tabFlow: 'Space Flow',
      phases: [
        {
          id: 'invite',
          index: '01',
          durationMinutes: 3,
          durationLabel: '3 min',
          shortLabel: 'Invite',
          title: 'Invitation & Boundaries',
          subtitle: 'What are we exploring together in this round?',
          guidance:
            'A calm, clear verbal opening: the participant shares a request, question, or physical need, and both partners agree on touch boundaries, pace, and safety words.',
        },
        {
          id: 'explore',
          index: '02',
          durationMinutes: 9,
          durationLabel: '9 min',
          shortLabel: 'Explore',
          title: 'Physical Inquiry & Shared Flight',
          subtitle: 'Focused movement practice and listening to weight',
          guidance:
            'Stepping into the dance or exploration around the chosen inquiry. Attention turns inward — toward gravity, the point of contact, breath, and mutual responsiveness.',
        },
        {
          id: 'distill',
          index: '03',
          durationMinutes: 3,
          durationLabel: '3 min',
          shortLabel: 'Distill',
          title: 'Distillation & Closing Insight',
          subtitle: 'Gathering together before transitioning cleanly',
          guidance:
            'A gentle pause to share what arose in the body and duet, distill one clear insight to carry forward, and offer gratitude before the closing gong sounds.',
        },
      ],
      steps: [
        {
          number: '01',
          title: 'Facilitators at Fixed Stations',
          description:
            'Teachers and experienced dancers are positioned around the room at fixed stations, waiting in quiet, open presence.',
        },
        {
          number: '02',
          title: 'Free Choice at the Opening Gong',
          description:
            'When the Tibetan bowl gong sounds at the start of the round, choose a facilitator you feel drawn to approach.',
        },
        {
          number: '03',
          title: 'Focused 15-Minute Session',
          description:
            'An intimate, structured encounter divided into three stages: 3 min invitation, 9 min physical inquiry, and 3 min distillation (gong at round start and end, visual cue only between stages).',
        },
        {
          number: '04',
          title: 'Fluid Transitions Between Rounds',
          description:
            'At the end of each round, participants rotate while facilitators remain in place. You may choose a new facilitator or return to the same one.',
        },
      ],
    },
    participants: {
      kicker: '03 · For Participants',
      heading: 'Be Independent Research Agents',
      intro: 'This is your moment to take ownership of your personal journey. Arrive ready and tuned in.',
      tabRequests: 'What Can You Ask?',
      tabSafety: 'Communication & Safety',
      requests: [
        {
          id: 'tabula-rasa',
          title: '"Tabula Rasa" Session',
          description: 'A simple dance with no preset theme — letting the body speak and discovering what emerges.',
        },
        {
          id: 'technical',
          title: 'Technical Inquiry',
          description: 'A concrete movement question (for example: "How do I keep my center while leaning?").',
        },
        {
          id: 'reflective',
          title: 'Reflective Dialogue',
          description: 'An open conversation about a conference experience, a challenge in the jam, or a fresh insight.',
        },
        {
          id: 'personal',
          title: 'Personal Request',
          description: 'Working with a fear, curiosity, boundary, or a specific physical need.',
        },
      ],
      highlights: [
        {
          title: 'Open Communication',
          description:
            'Encourage your facilitator to share what they notice and sense in your movement — transparency builds trust and learning.',
        },
        {
          title: 'Safety & Safety Words',
          description:
            'Prepare clear safety words ("Stop!", "Pikachu"). The ability to say "no" is the foundation for being able to say "yes".',
        },
      ],
    },
    mentors: {
      kicker: '04 · For Facilitators (Mentors)',
      heading: 'Listening, Transparency & Boundaries',
      intro: 'Your role is to illuminate a personal pathway for the dancer while holding clear boundaries.',
      guidelines: [
        {
          number: '01',
          title: 'Preparation & Inner Anchors',
          description: 'Arrive with clear internal anchors (such as spiral movement or the Rolling Point).',
        },
        {
          number: '02',
          title: 'Focus on One Question',
          description: 'Help the participant distill one clear, actionable inquiry for the 9-minute exploration.',
        },
        {
          number: '03',
          title: 'Guiding Attention Inward',
          description: 'Direct awareness into lived bodily sensation ("How does your weight feel right now?").',
        },
        {
          number: '04',
          title: 'Ethics & Full Transparency',
          description: 'Stay mindful of natural power imbalance in the mentor role and act with complete transparency.',
        },
        {
          number: '05',
          title: 'Listen to Yourself',
          description: 'Stay grounded in your own comfort, honor your boundaries, and say "no" whenever it feels right.',
        },
      ],
    },
    facilitator: {
      kicker: '05 · Event Facilitator',
      name: 'Nadav Alba Sharon',
      imageAlt: 'Nadav Alba Sharon — One on One Facilitator at Israeli Contact Conference 2026',
      summary:
        'Dancer, creator, gravity artist, and Contact Improvisation teacher. Founder of "Falling to Balance", exploring the intersection of equilibrium, falling, deep listening, and precise somatic dialogue.',
      tagsLine: 'Contact Improvisation · Gravity & Balance · Falling to Balance',
    },
    schedule: {
      kicker: '06 · Saturday 12/12 · Beit Dani · 18:00–20:00',
      heading: 'Full Event Schedule',
      tabTimeline: 'Timeline',
      tabTimer: 'Round Timer',
      timeline: [
        {
          time: '15 min',
          clock: '18:00–18:15',
          desc: 'Opening, arrival, and perceptual warm-up (Tuning In).',
        },
        {
          time: '100 min',
          clock: '18:15–19:55',
          desc: '5 working rounds (15 minutes per round + transitions between rounds).',
        },
        {
          time: '5 min',
          clock: '19:55–20:00',
          desc: 'Closing & Cool Down — soft transition into the Closing Jam (20:00–22:30).',
        },
      ],
      afterNote: 'Facilitator: Nadav Alba Sharon · Beit Dani · Closing Jam 20:00–22:30',
      fullDayButtonShow: 'Full Day Schedule — Sat 12/12 (Beit Dani)',
      fullDayButtonHide: 'Hide Full Saturday Schedule',
      fullDayHeading: 'Saturday 12/12 · Beit Dani',
      fullDayVenue: 'Complete Saturday Program — Contact Conference',
      fullDayItems: [
        {
          clock: '10:00–14:00',
          title: 'Intensives',
          details: ['Bum Geun Lee & Tomer Navot', 'Angelica Doniy'],
        },
        {
          clock: '16:00–18:00',
          title: 'Classes',
          details: ['Tali Zvilevich / Vardi Tzach / Ori Diker'],
        },
        {
          clock: '18:00–20:00',
          title: 'One on One',
          details: ['Facilitator: Nadav Alba Sharon'],
          isCurrentEvent: true,
        },
        {
          clock: '18:00–20:00',
          title: 'The ___ Between Us',
          details: ['Film screening by Maayan Ritter + discussion'],
        },
        {
          clock: '20:00–22:30',
          title: 'Closing Jam & Conference Finale',
          details: ['Live music: Eldar Baruch'],
        },
      ],
    },
    timer: {
      roundGroupAria: 'Select round',
      roundPrefix: 'Round',
      bowlButton: 'Tibetan Bowl Gong',
      muteAria: 'Mute gong sound',
      unmuteAria: 'Unmute gong sound',
      playButton: 'Start Round',
      pauseButton: 'Pause',
      nextPhaseButton: 'Next Stage',
      resetButton: 'Reset',
      gongRuleNote: 'Gong at round start & end (15 min) · Visual alert only between stages',
      roundTotalLeftLabel: 'Round remaining (15 min)',
      alertRoundStart: 'Round Started',
      alertPhaseSilent: 'Stage Change',
      alertRoundEnd: 'Round Complete',
      visualOnlyTag: 'Visual alert only · Silent',
      gongPlayedTag: 'Gong sounded',
    },
    companion: {
      url: 'https://zoharrb-ci.github.io/An-EYE-on-Contact-Improvisation-/',
      name: 'EYE-on-CI',
      focusStatement:
        'Finding an inner anchor, ease, and quiet within touch and movement, so the body is experienced as a safe home even inside uncertainty.',
      footerInvite: 'Want to deepen your practice beyond the session? Continue with your personal CI learning companion',
    },
    association: {
      url: 'https://www.contactil.org/',
      label: 'Israeli Contact Association · contactil.org',
    },
    stepper: {
      prevFallback: 'Previous',
      nextFallback: 'Next',
    },
  },
};
