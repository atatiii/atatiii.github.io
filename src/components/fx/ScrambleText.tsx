import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Kinetic text effect for both Latin/numeric and Persian/Arabic strings:
 *
 * - Latin / numeric strings: stepped ASCII cipher scramble (~280ms).
 * - Persian / Arabic strings (`/[\u0600-\u06FF]/`): stepped CSS pixel-glitch
 *   (`pixel-glitch-rtl`, 5 frames via `steps(1, end)`) that shifts ±2px with a
 *   chromatic split and brief flicker without ever breaking cursive ligatures,
 *   ZWNJ compounds, or switching fonts.
 * - `trigger="hover"` animates on mouseenter and resolves on mouseleave.
 * - `trigger="mount"` animates once on mount; `trigger="change"` on text change.
 * - `active?: boolean` provides controlled triggering (e.g. parent card hover)
 *   and re-triggers cleanly on every false -> true transition.
 * - Fully disabled under `prefers-reduced-motion: reduce`.
 */

export type ScrambleTrigger = "hover" | "mount" | "change";

export interface ScrambleTextProps {
  readonly text: string;
  readonly trigger?: ScrambleTrigger;
  /** Controlled trigger: when provided, animates whenever `active` flips true
   *  and resolves cleanly when `active` flips false (e.g. parent card hover). */
  readonly active?: boolean;
  readonly duration?: number;
  readonly className?: string;
  /** Rendered element tag. Defaults to `span`. */
  readonly as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "strong" | "em";
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const SHORT_GLYPHS = "01#X/%@[]";
const SHORT_LEN_THRESHOLD = 12;
const SHORT_CHAOS_MS = 220;
const SHORT_RESOLVE_MS = 260;
const FRAME_INTERVAL_MS = 35;

function hasPersianOrArabic(text: string): boolean {
  // Arabic block + Supplement + Extended-A/B + Presentation Forms-A/B
  // + Arabic Mathematical Alphabetic Symbols (must use \u{...} with /u flag).
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u{1EE00}-\u{1EEFF}]/u.test(
    text,
  );
}

