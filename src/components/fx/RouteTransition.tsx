import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { LATIN_PIXEL_PROPS } from "../../i18n/LanguageContext";

/**
 * Snappy ~280ms binary flash transition when navigating into or out of
 * `/projects/:slug` detail pages.
 *
 * - Crisp white dot-matrix `0110010` badge over a fast-scrambling ASCII line.
 * - Skipped under `prefers-reduced-motion`.
 */

const TOTAL_MS = 280;
const FADE_AT_MS = 210;
const BINARY = "0110010";
const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const SCRAMBLE_LEN = 10;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

function isProjectDetailPath(pathname: string): boolean {
  return /^\/projects\/[^/]+/.test(pathname);
}

function makeScrambleString(): string {
  let out = "";
  for (let i = 0; i < SCRAMBLE_LEN; i++) {
    out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "0";
  }
  return out;
}

export function RouteTransition() {
  const { pathname } = useLocation();
  const prevPathRef = useRef<string>(pathname);
  const [phase, setPhase] = useState<"hidden" | "show" | "fade">("hidden");
  const [glyphs, setGlyphs] = useState<string>(makeScrambleString);

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    if (prev === pathname) return;
    if (!isProjectDetailPath(prev) && !isProjectDetailPath(pathname)) return;
    if (prefersReducedMotion()) return;

    setPhase("show");
    setGlyphs(makeScrambleString());

    const fadeTimer = window.setTimeout(() => setPhase("fade"), FADE_AT_MS);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), TOTAL_MS);

    let raf = 0;
    let lastTick = 0;
    const step = (now: number) => {
      if (now - lastTick >= 35) {
        lastTick = now;
        setGlyphs(makeScrambleString());
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  if (phase === "hidden") return null;

  return (
    <div
      aria-hidden="true"
      className={[
        "pointer-events-none fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-4",
        "bg-wash-charcoal text-on-wash transition-opacity duration-75",
        phase === "fade" ? "opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <span
        className="pixel-label inline-flex items-center border border-on-wash/30 bg-wash-charcoal px-3 py-2 text-sm tracking-[0.28em] text-on-wash"
        style={{
          backgroundImage:
            "radial-gradient(rgb(255 255 255 / 0.16) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
          textShadow: "0 0 8px rgb(255 255 255 / 0.45)",
        }}
        {...LATIN_PIXEL_PROPS}
      >
        {BINARY}
      </span>
      <span
        className="pixel-label text-[11px] tracking-[0.2em] text-on-wash/80"
        {...LATIN_PIXEL_PROPS}
      >
        {glyphs}
      </span>
    </div>
  );
}
