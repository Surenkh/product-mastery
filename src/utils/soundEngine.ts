/**
 * Big Fat Product Notebook — Zero-Dependency Web Audio Stationery Foley Engine
 * Synthesizes warm, subtle physical paper, graphite pencil, felt-tip highlighter,
 * eraser, and rubber-stamp audio cues without external MP3 assets.
 */

const SOUND_STORAGE_KEY = 'pm_mastery_sound_v1';

let sharedCtx: AudioContext | null = null;
let cachedSoundEnabled: boolean | null = null;
const noiseBufferCache = new Map<string, AudioBuffer>();

export function getSoundEnabled(): boolean {
  if (cachedSoundEnabled !== null) return cachedSoundEnabled;
  try {
    const stored = window.localStorage.getItem(SOUND_STORAGE_KEY);
    cachedSoundEnabled = stored === 'off' ? false : true;
  } catch {
    cachedSoundEnabled = true;
  }
  return cachedSoundEnabled;
}

export function setSoundEnabled(enabled: boolean): void {
  cachedSoundEnabled = enabled;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    // Ignore storage errors
  }
}

function getAudioContext(): AudioContext | null {
  if (!getSoundEnabled() || typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    if (!sharedCtx) {
      sharedCtx = new AudioCtx();
    }
    if (sharedCtx.state === 'suspended') {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

function getCachedNoiseBuffer(
  ctx: AudioContext,
  cacheKey: string,
  durationSec: number,
  shaper?: (t: number, raw: number) => number
): AudioBuffer {
  const fullKey = `${cacheKey}:${ctx.sampleRate}`;
  const existing = noiseBufferCache.get(fullKey);
  if (existing) return existing;

  const sampleRate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) {
    const raw = Math.random() * 2 - 1;
    channel[i] = shaper ? shaper(i / sampleRate, raw) : raw;
  }
  noiseBufferCache.set(fullKey, buffer);
  return buffer;
}

/**
 * Graphite pencil scribbling a two-stroke cross-out across ruled notebook paper (~340ms).
 */
export function playPencilScratch(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.35;

  // Modulate white noise with paper-grain tooth roughness (~38Hz micro-ridges)
  const grainBuffer = getCachedNoiseBuffer(ctx, 'pencil-grain', duration, (t, raw) => {
    const tooth = 0.55 + 0.45 * Math.sin(2 * Math.PI * 38 * t + raw * 0.6);
    return raw * tooth;
  });

  const src = ctx.createBufferSource();
  src.buffer = grainBuffer;

  // Bandpass graphite scrape body
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.setValueAtTime(3.2, now);
  band.frequency.setValueAtTime(2100, now);
  band.frequency.linearRampToValueAtTime(3400, now + 0.14);
  band.frequency.linearRampToValueAtTime(2550, now + 0.21);
  band.frequency.linearRampToValueAtTime(3100, now + 0.32);

  const bandGain = ctx.createGain();
  bandGain.gain.setValueAtTime(0.001, now);
  // Stroke 1: primary left-to-right scribble (0–190ms)
  bandGain.gain.linearRampToValueAtTime(0.17, now + 0.025);
  bandGain.gain.linearRampToValueAtTime(0.13, now + 0.165);
  bandGain.gain.linearRampToValueAtTime(0.015, now + 0.195);
  // Stroke 2: quick sketchy return flick (205–335ms)
  bandGain.gain.linearRampToValueAtTime(0.11, now + 0.225);
  bandGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

  // Subtle high-frequency paper friction shimmer
  const high = ctx.createBiquadFilter();
  high.type = 'highpass';
  high.frequency.setValueAtTime(4800, now);

  const highGain = ctx.createGain();
  highGain.gain.setValueAtTime(0.001, now);
  highGain.gain.linearRampToValueAtTime(0.048, now + 0.03);
  highGain.gain.exponentialRampToValueAtTime(0.001, now + 0.33);

  src.connect(band);
  band.connect(bandGain);
  bandGain.connect(ctx.destination);

  src.connect(high);
  high.connect(highGain);
  highGain.connect(ctx.destination);

  src.start(now);
  src.stop(now + duration);
}

/**
 * Soft rubber eraser swoosh on unchecking a playbook step or resetting a quiz (~180ms).
 */
export function playEraserSwoosh(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = 0.19;
  let last = 0;
  const pinkBuffer = getCachedNoiseBuffer(ctx, 'eraser-pink', duration, (_t, raw) => {
    last = 0.72 * last + 0.28 * raw;
    return last * 1.4;
  });

  const src = ctx.createBufferSource();
  src.buffer = pinkBuffer;

  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.setValueAtTime(1.4, now);
  band.frequency.setValueAtTime(1650, now);
  band.frequency.exponentialRampToValueAtTime(640, now + 0.17);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.13, now + 0.022);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  src.connect(band);
  band.connect(gain);
  gain.connect(ctx.destination);

  src.start(now);
  src.stop(now + duration);
}

/**
 * Felt-tip highlighter swipe + gentle warm chime on a correct answer (~195ms).
 */
export function playHighlighterSwipe(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const buf = getCachedNoiseBuffer(ctx, 'white-0.16', 0.16);
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.setValueAtTime(4.5, now);
  band.frequency.setValueAtTime(1100, now);
  band.frequency.exponentialRampToValueAtTime(2450, now + 0.14);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.linearRampToValueAtTime(0.095, now + 0.02);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.155);

  src.connect(band);
  band.connect(noiseGain);
  noiseGain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.16);

  // Subtle warm two-note harmonic confirmation
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2400, now);
  lp.connect(ctx.destination);

  [
    { freq: 523.25, delay: 0.015 },
    { freq: 659.25, delay: 0.075 },
  ].forEach(({ freq, delay }) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(0.055, now + delay + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.14);
    osc.connect(g);
    g.connect(lp);
    osc.start(now + delay);
    osc.stop(now + delay + 0.15);
  });
}

