import { useEffect, useState } from 'react';
import { ArrowUpLeft, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  ESSENCE_COPY,
  EVENT_IMAGES,
  EVENT_META,
  FACILITATOR_BIO,
  LEARNING_COMPANION,
  MENTOR_GUIDELINES,
  PARTICIPANT_HIGHLIGHTS,
  PARTICIPANT_REQUEST_TYPES,
  ROUND_PHASES,
  STRUCTURE_STEPS,
} from './data/eventData';
import { MinimalTimer } from './components/MinimalTimer';

type ScreenId =
  | 'cover'
  | 'essence'
  | 'rounds'
  | 'participants'
  | 'mentors'
  | 'facilitator'
  | 'schedule';

const SCREENS: { id: ScreenId; label: string }[] = [
  { id: 'cover', label: 'פתיחה' },
  { id: 'essence', label: 'מהות' },
  { id: 'rounds', label: 'סבבים' },
  { id: 'participants', label: 'משתתפים' },
  { id: 'mentors', label: 'מאפשרים' },
  { id: 'facilitator', label: 'מנחה' },
  { id: 'schedule', label: 'לו״ז' },
];

const ORIGINAL_TIMELINE = [
  {
    time: '15 דקות',
    clock: '18:00–18:15',
    desc: 'פתיחה, התכווננות וחימום תפיסתי (Tuning In).',
  },
  {
    time: '100 דקות',
    clock: '18:15–19:55',
    desc: '5 סבבי עבודה (20 דקות כל סבב).',
  },
  {
    time: '5 דקות',
    clock: '19:55–20:00',
    desc: 'סיום והתאוששות (Cool Down) – מעבר רך לג׳אם הפתוח עד חצות.',
  },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('cover');
  const [roundsView, setRoundsView] = useState<'anatomy' | 'flow'>('anatomy');
  const [selectedPhaseId, setSelectedPhaseId] = useState<'invite' | 'explore' | 'distill'>('explore');
  const [participantsView, setParticipantsView] = useState<'requests' | 'safety'>('requests');
  const [openMentorIdx, setOpenMentorIdx] = useState<number>(0);
  const [scheduleView, setScheduleView] = useState<'timeline' | 'timer'>('timeline');

  const currentIndex = SCREENS.findIndex((screen) => screen.id === activeScreen);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < SCREENS.length - 1;

  const goToIndex = (index: number) => {
    const safe = Math.max(0, Math.min(SCREENS.length - 1, index));
    setActiveScreen(SCREENS[safe].id);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowLeft' && currentIndex < SCREENS.length - 1) {
        setActiveScreen(SCREENS[currentIndex + 1].id);
      } else if (event.key === 'ArrowRight' && currentIndex > 0) {
        setActiveScreen(SCREENS[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex]);

  const activePhase = ROUND_PHASES.find((phase) => phase.id === selectedPhaseId) ?? ROUND_PHASES[1];

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      {/* Subtle Ambient Ocean Wave Backdrop (honoring original sky-to-mint water canvas) */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <svg
          className="absolute bottom-0 left-0 h-[44vh] w-full opacity-45"
          viewBox="0 0 1440 360"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 190C240 120 480 260 720 190C960 120 1200 240 1440 175V360H0V190Z"
            fill="url(#waveGrad1)"
          />
          <path
            d="M0 245C300 185 600 305 900 235C1140 180 1320 250 1440 225V360H0V245Z"
            fill="url(#waveGrad2)"
          />
          <defs>
            <linearGradient id="waveGrad1" x1="0" y1="0" x2="1440" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="#bae6fd" stopOpacity="0.32" />
              <stop offset="1" stopColor="#99f6e4" stopOpacity="0.24" />
            </linearGradient>
            <linearGradient id="waveGrad2" x1="1440" y1="0" x2="0" y2="360" gradientUnits="userSpaceOnUse">
              <stop stopColor="#e0f2fe" stopOpacity="0.45" />
              <stop offset="1" stopColor="#ccfbf1" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 border-b border-[#06b6d4]/12 bg-[#f0f9ff]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveScreen('cover')}
            className="whitespace-nowrap shrink-0 text-lg font-bold tracking-tight text-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891b2]"
          >
            {EVENT_META.brand}
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav aria-label="ניווט בין מסכי המדריך" className="hidden items-center gap-7 md:flex">
            {SCREENS.slice(1, 6).map((screen) => {
              const active = activeScreen === screen.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => setActiveScreen(screen.id)}
                  className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                    active
                      ? 'border-[#0891b2] font-medium text-[#0e7490]'
                      : 'border-transparent text-[#475569] hover:border-[#06b6d4]/40 hover:text-[#0e7490]'
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => {
                setActiveScreen('schedule');
                setScheduleView('timer');
              }}
              className="whitespace-nowrap shrink-0 rounded-lg bg-[#0891b2] px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2]"
            >
              לו״ז וטיימר
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Focus Stage (Minimum Information Per Screen) */}
      <main className="mx-auto flex w-full max-w-[920px] flex-1 flex-col justify-center px-6 py-12 sm:py-16 lg:px-10">
        {/* Mobile Compact Chapter Bar */}
        <div
          className="mb-8 flex items-center justify-center gap-1 overflow-x-auto pb-1 md:hidden"
          role="tablist"
          aria-label="בחירת מסך"
        >
          {SCREENS.map((screen) => {
            const active = activeScreen === screen.id;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveScreen(screen.id)}
                className={`whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                    : 'text-[#475569] hover:text-[#0e7490]'
                }`}
              >
                {screen.label}
              </button>
            );
          })}
        </div>

        {/* SCREEN 1: COVER — Airy, Calm, Minimal */}
        {activeScreen === 'cover' && (
          <section className="mx-auto w-full max-w-2xl py-6 text-center sm:py-12">
            {/* Minimal Floating Wave Emblem */}
            <div className="animate-gentle-float mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-white/75 shadow-[0_6px_24px_rgba(8,145,178,0.1)]">
              <svg
                className="h-8 w-8 text-[#0891b2]"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 16C8 11 13 11 18 16C23 21 28 21 32 16"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M6 23C10 18.5 14.5 18.5 18.5 23C22.5 27.5 27 27.5 31 23"
                  stroke="#14b8a6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.8"
                />
              </svg>
            </div>

            <h1
              className="headline-balance original-title-gradient font-bold leading-[1.2] tracking-tight"
              style={{ fontSize: 'clamp(2.35rem, 5vw, 3.6rem)' }}
            >
              אחד על אחד | כנס הקונטקט הישראלי 2026
            </h1>

            <div className="mt-10 flex flex-col items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveScreen('facilitator')}
                className="group inline-flex items-center gap-4 rounded-2xl bg-white/75 px-5 py-3 text-right shadow-[0_6px_24px_rgba(8,145,178,0.08)] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0891b2]"
              >
                <img
                  src={EVENT_IMAGES.facilitatorMovement}
                  alt="נדב אלבה שרון — מנחה אירוע אחד על אחד"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-[#bae6fd]"
                />
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f] group-hover:text-[#0e7490]">
                    {EVENT_META.facilitatorFullLine}
                  </div>
                  <div className="text-xs text-[#64748b]">לפרופיל המנחה</div>
                </div>
              </button>

              <div className="space-y-2 text-lg font-normal text-[#475569]">
                <p className="tabular-nums">
                  תאריך: {EVENT_META.shortDate} · שעות: {EVENT_META.hours} (ולאחר מכן ג׳אם עד חצות)
                </p>
                <p className="text-base text-[#64748b] tabular-nums">
                  משך: {EVENT_META.duration}
                </p>
              </div>

              <blockquote className="mx-auto max-w-xl border-t border-[#06b6d4]/20 pt-6 text-base font-light leading-relaxed text-[#0e7490] sm:text-lg">
                ״{LEARNING_COMPANION.focusStatement}״
              </blockquote>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setActiveScreen('essence')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-xl bg-[#0891b2] px-7 py-3.5 text-base font-medium text-white shadow-[0_8px_24px_rgba(8,145,178,0.2)] transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2]"
              >
                <span>כניסה למדריך</span>
                <ChevronLeft className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </section>
        )}

        {/* SCREEN 2: ESSENCE — Two Serene Paragraphs Only */}
        {activeScreen === 'essence' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <p className="mb-3 text-sm text-[#64748b]">01 · מהות האירוע</p>
            <h2 className="headline-balance mb-8 text-3xl font-bold text-[#0e7490] sm:text-4xl">
              מרחב אינטימי בתוך הכנס
            </h2>

            <div className="space-y-6 text-lg leading-[1.95] text-[#334155] sm:text-xl">
              <p>
                אירוע ״אחד על אחד״ נועד ליצור אי של שקט, אינטימיות ומיקוד בלב הכנס. זהו מרחב בטוח
                ומזמין המאפשר לכל משתתף לפגוש מורה, רוקד מנוסה או מאפשר לזמן של{' '}
                <strong className="font-semibold text-[#0891b2]">הקשבה עמוקה</strong>.
              </p>
              <p className="text-[#475569]">{ESSENCE_COPY.body}</p>
            </div>
          </section>
        )}

        {/* SCREEN 3: ROUNDS STRUCTURE — Split Cleanly Into 2 Light Sub-Views */}
        {activeScreen === 'rounds' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm text-[#64748b]">02 · מבנה הסבבים</p>
                <h2 className="headline-balance text-3xl font-bold text-[#0e7490] sm:text-4xl">
                  איך זה עובד?
                </h2>
              </div>

              <div className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f0f9ff] p-1">
                <button
                  type="button"
                  onClick={() => setRoundsView('anatomy')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    roundsView === 'anatomy'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  מבנה המפגש (20 דק׳)
                </button>
                <button
                  type="button"
                  onClick={() => setRoundsView('flow')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    roundsView === 'flow'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  התנהלות במרחב
                </button>
              </div>
            </div>

            {roundsView === 'anatomy' ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {ROUND_PHASES.map((phase) => {
                    const selected = phase.id === selectedPhaseId;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        onClick={() => setSelectedPhaseId(phase.id)}
                        className={`rounded-2xl border p-5 text-right transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                          selected
                            ? 'border-[#0891b2] bg-[#0891b2] text-white'
                            : 'border-[#e0f2fe] bg-[#f8fdff] text-[#1e3a5f] hover:border-[#06b6d4]/40 hover:bg-[#f0f9ff]'
                        }`}
                      >
                        <div
                          className={`text-sm font-semibold tabular-nums ${
                            selected ? 'text-white/90' : 'text-[#0891b2]'
                          }`}
                        >
                          {phase.durationLabel}
                        </div>
                        <div className="mt-1.5 text-lg font-semibold leading-snug">
                          {phase.title}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-[#f0f9ff]/75 p-6 sm:p-8">
                  <div className="mb-2 text-sm font-medium text-[#0891b2] tabular-nums">
                    {activePhase.durationLabel} · {activePhase.subtitle}
                  </div>
                  <p className="text-lg leading-[1.85] text-[#334155]">{activePhase.guidance}</p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#e0f2fe]">
                {STRUCTURE_STEPS.map((step) => (
                  <div key={step.number} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="mb-1 text-lg font-semibold text-[#0891b2]">{step.title}</h3>
                    <p className="text-base leading-relaxed text-[#475569]">{step.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SCREEN 4: PARTICIPANTS — Split Cleanly Into Requests vs. Safety */}
        {activeScreen === 'participants' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm text-[#64748b]">03 · למשתתפים</p>
                <h2 className="headline-balance text-3xl font-bold text-[#0e7490] sm:text-4xl">
                  היו ״סוכני מחקר עצמאיים״
                </h2>
              </div>

              <div className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f0f9ff] p-1">
                <button
                  type="button"
                  onClick={() => setParticipantsView('requests')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    participantsView === 'requests'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  מה אפשר לבקש?
                </button>
                <button
                  type="button"
                  onClick={() => setParticipantsView('safety')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    participantsView === 'safety'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  תקשורת ובטיחות
                </button>
              </div>
            </div>

            {participantsView === 'requests' ? (
              <div className="space-y-6">
                <p className="text-base leading-relaxed text-[#64748b]">
                  זה הזמן שלכם לקחת אחריות על המסע האישי. הגיעו מוכנים ומכוונים (Tuned In).
                </p>
                <div className="divide-y divide-[#e0f2fe]">
                  {PARTICIPANT_REQUEST_TYPES.map((item) => (
                    <div key={item.id} className="py-5 first:pt-1 last:pb-0">
                      <h3 className="mb-1 text-lg font-semibold text-[#0891b2]">{item.title}</h3>
                      <p className="text-base leading-relaxed text-[#475569]">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {PARTICIPANT_HIGHLIGHTS.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="rounded-2xl bg-[#f0f9ff]/75 p-6 sm:p-8"
                  >
                    <h3 className="mb-2 text-lg font-semibold text-[#0891b2]">{highlight.title}</h3>
                    <p className="text-lg leading-[1.85] text-[#334155]">{highlight.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SCREEN 5: MENTORS — Single-Open Airy Accordion (Minimum Text Visible) */}
        {activeScreen === 'mentors' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <p className="mb-2 text-sm text-[#64748b]">04 · למאפשרים (מנטורים)</p>
            <h2 className="headline-balance mb-3 text-3xl font-bold text-[#0e7490] sm:text-4xl">
              הקשבה, שקיפות וגבולות
            </h2>
            <p className="mb-8 text-base leading-relaxed text-[#64748b]">
              תפקידכם להאיר נתיב אישי לרוקד, תוך שמירה על גבולות ברורים.
            </p>

            <div className="divide-y divide-[#e0f2fe]">
              {MENTOR_GUIDELINES.map((item, idx) => {
                const isOpen = openMentorIdx === idx;
                return (
                  <div key={item.number} className="py-2">
                    <button
                      type="button"
                      onClick={() => setOpenMentorIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 py-4 text-right transition-colors hover:text-[#0891b2] focus-visible:outline-2 focus-visible:outline-[#0891b2]"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="text-sm font-medium tabular-nums text-[#06b6d4]">
                          {item.number}
                        </span>
                        <span className="text-lg font-semibold text-[#0e7490]">{item.title}</span>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#0891b2] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-5 pr-8 text-base leading-[1.85] text-[#475569]">
                        {item.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SCREEN 6: FACILITATOR — Nadav Alba Sharon */}
        {activeScreen === 'facilitator' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12 sm:gap-10">
              <div className="sm:col-span-5">
                <img
                  src={EVENT_IMAGES.facilitatorMovement}
                  alt="נדב אלבה שרון — מנחה אירוע אחד על אחד בכנס הקונטקט 2026"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-2xl border border-[#e0f2fe] object-cover object-top shadow-[0_8px_28px_rgba(8,145,178,0.1)]"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="mb-2 text-sm text-[#64748b]">05 · מנחה האירוע</p>
                <h2 className="headline-balance mb-5 text-3xl font-bold text-[#0e7490] sm:text-4xl">
                  {FACILITATOR_BIO.name}
                </h2>
                <p className="mb-4 text-lg leading-[1.85] text-[#334155]">
                  {FACILITATOR_BIO.summary}
                </p>
                <p className="text-base leading-relaxed text-[#64748b]">
                  קונטקט אימפרוביזציה · עבודת כוח משיכה · ליפול לאיזון
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SCREEN 7: SCHEDULE & MINIMAL TIMER */}
        {activeScreen === 'schedule' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-8 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-14">
            <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-sm tabular-nums text-[#64748b]">
                  06 · {EVENT_META.shortDate}.{EVENT_META.year} · {EVENT_META.hours}
                </p>
                <h2 className="headline-balance text-3xl font-bold text-[#0e7490] sm:text-4xl">
                  לו״ז האירוע המלא
                </h2>
              </div>

              <div className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#f0f9ff] p-1">
                <button
                  type="button"
                  onClick={() => setScheduleView('timeline')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    scheduleView === 'timeline'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  לוח זמנים
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleView('timer')}
                  className={`whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors ${
                    scheduleView === 'timer'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  טיימר סבבים
                </button>
              </div>
            </div>

            {scheduleView === 'timeline' ? (
              <div className="space-y-6">
                <div className="divide-y divide-[#e0f2fe] rounded-2xl bg-gradient-to-b from-[#f0fdfa]/80 to-[#f0f9ff]/40 px-6 py-2 sm:px-8">
                  {ORIGINAL_TIMELINE.map((slot) => (
                    <div
                      key={slot.time}
                      className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:gap-8"
                    >
                      <div className="min-w-[130px] shrink-0">
                        <div className="text-lg font-semibold tabular-nums text-[#0891b2]">
                          {slot.time}
                        </div>
                        <div className="text-xs tabular-nums text-[#64748b]">{slot.clock}</div>
                      </div>
                      <p className="text-lg leading-relaxed text-[#334155]">{slot.desc}</p>
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-[#64748b]">
                  {EVENT_META.facilitatorFullLine} · ולאחר הסיום ג׳אם פתוח עד חצות
                </p>
              </div>
            ) : (
              <MinimalTimer />
            )}
          </section>
        )}

        {/* Quiet Stepper Footer Controls */}
        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => goToIndex(currentIndex - 1)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
              hasPrev
                ? 'text-[#0e7490] hover:bg-white/75'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <ChevronRight className="h-4 w-4 shrink-0" />
            <span>{hasPrev ? SCREENS[currentIndex - 1].label : 'הקודם'}</span>
          </button>

          <div className="text-xs tabular-nums text-[#64748b]">
            {currentIndex + 1} / {SCREENS.length}
          </div>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => goToIndex(currentIndex + 1)}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
              hasNext
                ? 'text-[#0e7490] hover:bg-white/75'
                : 'pointer-events-none opacity-0'
            }`}
          >
            <span>{hasNext ? SCREENS[currentIndex + 1].label : 'הבא'}</span>
            <ChevronLeft className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </main>

      {/* Quiet Footer with Personal Learning Companion Invitation */}
      <footer className="border-t border-[#06b6d4]/12 bg-[#f0f9ff]/60 py-7">
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-3 px-6 text-center">
          <a
            href={LEARNING_COMPANION.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-sm text-[#0e7490] transition-colors hover:text-[#0891b2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891b2]"
          >
            <span>{LEARNING_COMPANION.footerInvite}</span>
            <span className="font-semibold underline decoration-[#06b6d4]/50 underline-offset-4 group-hover:decoration-[#0891b2]">
              {LEARNING_COMPANION.name}
            </span>
            <ArrowUpLeft className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <p className="text-xs text-[#64748b]">
            {EVENT_META.fullTitle} · {EVENT_META.facilitatorFullLine}
          </p>
        </div>
      </footer>
    </div>
  );
}
