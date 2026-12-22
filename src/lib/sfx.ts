import { useMemo, useSyncExternalStore } from "react";

/* =========================================================================
   Zero-dependency 8-bit SFX synthesizer (Web Audio API)
   - Muted by default; preference persisted in localStorage.
   - AudioContext is created/resumed only inside a user gesture.
   - Hover sounds never create a context (hover is not a user activation).
   ========================================================================= */

export const SFX_STORAGE_KEY = "atatiii-sfx-muted";

const MASTER_VOLUME = 0.12;
const HOVER_THROTTLE_MS = 70;
const GESTURE_EVENTS = ["pointerdown", "keydown", "touchend"] as const;

type AudioContextCtor = typeof AudioContext;

interface ToneOptions {
  readonly frequency: number;
  readonly endFrequency?: number;
  readonly duration: number;
  readonly delay?: number;
  readonly volume?: number;
  readonly type?: OscillatorType;
}

const isBrowser = typeof window !== "undefined";
const listeners = new Set<() => void>();

let audioContext: AudioContext | null = null;
let masterGain: GainNode | null = null;
let muted = readStoredMuted();
let lastHoverAt = 0;
let gestureListenersAttached = false;

function readStoredMuted(): boolean {
  if (!isBrowser) return true;
  try {
    // Only an explicit "false" un-mutes; anything else stays muted.
    return window.localStorage.getItem(SFX_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

function getAudioContextCtor(): AudioContextCtor | undefined {
  if (!isBrowser) return undefined;
  const legacyWindow = window as Window & { webkitAudioContext?: AudioContextCtor };
  return window.AudioContext ?? legacyWindow.webkitAudioContext;
}

function ensureContext(): AudioContext | null {
  if (audioContext) return audioContext;

  const Ctor = getAudioContextCtor();
  if (!Ctor) return null;

  try {
    const ctx = new Ctor();
    const gain = ctx.createGain();
    gain.gain.value = MASTER_VOLUME;
    gain.connect(ctx.destination);
    audioContext = ctx;
    masterGain = gain;
  } catch {
    audioContext = null;
    masterGain = null;
  }

  return audioContext;
}

function resumeContext(ctx: AudioContext): void {
  if (ctx.state === "suspended") {
    ctx.resume().catch(() => undefined);
  }
}

/** Called from user gestures: creates/resumes the context when sound is enabled. */
function unlockAudio(): void {
  if (muted) return;
  const ctx = ensureContext();
  if (ctx) resumeContext(ctx);
}

function handleGesture(): void {
  unlockAudio();
  if (audioContext?.state === "running") detachGestureListeners();
}

function attachGestureListeners(): void {
  if (!isBrowser || gestureListenersAttached) return;
  GESTURE_EVENTS.forEach((type) =>
    window.addEventListener(type, handleGesture, { capture: true, passive: true }),
  );
  gestureListenersAttached = true;
}

function detachGestureListeners(): void {
  if (!isBrowser || !gestureListenersAttached) return;
  GESTURE_EVENTS.forEach((type) =>
    window.removeEventListener(type, handleGesture, { capture: true }),
  );
  gestureListenersAttached = false;
}

attachGestureListeners();

/** Gesture-driven sounds: may create/resume the context. */
function getGestureContext(): AudioContext | null {
  if (muted) return null;
  const ctx = ensureContext();
  if (!ctx || !masterGain) return null;
  resumeContext(ctx);
  return ctx;
}

/** Passive sounds (hover): only play on an already-running context. */
function getRunningContext(): AudioContext | null {
  if (muted || !audioContext || !masterGain) return null;
  return audioContext.state === "running" ? audioContext : null;
}

function tone(ctx: AudioContext, options: ToneOptions): void {
  if (!masterGain) return;

  const start = ctx.currentTime + (options.delay ?? 0);
  const end = start + options.duration;
  const peak = Math.max(0.0001, options.volume ?? 0.3);

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = options.type ?? "square";
  oscillator.frequency.setValueAtTime(options.frequency, start);
  if (options.endFrequency !== undefined) {
    oscillator.frequency.exponentialRampToValueAtTime(Math.max(1, options.endFrequency), end);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(peak, start + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, end);

  oscillator.connect(gain);
  gain.connect(masterGain);

  oscillator.onended = () => {
    oscillator.disconnect();
    gain.disconnect();
  };

  oscillator.start(start);
  oscillator.stop(end + 0.02);
}

/* ---------- Public sound API ---------- */

export function playHover(): void {
  const now = Date.now();
  if (now - lastHoverAt < HOVER_THROTTLE_MS) return;
  lastHoverAt = now;

  const ctx = getRunningContext();
  if (!ctx) return;
  tone(ctx, { frequency: 1320, duration: 0.03, volume: 0.18 });
}

export function playClick(): void {
  const ctx = getGestureContext();
  if (!ctx) return;
  tone(ctx, { frequency: 880, duration: 0.04, volume: 0.32 });
  tone(ctx, { frequency: 1320, duration: 0.05, delay: 0.04, volume: 0.28 });
}

export function playToggle(on: boolean): void {
  const ctx = getGestureContext();
  if (!ctx) return;
  const [first, second] = on ? [523.25, 783.99] : [783.99, 392];
  tone(ctx, { frequency: first, duration: 0.07, volume: 0.3 });
  tone(ctx, { frequency: second, duration: 0.09, delay: 0.07, volume: 0.3 });
}

export function playOpen(): void {
  const ctx = getGestureContext();
  if (!ctx) return;
  [392, 523.25, 659.25, 783.99].forEach((frequency, index) => {
    tone(ctx, { frequency, duration: 0.08, delay: index * 0.045, volume: 0.25 });
  });
}

/* ---------- Mute store ---------- */

function emit(): void {
  listeners.forEach((listener) => listener());
}

export function isSfxMuted(): boolean {
  return muted;
}

export function setSfxMuted(next: boolean): void {
  if (next === muted) return;
  muted = next;

  try {
    window.localStorage.setItem(SFX_STORAGE_KEY, String(next));
  } catch {
    // Storage unavailable — preference applies for this session only.
  }

  if (!next) {
    // Un-muting always happens inside a click/keypress → safe to unlock now.
    unlockAudio();
    attachGestureListeners();
  }

  emit();
}

/** Toggle with audible feedback: plays "on" after unmuting, "off" before muting. */
export function toggleSfxMuted(): void {
  if (muted) {
    setSfxMuted(false);
    playToggle(true);
  } else {
    playToggle(false);
    setSfxMuted(true);
  }
}

function handleStorage(event: StorageEvent): void {
  if (event.key !== SFX_STORAGE_KEY) return;
  const next = event.newValue !== "false";
  if (next !== muted) {
    muted = next;
    emit();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1 && isBrowser) window.addEventListener("storage", handleStorage);

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && isBrowser) window.removeEventListener("storage", handleStorage);
  };
}

export interface UseSfxResult {
  readonly muted: boolean;
  readonly setMuted: (muted: boolean) => void;
  readonly toggleMuted: () => void;
  readonly playHover: () => void;
  readonly playClick: () => void;
  readonly playToggle: (on: boolean) => void;
  readonly playOpen: () => void;
}

export function useSfx(): UseSfxResult {
  const isMuted = useSyncExternalStore(subscribe, isSfxMuted, () => true);

  return useMemo(
    () => ({
      muted: isMuted,
      setMuted: setSfxMuted,
      toggleMuted: toggleSfxMuted,
      playHover,
      playClick,
      playToggle,
      playOpen,
    }),
    [isMuted],
  );
}
