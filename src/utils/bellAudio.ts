/**
 * Synthesizes an authentic hand-hammered Tibetan singing bowl resonance
 * using layered inharmonic bronze partials, slow acoustic beating, and a soft felt-mallet attack.
 */
let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function strikeTibetanBowl(ctx: AudioContext, startTime: number, baseFreq: number): void {
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.85, startTime);
  masterGain.connect(ctx.destination);

  // Soft felt-mallet initial strike warmth
  const malletOsc = ctx.createOscillator();
  const malletGain = ctx.createGain();
  malletOsc.type = 'triangle';
  malletOsc.frequency.setValueAtTime(baseFreq * 0.72, startTime);
  malletOsc.frequency.exponentialRampToValueAtTime(baseFreq * 0.45, startTime + 0.14);

  malletGain.gain.setValueAtTime(0.0001, startTime);
  malletGain.gain.linearRampToValueAtTime(0.08, startTime + 0.012);
  malletGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.16);

  malletOsc.connect(malletGain);
  malletGain.connect(masterGain);
  malletOsc.start(startTime);
  malletOsc.stop(startTime + 0.18);

  // Hand-hammered Tibetan bowl inharmonic partials with natural acoustic beating
  const partials = [
    // Deep warm fundamental pair (slow shimmering beat ~1.6Hz)
    { freq: baseFreq, gain: 0.22, attack: 0.045, decay: 6.8 },
    { freq: baseFreq + 1.65, gain: 0.16, attack: 0.06, decay: 6.4 },
    // Characteristic bronze singing overtone (~2.76x fundamental, gentle shimmer ~2.1Hz)
    { freq: baseFreq * 2.756, gain: 0.11, attack: 0.035, decay: 5.2 },
    { freq: baseFreq * 2.756 + 2.1, gain: 0.085, attack: 0.05, decay: 4.9 },
    // Upper crystalline rim partial (~5.40x fundamental)
    { freq: baseFreq * 5.404, gain: 0.032, attack: 0.02, decay: 3.1 },
    { freq: baseFreq * 5.404 + 2.9, gain: 0.022, attack: 0.03, decay: 2.8 },
  ];

  partials.forEach(({ freq, gain: peakGain, attack, decay }) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gainNode.gain.setValueAtTime(0.0001, startTime);
    gainNode.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + decay);

    osc.connect(gainNode);
    gainNode.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + decay + 0.1);
  });
}

export function playTibetanBowl(variant: 'soft' | 'roundEnd' = 'soft'): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  if (variant === 'roundEnd') {
    // Two deep unhurried strikes to signal round completion
    strikeTibetanBowl(ctx, now, 196);
    strikeTibetanBowl(ctx, now + 1.45, 196);
  } else {
    // Single warm resonant strike for start / phase transitions
    strikeTibetanBowl(ctx, now, 216);
  }
}
