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

/** Cozy, soft cat purring sound + warm "mrrp" when stroking the cat */
export function playCatPurr(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.48;

  // Low warm purr carrier (88 Hz + 132 Hz) modulated by a 26 Hz LFO
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(340, now);

  const envGain = ctx.createGain();
  envGain.gain.setValueAtTime(0.0001, now);
  envGain.gain.linearRampToValueAtTime(0.085, now + 0.08);
  envGain.gain.setValueAtTime(0.08, now + duration - 0.14);
  envGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  // Amplitude modulation node for classic rhythmic "prrrr" purr texture
  const amGain = ctx.createGain();
  amGain.gain.setValueAtTime(0.65, now);

  const lfo = ctx.createOscillator();
  const lfoDepth = ctx.createGain();
  lfo.type = 'sine';
  lfo.frequency.setValueAtTime(26, now);
  lfoDepth.gain.setValueAtTime(0.35, now);

  lfo.connect(lfoDepth);
  lfoDepth.connect(amGain.gain);

  const osc1 = ctx.createOscillator();
  osc1.type = 'triangle';
  osc1.frequency.setValueAtTime(92, now);
  osc1.frequency.linearRampToValueAtTime(102, now + duration * 0.6);
  osc1.frequency.linearRampToValueAtTime(86, now + duration);

  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(138, now);
  osc2.frequency.linearRampToValueAtTime(150, now + duration * 0.6);
  osc2.frequency.linearRampToValueAtTime(130, now + duration);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(amGain);
  amGain.connect(envGain);
  envGain.connect(ctx.destination);

  lfo.start(now);
  osc1.start(now);
  osc2.start(now);

  lfo.stop(now + duration + 0.03);
  osc1.stop(now + duration + 0.03);
  osc2.stop(now + duration + 0.03);

  // Delicate ascending "mrrp" overtone so small phone/laptop speakers clearly hear the cozy purr
  const mrrp = ctx.createOscillator();
  const mrrpGain = ctx.createGain();
  mrrp.type = 'sine';
  mrrp.frequency.setValueAtTime(415, now + 0.03);
  mrrp.frequency.exponentialRampToValueAtTime(587.33, now + 0.19);
  mrrpGain.gain.setValueAtTime(0.0001, now + 0.03);
  mrrpGain.gain.linearRampToValueAtTime(0.032, now + 0.07);
  mrrpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
  mrrp.connect(mrrpGain);
  mrrpGain.connect(ctx.destination);
  mrrp.start(now + 0.03);
  mrrp.stop(now + 0.26);
}

/** Cute kawaii soft "mew~" + warm chime when tapping/patting the cat */
export function playCatMeowChime(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Stylized gentle "mew~" formant-like glide
  const meowOsc = ctx.createOscillator();
  const meowFilter = ctx.createBiquadFilter();
  const meowGain = ctx.createGain();

  meowOsc.type = 'triangle';
  meowOsc.frequency.setValueAtTime(520, now);
  meowOsc.frequency.exponentialRampToValueAtTime(740, now + 0.09);
  meowOsc.frequency.exponentialRampToValueAtTime(585, now + 0.25);

  meowFilter.type = 'lowpass';
  meowFilter.frequency.setValueAtTime(1450, now);
  meowFilter.Q.setValueAtTime(2.2, now);

  meowGain.gain.setValueAtTime(0.0001, now);
  meowGain.gain.linearRampToValueAtTime(0.062, now + 0.03);
  meowGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

  meowOsc.connect(meowFilter);
  meowFilter.connect(meowGain);
  meowGain.connect(ctx.destination);

  meowOsc.start(now);
  meowOsc.stop(now + 0.3);

  // Warm joyful sparkle chime right after the meow
  const pentatonic = [587.33, 659.25, 783.99, 880.0, 1046.5];
  const base = pentatonic[Math.floor(Math.random() * pentatonic.length)];
  playTone(ctx, base, now + 0.06, 0.26, 0.045, 'sine');
  playTone(ctx, base * 1.25, now + 0.12, 0.3, 0.038, 'sine');
}

/** Magical 4-note celesta shimmer (4 leaves = 4 sparkling notes!) when selecting a four-leaf clover */
export function playCloverSparkle(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Tiny soft dewdrop pop at the start
  const pop = ctx.createOscillator();
  const popGain = ctx.createGain();
  pop.type = 'sine';
  pop.frequency.setValueAtTime(480, now);
  pop.frequency.exponentialRampToValueAtTime(860, now + 0.06);
  popGain.gain.setValueAtTime(0.0001, now);
  popGain.gain.linearRampToValueAtTime(0.055, now + 0.01);
  popGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
  pop.connect(popGain);
  popGain.connect(ctx.destination);
  pop.start(now);
  pop.stop(now + 0.1);

  // 4 ascending lucky-leaf bell sparkles
  const palettes = [
    [659.25, 783.99, 987.77, 1318.51], // E5 - G5 - B5 - E6 (airy Cmaj9)
    [587.33, 739.99, 880.0, 1174.66], // D5 - F#5 - A5 - D6 (bright Dmaj)
    [523.25, 659.25, 783.99, 1046.5], // C5 - E5 - G5 - C6 (classic warm chime)
  ];
  const chord = palettes[Math.floor(Math.random() * palettes.length)];

  chord.forEach((freq, idx) => {
    const t = now + 0.025 + idx * 0.052;
    playTone(ctx, freq, t, 0.34, 0.052, 'sine');
    playTone(ctx, freq * 2, t, 0.18, 0.014, 'triangle');
  });
}

/** Backwards-compatible alias */
export const playMascotChime = playCatMeowChime;
