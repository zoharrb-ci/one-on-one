import { useEffect, useRef, useState } from 'react';
import { AudioLines, Pause, Play, RotateCcw, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { CONTENT, type Locale } from '../data/eventData';
import { playTibetanBowl } from '../utils/bellAudio';

interface MinimalTimerProps {
  locale: Locale;
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MinimalTimer({ locale }: MinimalTimerProps) {
  const copy = CONTENT[locale];
  const phases = copy.rounds.phases;
  const phaseDurationsSec = phases.map((phase) => phase.durationMinutes * 60);

  const [currentRound, setCurrentRound] = useState<number>(1);
  const [phaseIndex, setPhaseIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(phaseDurationsSec[0]);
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

        if (phaseIndex < phases.length - 1) {
          const nextPhase = phaseIndex + 1;
          setPhaseIndex(nextPhase);
          if (soundRef.current) triggerBowl('soft');
          return phaseDurationsSec[nextPhase];
        }

        if (soundRef.current) triggerBowl('roundEnd');

        if (currentRound < copy.meta.totalRounds) {
          setCurrentRound((round) => round + 1);
          setPhaseIndex(0);
          setIsRunning(false);
          return phaseDurationsSec[0];
        }

        setIsRunning(false);
        return 0;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, phaseIndex, currentRound, copy.meta.totalRounds, phases.length, phaseDurationsSec]);

  const activePhase = phases[phaseIndex];
  const totalPhaseSec = phaseDurationsSec[phaseIndex];
  const progress =
    totalPhaseSec > 0 ? Math.min(100, ((totalPhaseSec - secondsLeft) / totalPhaseSec) * 100) : 100;

  const selectRound = (round: number) => {
    setIsRunning(false);
    setCurrentRound(round);
    setPhaseIndex(0);
    setSecondsLeft(phaseDurationsSec[0]);
  };

  const toggleRun = () => {
    if (!isRunning && secondsLeft === 0) {
      setPhaseIndex(0);
      setSecondsLeft(phaseDurationsSec[0]);
    }
    if (!isRunning && soundEnabled) {
      triggerBowl('soft');
    }
    setIsRunning((prev) => !prev);
  };

  const nextPhase = () => {
    if (phaseIndex < phases.length - 1) {
      const next = phaseIndex + 1;
      setPhaseIndex(next);
      setSecondsLeft(phaseDurationsSec[next]);
      if (soundEnabled) triggerBowl('soft');
    } else if (currentRound < copy.meta.totalRounds) {
      setIsRunning(false);
      setCurrentRound((round) => round + 1);
      setPhaseIndex(0);
      setSecondsLeft(phaseDurationsSec[0]);
      if (soundEnabled) triggerBowl('roundEnd');
    }
  };

  const resetRound = () => {
    setIsRunning(false);
    setPhaseIndex(0);
    setSecondsLeft(phaseDurationsSec[0]);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Round Selector + Tibetan Bowl Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <div
          className="grid grid-cols-5 gap-1.5 sm:flex sm:flex-wrap sm:items-center"
          role="group"
          aria-label={copy.timer.roundGroupAria}
        >
          {[1, 2, 3, 4, 5].map((round) => (
            <button
              key={round}
              type="button"
              onClick={() => selectRound(round)}
              className={`min-h-[44px] whitespace-nowrap rounded-lg px-2 py-2 text-xs tabular-nums transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:min-h-[40px] sm:px-3.5 sm:text-sm ${
                currentRound === round
                  ? 'bg-[#0891b2] font-medium text-white'
                  : 'bg-[#f0f9ff] text-[#475569] hover:bg-[#e0f2fe] hover:text-[#0e7490]'
              }`}
            >
              <span className="sm:hidden">{round}</span>
              <span className="hidden sm:inline">
                {copy.timer.roundPrefix} {round}
              </span>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => triggerBowl('soft')}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:min-h-[40px] sm:flex-none ${
              bowlResonating
                ? 'border-[#0891b2] bg-[#e0f2fe] text-[#0e7490]'
                : 'border-[#bae6fd] bg-white text-[#0e7490] hover:bg-[#f0f9ff]'
            }`}
          >
            <AudioLines className="h-4 w-4 shrink-0" />
            <span>{copy.timer.bowlButton}</span>
          </button>
          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-label={soundEnabled ? copy.timer.muteAria : copy.timer.unmuteAria}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#bae6fd] bg-white p-2 text-[#0e7490] transition-colors hover:bg-[#f0f9ff] focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:min-h-[40px] sm:min-w-[40px]"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-50" />}
          </button>
        </div>
      </div>

      {/* Airy Clock Display */}
      <div className="rounded-2xl bg-gradient-to-b from-[#f0f9ff]/90 to-[#f0fdfa]/70 px-4 py-8 text-center sm:px-6 sm:py-10">
        <div className="text-xs font-medium text-[#0891b2] sm:text-sm">
          {copy.timer.roundPrefix} {currentRound} · {activePhase.title} ({activePhase.durationLabel})
        </div>
        <div
          className="my-4 text-5xl font-light tracking-tight tabular-nums text-[#1e3a5f] sm:text-7xl"
          dir="ltr"
        >
          {formatClock(secondsLeft)}
        </div>

        {/* Hairline Progress Track */}
        <div className="mx-auto mt-5 h-1 max-w-sm overflow-hidden rounded-full bg-[#bae6fd]/60 sm:mt-6">
          <div
            className="h-full rounded-full bg-[#06b6d4] transition-transform duration-300"
            style={{
              width: '100%',
              transform: `scaleX(${progress / 100})`,
              transformOrigin: locale === 'he' ? 'right center' : 'left center',
            }}
          />
        </div>

        {/* Phase Switcher */}
        <div className="mt-5 grid grid-cols-3 gap-1.5 sm:mt-6 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2">
          {phases.map((phase, idx) => (
            <button
              key={phase.id}
              type="button"
              onClick={() => {
                setPhaseIndex(idx);
                setSecondsLeft(phaseDurationsSec[idx]);
              }}
              className={`min-h-[40px] rounded-lg px-2 py-1.5 text-[11px] tabular-nums transition-colors sm:whitespace-nowrap sm:px-3 sm:text-xs ${
                idx === phaseIndex
                  ? 'bg-white font-medium text-[#0e7490] shadow-xs'
                  : 'text-[#64748b] hover:text-[#0e7490]'
              }`}
            >
              {phase.durationLabel} · {phase.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Simple Controls */}
      <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
        <button
          type="button"
          onClick={toggleRun}
          className="col-span-2 inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0891b2] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0e7490] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0891b2] sm:col-span-1 sm:min-h-[44px] sm:min-w-[150px]"
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4 shrink-0" />
              <span>{copy.timer.pauseButton}</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 shrink-0" />
              <span>{copy.timer.playButton}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={nextPhase}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-white px-4 py-2.5 text-sm font-medium text-[#0e7490] transition-colors hover:bg-[#f0f9ff] focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:px-5"
        >
          <SkipForward className="h-4 w-4 shrink-0" />
          <span>{copy.timer.nextPhaseButton}</span>
        </button>

        <button
          type="button"
          onClick={resetRound}
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#bae6fd] bg-white px-4 py-2.5 text-sm font-medium text-[#475569] transition-colors hover:bg-[#f0f9ff] hover:text-[#0e7490] focus-visible:outline-2 focus-visible:outline-[#0891b2] sm:px-5"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>{copy.timer.resetButton}</span>
        </button>
      </div>
    </div>
  );
}