function randomGlyph(charset: string): string {
  return charset[Math.floor(Math.random() * charset.length)] ?? "#";
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

export function ScrambleText({
  text,
  trigger = "hover",
  active,
  duration = 300,
  className = "",
  as = "span",
}: ScrambleTextProps) {
  const isPersian = hasPersianOrArabic(text);
  const source = isPersian ? text : text.toUpperCase();

  const [display, setDisplay] = useState(source);
  // 0 = idle, 1 = glitch track A, 2 = glitch track B (alternating restarts CSS keyframes cleanly without remounting)
  const [glitchSlot, setGlitchSlot] = useState<0 | 1 | 2>(0);
  const rafRef = useRef<number | null>(null);
  const glitchTimerRef = useRef<number | null>(null);
  const lastGlitchSlotRef = useRef<1 | 2>(2);

  // Keep displayed string synced when `text` prop changes (e.g. language toggle)
  useEffect(() => {
    setDisplay(source);
  }, [source]);

  const stopAscii = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setDisplay(source);
  }, [source]);

  const stopGlitch = useCallback(() => {
    if (glitchTimerRef.current !== null) {
      window.clearTimeout(glitchTimerRef.current);
      glitchTimerRef.current = null;
    }
    setGlitchSlot(0);
  }, []);

  const runGlitch = useCallback(() => {
    if (prefersReducedMotion()) {
      setGlitchSlot(0);
      return;
    }
    if (glitchTimerRef.current !== null) {
      window.clearTimeout(glitchTimerRef.current);
      glitchTimerRef.current = null;
    }
    const nextSlot: 1 | 2 = lastGlitchSlotRef.current === 1 ? 2 : 1;
    lastGlitchSlotRef.current = nextSlot;
    setGlitchSlot(nextSlot);

    glitchTimerRef.current = window.setTimeout(() => {
      setGlitchSlot(0);
      glitchTimerRef.current = null;
    }, duration + 40);
  }, [duration]);

  const runAscii = useCallback(() => {
    if (prefersReducedMotion()) {
      setDisplay(source);
      return;
    }
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    const len = source.length;
    const isShort = len <= SHORT_LEN_THRESHOLD;
    const charset = isShort ? SHORT_GLYPHS : GLYPHS;
    const totalMs = isShort ? SHORT_CHAOS_MS + SHORT_RESOLVE_MS : duration;
    const start = performance.now();
    let lastTick = -FRAME_INTERVAL_MS;

    const buildFrame = (resolved: number): string => {
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = source[i] ?? "";
        out += i < resolved || ch === " " ? ch : randomGlyph(charset);
      }
      return out;
    };

    const step = (now: number) => {
      const elapsed = now - start;

      if (elapsed >= totalMs) {
        setDisplay(source);
        rafRef.current = null;
        return;
      }

      if (elapsed - lastTick >= FRAME_INTERVAL_MS) {
        lastTick = elapsed;
        let resolved = 0;
        if (isShort) {
          resolved =
            elapsed < SHORT_CHAOS_MS
              ? 0
              : Math.floor(((elapsed - SHORT_CHAOS_MS) / SHORT_RESOLVE_MS) * len);
        } else {
          resolved = Math.floor((elapsed / totalMs) * len);
        }
        setDisplay(buildFrame(resolved));
      }

      rafRef.current = requestAnimationFrame(step);
    };

    // Paint initial scrambled frame immediately on trigger
    setDisplay(buildFrame(0));
    lastTick = 0;
    rafRef.current = requestAnimationFrame(step);
  }, [duration, source]);

  const run = useCallback(() => {
    if (isPersian) {
      runGlitch();
    } else {
      runAscii();
    }
  }, [isPersian, runAscii, runGlitch]);

  const stop = useCallback(() => {
    if (isPersian) {
      stopGlitch();
    } else {
      stopAscii();
    }
  }, [isPersian, stopAscii, stopGlitch]);

  useEffect(() => {
    if (active !== undefined) return;
    if (trigger === "mount" || trigger === "change") {
      run();
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (glitchTimerRef.current !== null) {
        window.clearTimeout(glitchTimerRef.current);
        glitchTimerRef.current = null;
      }
    };
  }, [text, trigger, active, run]);

  useEffect(() => {
    if (active === undefined) return;
    if (active) {
      run();
    } else {
      stop();
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (glitchTimerRef.current !== null) {
        window.clearTimeout(glitchTimerRef.current);
        glitchTimerRef.current = null;
      }
    };
  }, [active, text, run, stop]);

  const Tag = as;

  const glitchClass =
    isPersian && glitchSlot === 1
      ? "pixel-glitch-rtl"
      : isPersian && glitchSlot === 2
        ? "pixel-glitch-rtl pixel-glitch-rtl--alt"
        : "";

  const composedClass = [className, glitchClass].filter(Boolean).join(" ");
  const glitchStyle =
    isPersian && glitchSlot > 0
      ? ({ "--glitch-duration": `${duration}ms` } as React.CSSProperties)
      : undefined;

  if (active === undefined && trigger === "hover") {
    return (
      <Tag
        className={composedClass}
        style={glitchStyle}
        data-glitch={glitchSlot > 0 ? "active" : undefined}
        onMouseEnter={run}
        onMouseLeave={stop}
        onAnimationEnd={isPersian ? stopGlitch : undefined}
      >
        {isPersian ? text : display}
      </Tag>
    );
  }

  return (
    <Tag
      className={composedClass}
      style={glitchStyle}
      data-glitch={glitchSlot > 0 ? "active" : undefined}
      onAnimationEnd={isPersian ? stopGlitch : undefined}
    >
      {isPersian ? text : display}
    </Tag>
  );
}
