import { useEffect, useRef, useState } from 'react';
import { AudioLines, Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { EVENT_META, ROUND_PHASES } from '../data/eventData';
import { playTibetanBowl } from '../utils/bellAudio';

const PHASE_DURATIONS_SEC = ROUND_PHASES.map((phase) => phase.durationMinutes * 60);

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MinimalTimer() {
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(PHASE_DURATIONS_SEC[0]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [bowlResonating, setBowlResonating] = useState<boolean>(false);

  const soundRef = useRef(soundEnabled);
  soundRef.current = soundEnabled;

  const triggerBowl = (variant: 'soft' | 'roundEnd' = 'soft') => {
    playTibetanBowl(variant);
    setBowlResonating(true);
    window.setTimeout(() => setBowlResonating(false), 1800);
  };

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;

        if (phaseIndex < ROUND_PHASES.length - 1) {
          const nextPhase = phaseIndex + 1;
          setPhaseIndex(nextPhase);
          if (soundRef.current) triggerBowl('soft');
          return PHASE_DURATIONS_SEC[nextPhase];
        }

        if (soundRef.current) triggerBowl('roundEnd');

        if (currentRound < EVENT_META.totalRounds) {
          setCurrentRound((round) => round + 1);
          setPhaseIndex(0);
          setIsRunning(false);
          return PHASE_DURATIONS_SEC[0];
        }

        setIsRunning(false);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, phaseIndex, currentRound]);

  const activePhase = ROUND_PHASES[phaseIndex];
  const totalPhaseSec = PHASE_DURATIONS_SEC[phaseIndex];
  const progress =
    totalPhaseSec > 0 ? Math.min(100, ((totalPhaseSec - secondsLeft) / totalPhaseSec) * 100) : 100;

  const selectRound = (round: number) => {
    setIsRunning(false);
    setCurrentRound(round);
    setPhaseIndex(0);
    setSecondsLeft(PHASE_DURATIONS_SEC[0]);
  };

  const toggleRun = () => {
    if (!isRunning && secondsLeft === 0) {
      setPhaseIndex(0);
      setSecondsLeft(PHASE_DURATIONS_SEC[0]);
    }
    if (!isRunning && soundEnabled) {
      triggerBowl('soft');
    }
    setIsRunning((prev) => !prev);
  };

  const nextPhase = () => {
    if (phaseIndex < ROUND_PHASES.length - 1) {
      const next = phaseIndex + 1;
      setPhaseIndex(next);
      setSecondsLeft(PHASE_DURATIONS_SEC[next]);
      if (soundEnabled) triggerBowl('soft');
    } else if (currentRound < EVENT_META.totalRounds) {
      setIsRunning(false);
      setCurrentRound((round) => round + 1);
      setPhaseIndex(0);
      setSecondsLeft(PHASE_DURATIONS_SEC[0]);
      if (soundEnabled) triggerBowl('roundEnd');
    }
  };

  const resetRound = () => {
    setIsRunning(false);
    setPhaseIndex(0);
    setSecondsLeft(PHASE_DURATIONS_SEC[0]);
  };

  return (
    <div className="space-y-8">
      {/* Round Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1.5" role="group" aria-label="בחירת סבב">
          {[1, 2, 3, 4, 5].map((round) => (
            <button
              key={round}
              type="button"
              onClick={() => selectRound(round)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-sm tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
                currentRound === round
                  ? 'bg-[#0891b2] font-medium text-white'
                  : 'bg-[#f0f9ff] text-[#475569] hover:bg-[#e0f2fe] hover:text-[#0e7490]'
              }`}
            >
              סבב {round}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => triggerBowl('soft')}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] ${
              bowlResonating
                ? 'border-[#0891b2] bg-[#e0f2fe] text-[#0e7490]'
                : 'border-[#bae6fd] bg-white text-[#0e7490] hover:bg-[#f0f9ff]'
            }`}
          >
            <AudioLines className="h-3.5 w-3.5 shrink-0" />
            <span>קערה טיבטית</span>
          </button>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? 'השתקת צליל קערה טיבטית' : 'הפעלת צליל קערה טיבטית'}
            className="inline-flex items-center justify-center rounded-lg border border-[#bae6fd] bg-white p-2 text-[#0e7490] transition-colors hover:bg-[#f0f9ff] focus-visible:outline-2 focus-visible:outline-[#0891b2]"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-50" />}
          </button>
        </div>
      </div>

      {/* Airy Clock Display */}
      <div className="rounded-2xl bg-gradient-to-b from-[#f0f9ff]/90 to-[#f0fdfa]/70 px-6 py-10 text-center">
        <div className="text-sm font-medium text-[#0891b2]">
          {activePhase.title} · {activePhase.durationLabel}
        </div>
        <div
          className="my-4 text-6xl font-light tracking-tight tabular-nums text-[#1e3a5f] sm:text-7xl"
          dir="ltr"
        >
          {formatClock(secondsLeft)}
        </div>

        {/* Hairline Progress Track */}
        <div className="mx-auto mt-6 h-1 max-w-sm overflow-hidden rounded-full bg-[#bae6fd]/60">
          <div
            className="h-full rounded-full bg-[#06b6d4] transition-transform duration-300"
            style={{
              width: '100%',
              transform: `scaleX(${progress / 100})`,
              transformOrigin: 'right center',
            }}
          />
        </div>

        {/* Phase Switcher */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {ROUND_PHASES.map((phase, idx) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => {
                setPhaseIndex(idx);
                setSecondsLeft(PHASE_DURATIONS_SEC[idx]);
              }}
              className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs tabular-nums transition-colors ${
                idx === phaseIndex
                  ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                  : 'text-[#64748b] hover:text-[#0e7490]'
              }`}
            >
              {phase.durationLabel} · {idx === 0 ? 'הזמנה' : idx === 1 ? 'חקירה' : 'זיקוק'}
            </button>
          ))}
        </div>
      </div>

      {/* Simple Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={toggleRun}
          className="inline-flex min-w-[150px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0891b2] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2]"
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4 shrink-0" />
              <span>השהיה</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 shrink-0" />
              <span>הפעלת סבב</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={nextPhase}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-white px-5 py-3 text-sm font-medium text-[#0e7490] transition-colors hover:bg-[#f0f9ff] focus-visible:outline-2 focus-visible:outline-[#0891b2]"
        >
          <SkipForward className="h-4 w-4 shrink-0" />
          <span>שלב הבא</span>
        </button>

        <button
          type="button"
          onClick={resetRound}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-white px-5 py-3 text-sm font-medium text-[#475569] transition-colors hover:bg-[#f0f9ff] hover:text-[#0e7490] focus-visible:outline-2 focus-visible:outline-[#0891b2]"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>איפוס</span>
        </button>
      </div>
    </div>
  );
}