/**
 * Crisp notebook page/tab flip rustle (~95ms).
 */
export function playPageFlip(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const buf = getCachedNoiseBuffer(ctx, 'white-0.10', 0.1);
  const src = ctx.createBufferSource();
  src.buffer = buf;

  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.Q.setValueAtTime(1.2, now);
  band.frequency.setValueAtTime(920, now);
  band.frequency.exponentialRampToValueAtTime(3200, now + 0.085);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.009);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.092);

  src.connect(band);
  band.connect(gain);
  gain.connect(ctx.destination);
  src.start(now);
  src.stop(now + 0.1);

  // Tiny paper-snap transient
  const snap = ctx.createOscillator();
  snap.type = 'sine';
  snap.frequency.setValueAtTime(185, now);
  snap.frequency.exponentialRampToValueAtTime(95, now + 0.025);
  const snapGain = ctx.createGain();
  snapGain.gain.setValueAtTime(0.045, now);
  snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.026);
  snap.connect(snapGain);
  snapGain.connect(ctx.destination);
  snap.start(now);
  snap.stop(now + 0.028);
}

/**
 * Gentle non-punishing double wooden-pencil tap on a wrong answer (~155ms).
 */
export function playWrongThud(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [
    { start: 240, end: 170, delay: 0, peak: 0.075 },
    { start: 195, end: 140, delay: 0.068, peak: 0.055 },
  ].forEach(({ start, end, delay, peak }) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(start, now + delay);
    osc.frequency.exponentialRampToValueAtTime(end, now + delay + 0.072);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(peak, now + delay + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.08);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + 0.085);
  });
}

/**
 * Celebratory rubber-ink "MASTERED!" stamp thud + warm ascending notebook chord (~620ms).
 */
export function playStampSlam(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // 1. Rubber-stamp thud on paper
  const thud = ctx.createOscillator();
  thud.type = 'sine';
  thud.frequency.setValueAtTime(155, now);
  thud.frequency.exponentialRampToValueAtTime(48, now + 0.095);

  const thudGain = ctx.createGain();
  thudGain.gain.setValueAtTime(0.2, now);
  thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  thud.connect(thudGain);
  thudGain.connect(ctx.destination);
  thud.start(now);
  thud.stop(now + 0.12);

  // Stamp ink-pad smack
  const smackBuf = getCachedNoiseBuffer(ctx, 'white-0.045', 0.045);
  const smackSrc = ctx.createBufferSource();
  smackSrc.buffer = smackBuf;
  const smackFilter = ctx.createBiquadFilter();
  smackFilter.type = 'bandpass';
  smackFilter.frequency.setValueAtTime(700, now);
  const smackGain = ctx.createGain();
  smackGain.gain.setValueAtTime(0.11, now);
  smackGain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);
  smackSrc.connect(smackFilter);
  smackFilter.connect(smackGain);
  smackGain.connect(ctx.destination);
  smackSrc.start(now);
  smackSrc.stop(now + 0.045);

  // 2. Warm joyful 3-step chord arpeggio
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(2800, now);
  lp.connect(ctx.destination);

  [
    { freq: 523.25, delay: 0.11, peak: 0.075 },
    { freq: 659.25, delay: 0.19, peak: 0.075 },
    { freq: 783.99, delay: 0.27, peak: 0.08 },
    { freq: 1174.66, delay: 0.27, peak: 0.042 },
  ].forEach(({ freq, delay, peak }) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(peak, now + delay + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.34);
    osc.connect(g);
    g.connect(lp);
    osc.start(now + delay);
    osc.stop(now + delay + 0.36);
  });
}

/**
 * Crisp ascending pen-spark chime for XP awards (~160ms).
 */
export function playXpSpark(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(3000, now);
  lp.connect(ctx.destination);

  [
    { freq: 659.25, delay: 0, peak: 0.048 },
    { freq: 880, delay: 0.055, peak: 0.056 },
  ].forEach(({ freq, delay, peak }) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(peak, now + delay + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.12);
    osc.connect(g);
    g.connect(lp);
    osc.start(now + delay);
    osc.stop(now + delay + 0.13);
  });
}

/**
 * Celebratory stationery collector badge stamp + warm 4-note major arpeggio (~580ms).
 */
export function playAchievementFanfare(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(3200, now);
  lp.connect(ctx.destination);

  [
    { freq: 523.25, delay: 0.01, peak: 0.068 },
    { freq: 659.25, delay: 0.085, peak: 0.068 },
    { freq: 783.99, delay: 0.16, peak: 0.072 },
    { freq: 1046.5, delay: 0.24, peak: 0.082 },
  ].forEach(({ freq, delay, peak }) => {
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now + delay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(peak, now + delay + 0.018);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.34);
    osc.connect(g);
    g.connect(lp);
    osc.start(now + delay);
    osc.stop(now + delay + 0.36);
  });
}

/**
 * Gentle sky-shield fifth shimmer when an auto-shield saves a missed day (~340ms).
 */
export function playShieldChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  [
    { freq: 440, delay: 0, peak: 0.055 },
    { freq: 659.25, delay: 0.09, peak: 0.055 },
  ].forEach(({ freq, delay, peak }) => {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now + delay);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now + delay);
    g.gain.linearRampToValueAtTime(peak, now + delay + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.26);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + 0.28);
  });
}
