import { useEffect, useRef, useState } from "react";

/**
 * Latin/numeric cipher-scramble text.
 *
 * - Never scrambles Persian/Arabic Unicode (`/[\u0600-\u06FF]/`) so RTL
 *   ligatures and ZWNJ compounds stay intact — the component renders
 *   the source string untouched in that case.
 * - `trigger="hover"` scrambles on mouseenter and resolves on mouseleave.
 * - `trigger="mount"` scrambles once when the component mounts.
 * - `trigger="change"` scrambles whenever `text` changes.
 * - Duration defaults to ~280ms with stepped character reveal.
 */

export type ScrambleTrigger = "hover" | "mount" | "change";

export interface ScrambleTextProps {
  readonly text: string;
  readonly trigger?: ScrambleTrigger;
  /** Controlled trigger: when provided, scrambles whenever `active` flips true
   *  and resolves cleanly when `active` flips false (e.g. parent card hover). */
  readonly active?: boolean;
  readonly duration?: number;
  readonly className?: string;
  /** Rendered element tag. Defaults to `span`. */
  readonly as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "strong" | "em";
}

const GLYPHS = "!<>-_\\/[]{}—=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function hasPersianOrArabic(text: string): boolean {
  // Arabic block + Supplement + Extended-A/B + Presentation Forms-A/B
  // + Arabic Mathematical Alphabetic Symbols.
  return /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF\u1EE00-\u1EEFF]/.test(text);
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "!";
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
  duration = 280,
  className = "",
  as = "span",
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const bypass = hasPersianOrArabic(text);
  const source = bypass ? text : text.toUpperCase();

  const stop = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setDisplay(source);
  };

  const run = () => {
    if (bypass || prefersReducedMotion()) {
      setDisplay(source);
      return;
    }
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    const len = source.length;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const resolved = Math.floor(t * len);
      let out = "";
      for (let i = 0; i < len; i++) {
        const ch = source[i] ?? "";
        out += i < resolved || ch === " " ? ch : randomGlyph();
      }
      setDisplay(out);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(source);
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (active !== undefined) return;
    if (trigger === "mount" || trigger === "change") {
      run();
    }
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, trigger, active]);

  useEffect(() => {
    if (active === undefined) return;
    if (active) {
      run();
    } else {
      stop();
    }
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, text]);

  const Tag = as;

  if (bypass) {
    return <Tag className={className}>{text}</Tag>;
  }

  if (active === undefined && trigger === "hover") {
    return (
      <Tag className={className} onMouseEnter={run} onMouseLeave={stop}>
        {display}
      </Tag>
    );
  }

  return <Tag className={className}>{display}</Tag>;
}
