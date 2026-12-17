// Gentle Web Audio API sound effects (zero external audio files needed)

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;

  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Ignore autoplay blocks until next user interaction
    });
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  volume = 0.08,
  type: OscillatorType = 'sine'
) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

/** Soft pastel bubble pop */
export function playPop(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(760, now + 0.08);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.07, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

/** Cheerful wind-chime arpeggio on gift unboxing */
export function playUnboxChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  // C5 - E5 - G5 - B5 - C6 warm pentatonic-major sparkle
  const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, now + idx * 0.075, 0.45, 0.065, 'sine');
    playTone(ctx, freq * 2, now + idx * 0.075, 0.25, 0.018, 'triangle');
  });
}

/** Celebratory warm fanfare when activating 100% Luck Package */
export function playActivateFanfare(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const sequence = [
    { freq: 523.25, offset: 0, dur: 0.3 },
    { freq: 659.25, offset: 0.09, dur: 0.3 },
    { freq: 783.99, offset: 0.18, dur: 0.32 },
    { freq: 1046.5, offset: 0.28, dur: 0.65 },
    { freq: 1318.5, offset: 0.36, dur: 0.7 },
  ];

  sequence.forEach((n) => {
    playTone(ctx, n.freq, now + n.offset, n.dur, 0.07, 'sine');
    playTone(ctx, n.freq * 1.5, now + n.offset + 0.01, n.dur * 0.6, 0.015, 'triangle');
  });
}

/** Cute little chime when petting the lucky mascot */
export function playMascotChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const pentatonic = [587.33, 659.25, 783.99, 880.0, 1046.5];
  const base = pentatonic[Math.floor(Math.random() * pentatonic.length)];
  playTone(ctx, base, now, 0.24, 0.06, 'sine');
  playTone(ctx, base * 1.25, now + 0.06, 0.28, 0.045, 'sine');
}
