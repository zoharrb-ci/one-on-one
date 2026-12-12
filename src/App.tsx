import { useEffect, useState } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
} from 'lucide-react';
import {
  CONTENT,
  EVENT_IMAGES,
  isEventDayToday,
  type Locale,
  type ScreenId,
} from './data/eventData';
import { MinimalTimer } from './components/MinimalTimer';

const LANG_STORAGE_KEY = 'one_on_one_2026_locale';

export default function App() {
  const [locale, setLocale] = useState<Locale>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'he') return saved;
    } catch {
      // ignore storage errors
    }
    return 'he';
  });

  const [activeScreen, setActiveScreen] = useState<ScreenId>('cover');
  const [roundsView, setRoundsView] = useState<'anatomy' | 'flow'>('anatomy');
  const [selectedPhaseId, setSelectedPhaseId] = useState<'invite' | 'explore' | 'distill'>('explore');
  const [participantsView, setParticipantsView] = useState<'requests' | 'safety'>('requests');
  const [openMentorIdx, setOpenMentorIdx] = useState<number>(0);
  const [scheduleView, setScheduleView] = useState<'timeline' | 'timer'>('timeline');
  const [showFullDaySchedule, setShowFullDaySchedule] = useState<boolean>(false);

  const isRtl = locale === 'he';
  const isToday = isEventDayToday();
  const copy = CONTENT[locale];
  const screens = copy.nav.screens;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = copy.meta.pageTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, locale);
    } catch {
      // ignore storage errors
    }
  }, [locale, isRtl, copy.meta.pageTitle]);

  const currentIndex = screens.findIndex((screen) => screen.id === activeScreen);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < screens.length - 1;

  const navigateToScreen = (id: ScreenId) => {
    setActiveScreen(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToIndex = (index: number) => {
    const safe = Math.max(0, Math.min(screens.length - 1, index));
    navigateToScreen(screens[safe].id);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      const goNextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
      const goPrevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

      if (event.key === goNextKey && currentIndex < screens.length - 1) {
        setActiveScreen(screens[currentIndex + 1].id);
      } else if (event.key === goPrevKey && currentIndex > 0) {
        setActiveScreen(screens[currentIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, isRtl, screens]);

  const activePhase =
    copy.rounds.phases.find((phase) => phase.id === selectedPhaseId) ?? copy.rounds.phases[1];

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'he' ? 'en' : 'he'));
  };

  const NextChevron = isRtl ? ChevronLeft : ChevronRight;
  const PrevChevron = isRtl ? ChevronRight : ChevronLeft;
  const ExternalArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <div dir={isRtl ? 'rtl' : 'ltr'} className="relative flex min-h-dvh flex-col overflow-x-hidden">
      {/* Subtle Ambient Ocean Wave Backdrop */}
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

      {/* Top Bar: 3 clean zones, zero overflow down to 320px */}
      <header className="sticky top-0 z-30 border-b border-[#06b6d4]/12 bg-[#f0f9ff]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1120px] items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6 sm:py-4 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateToScreen('cover')}
            className="min-h-[40px] whitespace-nowrap shrink-0 text-base font-bold tracking-tight text-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891b2] sm:text-lg"
          >
            {copy.meta.brand}
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav aria-label={copy.nav.ariaLabel} className="hidden items-center gap-7 md:flex">
            {screens.slice(1, 6).map((screen) => {
              const active = activeScreen === screen.id;
              return (
                <button
                  key={screen.id}
                  type="button"
                  onClick={() => navigateToScreen(screen.id)}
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

          {/* Zone 3: Language Switch + Primary Action */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={toggleLocale}
              aria-label={copy.nav.switchLangAria}
              className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap shrink-0 rounded-lg border border-[#bae6fd] bg-white/85 px-2.5 py-2 text-xs font-medium text-[#0e7490] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:gap-1.5 sm:px-3"
            >
              <Globe className="h-3.5 w-3.5 shrink-0" />
              <span>{copy.nav.switchLangLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigateToScreen('schedule');
                setScheduleView('timer');
              }}
              className="min-h-[40px] whitespace-nowrap shrink-0 rounded-lg bg-[#0891b2] px-3 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2] sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">{isRtl ? 'טיימר' : 'Timer'}</span>
              <span className="hidden sm:inline">{copy.nav.scheduleCta}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Focus Stage (Minimum Information Per Screen) */}
      <main className="mx-auto flex w-full max-w-[920px] flex-1 flex-col justify-center px-4 py-7 sm:px-6 sm:py-14 lg:px-10">
        {/* Mobile Scrollable Chapter Bar (start-aligned so leading tab never clips) */}
        <div
          className="no-scrollbar -mx-4 mb-6 flex items-center justify-start gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mb-8 sm:justify-center sm:px-0 md:hidden"
          role="tablist"
          aria-label={copy.nav.mobileTabAriaLabel}
        >
          {screens.map((screen) => {
            const active = activeScreen === screen.id;
            return (
              <button
                key={screen.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => navigateToScreen(screen.id)}
                className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs transition-colors ${
                  active
                    ? 'bg-white font-semibold text-[#0e7490] shadow-xs'
                    : 'bg-white/40 text-[#475569] hover:bg-white/70 hover:text-[#0e7490]'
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
              style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.5rem)' }}
            >
              {copy.cover.title}
            </h1>

            <div className="mt-10 flex flex-col items-center gap-6">
              <button
                type="button"
                onClick={() => setActiveScreen('facilitator')}
                className={`group inline-flex items-center gap-4 rounded-2xl bg-white/75 px-5 py-3 shadow-[0_6px_24px_rgba(8,145,178,0.08)] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                  isRtl ? 'text-right' : 'text-left'
                }`}
              >
                <img
                  src={EVENT_IMAGES.facilitatorPortrait}
                  alt={copy.cover.facilitatorAlt}
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-full object-cover object-top ring-2 ring-[#bae6fd]"
                />
                <div>
                  <div className="text-base font-semibold text-[#1e3a5f] group-hover:text-[#0e7490]">
                    {copy.meta.facilitatorFullLine}
                  </div>
                  <div className="text-xs text-[#64748b]">{copy.cover.facilitatorLinkHint}</div>
                </div>
              </button>

              <div className="space-y-2 text-lg font-normal text-[#475569]">
                <p className="font-medium text-[#0e7490] tabular-nums">
                  {isToday
                    ? `${copy.meta.todayPrefix}, ${copy.meta.dateLabel}`
                    : copy.meta.dateLabel}
                </p>
                <p className="text-base text-[#475569] tabular-nums">{copy.meta.hoursSuffix}</p>
                <p className="text-sm text-[#64748b] tabular-nums">{copy.meta.durationLine}</p>
              </div>

              <blockquote className="mx-auto max-w-xl border-t border-[#06b6d4]/20 pt-6 text-base font-light leading-relaxed text-[#0e7490] sm:text-lg">
                {isRtl
                  ? `״${copy.companion.focusStatement}״`
                  : `“${copy.companion.focusStatement}”`}
              </blockquote>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
              <button
                type="button"
                onClick={() => navigateToScreen('essence')}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0891b2] px-7 py-3.5 text-base font-medium text-white shadow-[0_8px_24px_rgba(8,145,178,0.2)] transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2]"
              >
                <span>{copy.cover.startCta}</span>
                <NextChevron className="h-4 w-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setScheduleView('timeline');
                  setShowFullDaySchedule(true);
                  navigateToScreen('schedule');
                }}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-white/85 px-6 py-3.5 text-sm font-medium text-[#0e7490] transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2]"
              >
                <Calendar className="h-4 w-4 shrink-0 text-[#0891b2]" />
                <span>{copy.cover.fullScheduleCta}</span>
              </button>
            </div>
          </section>
        )}

        {/* SCREEN 2: ESSENCE */}
        {activeScreen === 'essence' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <p className="mb-3 text-sm text-[#64748b]">{copy.essence.kicker}</p>
            <h2 className="headline-balance mb-6 text-2xl font-bold text-[#0e7490] sm:mb-8 sm:text-4xl">
              {copy.essence.heading}
            </h2>

            <div className="space-y-5 text-base leading-[1.9] text-[#334155] sm:space-y-6 sm:text-xl sm:leading-[1.95]">
              <p>
                {copy.essence.leadBefore}
                <strong className="font-semibold text-[#0891b2]">
                  {copy.essence.leadHighlight}
                </strong>
                {copy.essence.leadAfter}
              </p>
              <p className="text-[#475569]">{copy.essence.body}</p>
            </div>
          </section>
        )}

        {/* SCREEN 3: ROUNDS STRUCTURE */}
        {activeScreen === 'rounds' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
              <div>
                <p className="mb-2 text-sm text-[#64748b]">{copy.rounds.kicker}</p>
                <h2 className="headline-balance text-2xl font-bold text-[#0e7490] sm:text-4xl">
                  {copy.rounds.heading}
                </h2>
              </div>

              <div className="flex w-full items-center gap-1 rounded-xl bg-[#f0f9ff] p-1 sm:inline-flex sm:w-fit">
                <button
                  type="button"
                  onClick={() => setRoundsView('anatomy')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    roundsView === 'anatomy'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.rounds.tabAnatomy}
                </button>
                <button
                  type="button"
                  onClick={() => setRoundsView('flow')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    roundsView === 'flow'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.rounds.tabFlow}
                </button>
              </div>
            </div>

            {roundsView === 'anatomy' ? (
              <div className="space-y-8">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {copy.rounds.phases.map((phase) => {
                    const selected = phase.id === selectedPhaseId;
                    return (
                      <button
                        key={phase.id}
                        type="button"
                        onClick={() => setSelectedPhaseId(phase.id)}
                        className={`rounded-2xl border p-5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                          isRtl ? 'text-right' : 'text-left'
                        } ${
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
                {copy.rounds.steps.map((step) => (
                  <div key={step.number} className="py-5 first:pt-0 last:pb-0">
                    <h3 className="mb-1 text-lg font-semibold text-[#0891b2]">{step.title}</h3>
                    <p className="text-base leading-relaxed text-[#475569]">{step.description}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SCREEN 4: PARTICIPANTS */}
        {activeScreen === 'participants' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
              <div>
                <p className="mb-2 text-sm text-[#64748b]">{copy.participants.kicker}</p>
                <h2 className="headline-balance text-2xl font-bold text-[#0e7490] sm:text-4xl">
                  {copy.participants.heading}
                </h2>
              </div>

              <div className="flex w-full items-center gap-1 rounded-xl bg-[#f0f9ff] p-1 sm:inline-flex sm:w-fit">
                <button
                  type="button"
                  onClick={() => setParticipantsView('requests')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    participantsView === 'requests'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.participants.tabRequests}
                </button>
                <button
                  type="button"
                  onClick={() => setParticipantsView('safety')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    participantsView === 'safety'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.participants.tabSafety}
                </button>
              </div>
            </div>

            {participantsView === 'requests' ? (
              <div className="space-y-6">
                <p className="text-base leading-relaxed text-[#64748b]">
                  {copy.participants.intro}
                </p>
                <div className="divide-y divide-[#e0f2fe]">
                  {copy.participants.requests.map((item) => (
                    <div key={item.id} className="py-5 first:pt-1 last:pb-0">
                      <h3 className="mb-1 text-lg font-semibold text-[#0891b2]">{item.title}</h3>
                      <p className="text-base leading-relaxed text-[#475569]">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {copy.participants.highlights.map((highlight) => (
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

        {/* SCREEN 5: MENTORS */}
        {activeScreen === 'mentors' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <p className="mb-2 text-sm text-[#64748b]">{copy.mentors.kicker}</p>
            <h2 className="headline-balance mb-3 text-2xl font-bold text-[#0e7490] sm:text-4xl">
              {copy.mentors.heading}
            </h2>
            <p className="mb-6 text-base leading-relaxed text-[#64748b] sm:mb-8">{copy.mentors.intro}</p>

            <div className="divide-y divide-[#e0f2fe]">
              {copy.mentors.guidelines.map((item, idx) => {
                const isOpen = openMentorIdx === idx;
                return (
                  <div key={item.number} className="py-2">
                    <button
                      type="button"
                      onClick={() => setOpenMentorIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between gap-4 py-4 transition-colors hover:text-[#0891b2] focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                        isRtl ? 'text-right' : 'text-left'
                      }`}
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
                      <div
                        className={`pb-5 text-base leading-[1.85] text-[#475569] ${
                          isRtl ? 'pr-8' : 'pl-8'
                        }`}
                      >
                        {item.description}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* SCREEN 6: FACILITATOR */}
        {activeScreen === 'facilitator' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12 sm:gap-10">
              <div className="mx-auto w-full max-w-[260px] sm:col-span-5 sm:max-w-none">
                <img
                  src={EVENT_IMAGES.facilitatorPortrait}
                  alt={copy.facilitator.imageAlt}
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full rounded-2xl border border-[#e0f2fe] object-cover object-top shadow-[0_8px_28px_rgba(8,145,178,0.1)]"
                />
              </div>
              <div className="sm:col-span-7">
                <p className="mb-2 text-sm text-[#64748b]">{copy.facilitator.kicker}</p>
                <h2 className="headline-balance mb-4 text-2xl font-bold text-[#0e7490] sm:mb-5 sm:text-4xl">
                  {copy.facilitator.name}
                </h2>
                <p className="mb-4 text-base leading-[1.85] text-[#334155] sm:text-lg">
                  {copy.facilitator.summary}
                </p>
                <p className="text-sm leading-relaxed text-[#64748b] sm:text-base">
                  {copy.facilitator.tagsLine}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* SCREEN 7: SCHEDULE & MINIMAL TIMER */}
        {activeScreen === 'schedule' && (
          <section className="rounded-3xl border border-[#06b6d4]/15 bg-white/88 p-6 shadow-[0_12px_40px_rgba(8,145,178,0.08)] backdrop-blur-sm sm:p-10 md:p-14">
            <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
              <div>
                <p className="mb-2 text-sm tabular-nums text-[#64748b]">{copy.schedule.kicker}</p>
                <h2 className="headline-balance text-2xl font-bold text-[#0e7490] sm:text-4xl">
                  {copy.schedule.heading}
                </h2>
              </div>

              <div className="flex w-full items-center gap-1 rounded-xl bg-[#f0f9ff] p-1 sm:inline-flex sm:w-fit">
                <button
                  type="button"
                  onClick={() => setScheduleView('timeline')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    scheduleView === 'timeline'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.schedule.tabTimeline}
                </button>
                <button
                  type="button"
                  onClick={() => setScheduleView('timer')}
                  className={`min-h-[42px] flex-1 rounded-lg px-3 py-2 text-xs transition-colors sm:flex-none sm:whitespace-nowrap sm:px-4 sm:text-sm ${
                    scheduleView === 'timer'
                      ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                      : 'text-[#475569] hover:text-[#0e7490]'
                  }`}
                >
                  {copy.schedule.tabTimer}
                </button>
              </div>
            </div>

            {scheduleView === 'timeline' ? (
              <div className="space-y-6">
                <div className="divide-y divide-[#e0f2fe] rounded-2xl bg-gradient-to-b from-[#f0fdfa]/80 to-[#f0f9ff]/40 px-6 py-2 sm:px-8">
                  {copy.schedule.timeline.map((slot) => (
                    <div
                      key={slot.clock}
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
                <p className="text-center text-sm text-[#64748b]">{copy.schedule.afterNote}</p>

                {/* Full Saturday Day Schedule Button & Expandable Program */}
                <div className="border-t border-[#e0f2fe] pt-6">
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => setShowFullDaySchedule((prev) => !prev)}
                      aria-expanded={showFullDaySchedule}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-[#f0f9ff]/90 px-5 py-2.5 text-sm font-medium text-[#0e7490] transition-colors duration-150 hover:bg-[#e0f2fe] focus-visible:outline-2 focus-visible:outline-[#0891b2]"
                    >
                      <Calendar className="h-4 w-4 shrink-0 text-[#0891b2]" />
                      <span>
                        {showFullDaySchedule
                          ? copy.schedule.fullDayButtonHide
                          : copy.schedule.fullDayButtonShow}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#0891b2] transition-transform duration-200 ${
                          showFullDaySchedule ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {showFullDaySchedule && (
                    <div className="mt-6 rounded-2xl border border-[#bae6fd]/70 bg-[#f8fdff] p-5 sm:p-8">
                      <div className="mb-5 border-b border-[#e0f2fe] pb-4">
                        <div className="text-xs text-[#64748b]">{copy.schedule.fullDayVenue}</div>
                        <h3 className="mt-1 text-xl font-bold text-[#0e7490]">
                          {isToday
                            ? `${copy.meta.todayPrefix} · ${copy.schedule.fullDayHeading}`
                            : copy.schedule.fullDayHeading}
                        </h3>
                      </div>

                      <div className="divide-y divide-[#e0f2fe]">
                        {copy.schedule.fullDayItems.map((item) => (
                          <div
                            key={`${item.clock}-${item.title}`}
                            className={`flex flex-col gap-1.5 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6 ${
                              item.isCurrentEvent
                                ? 'rounded-xl bg-[#e0f2fe]/55 px-4 py-4 -mx-2'
                                : ''
                            }`}
                          >
                            <div
                              className="min-w-[115px] shrink-0 text-sm font-semibold tabular-nums text-[#0891b2]"
                              dir="ltr"
                            >
                              {item.clock}
                            </div>
                            <div className="flex-1">
                              <div className="text-base font-semibold text-[#1e3a5f]">
                                {item.title}
                              </div>
                              {item.details && item.details.length > 0 && (
                                <div className="mt-1 space-y-0.5 text-sm text-[#475569]">
                                  {item.details.map((line) => (
                                    <p key={line}>{line}</p>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <MinimalTimer locale={locale} />
            )}
          </section>
        )}

        {/* Quiet Stepper Footer Controls */}
        <div className="mt-8 flex items-center justify-between gap-4 sm:mt-10">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={() => goToIndex(currentIndex - 1)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
              hasPrev ? 'text-[#0e7490] hover:bg-white/75' : 'pointer-events-none opacity-0'
            }`}
          >
            <PrevChevron className="h-4 w-4 shrink-0" />
            <span>{hasPrev ? screens[currentIndex - 1].label : copy.stepper.prevFallback}</span>
          </button>

          <div className="text-xs tabular-nums text-[#64748b]">
            {currentIndex + 1} / {screens.length}
          </div>

          <button
            type="button"
            disabled={!hasNext}
            onClick={() => goToIndex(currentIndex + 1)}
            className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
              hasNext ? 'text-[#0e7490] hover:bg-white/75' : 'pointer-events-none opacity-0'
            }`}
          >
            <span>{hasNext ? screens[currentIndex + 1].label : copy.stepper.nextFallback}</span>
            <NextChevron className="h-4 w-4 shrink-0" />
          </button>
        </div>
      </main>

      {/* Quiet Footer with Personal Learning Companion & Contact IL Links */}
      <footer className="border-t border-[#06b6d4]/12 bg-[#f0f9ff]/60 py-7 pb-[calc(1.75rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-[920px] flex-col items-center gap-3 px-6 text-center">
          <a
            href={copy.companion.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex flex-wrap items-center justify-center gap-1.5 text-sm text-[#0e7490] transition-colors hover:text-[#0891b2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891b2]"
          >
            <span>{copy.companion.footerInvite}</span>
            <span className="font-semibold underline decoration-[#06b6d4]/50 underline-offset-4 group-hover:decoration-[#0891b2]">
              {copy.companion.name}
            </span>
            <ExternalArrow
              className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${
                isRtl
                  ? 'group-hover:-translate-x-0.5 group-hover:-translate-y-0.5'
                  : 'group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
              }`}
            />
          </a>

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#64748b]">
            <span>
              {copy.meta.fullTitle} · {copy.meta.facilitatorFullLine}
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={copy.association.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#0e7490] underline decoration-[#06b6d4]/40 underline-offset-4 transition-colors hover:text-[#0891b2] hover:decoration-[#0891b2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0891b2]"
            >
              <span>{copy.association.label}</span>
              <ExternalArrow className="h-3 w-3 shrink-0" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
