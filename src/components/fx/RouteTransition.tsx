import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { LATIN_PIXEL_PROPS } from "../../i18n/LanguageContext";
import { useTheme } from "../../lib/theme";

/**
 * Universal ~500ms glitch transition on every `location.pathname` change
 * across the entire app (`/`, `/projects`, `/projects/:slug`, `/about`, `/contact`).
 *
 * - Skips initial mount (handled by `BootLoader`) and hash-only changes.
 * - Matches `BootLoader`'s visual aesthetic: cycling dot-matrix binary +
 *   scrambling `LOADING...` / ASCII glitch line, fading out at 400ms.
 * - Theme-aware: dark backdrop + light ink in Dark Mode, crisp light backdrop
 *   (`#F6F6F4`) + dark ink (`#111111`) in Light Mode (no harsh black flash).
 * - Bypassed under `prefers-reduced-motion: reduce`.
 */

const TOTAL_MS = 500;
const FADE_AT_MS = 400;
const BINARY_INTERVAL_MS = 85;
const SCRAMBLE_INTERVAL_MS = 35;

const BINARY_FRAMES = [
  "01010110",
  "0110010",
  "10101001",
  "01100101",
  "11001010",
] as const;

const TARGET_LABEL = "LOADING...";
const GLYPHS = "01#X/%@[]!<>-_\\/{}=+*^?";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

function makeScrambleFrame(progress: number): string {
  const len = TARGET_LABEL.length;
  const resolved = progress < 0.45 ? 0 : Math.floor(((progress - 0.45) / 0.55) * len);
  let out = "";
  for (let i = 0; i < len; i++) {
    const ch = TARGET_LABEL[i] ?? "";
    if (i < resolved || ch === ".") {
      out += ch;
    } else {
      out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "#";
    }
  }
  return out;
}

export function RouteTransition() {
  const { pathname } = useLocation();
  const { isDark } = useTheme();
  const prevPathRef = useRef<string>(pathname);
  const [phase, setPhase] = useState<"hidden" | "show" | "fade">("hidden");
  const [binaryIdx, setBinaryIdx] = useState(0);
  const [display, setDisplay] = useState<string>(() => makeScrambleFrame(0));

  useEffect(() => {
    const prev = prevPathRef.current;
    prevPathRef.current = pathname;

    // Skip initial mount (handled by BootLoader) and hash-only changes.
    if (prev === pathname) return;
    if (prefersReducedMotion()) return;

    setPhase("show");
    setBinaryIdx(0);
    setDisplay(makeScrambleFrame(0));

    const fadeTimer = window.setTimeout(() => setPhase("fade"), FADE_AT_MS);
    const doneTimer = window.setTimeout(() => setPhase("hidden"), TOTAL_MS);
    const binaryTimer = window.setInterval(() => {
      setBinaryIdx((i) => (i + 1) % BINARY_FRAMES.length);
    }, BINARY_INTERVAL_MS);

    const start = performance.now();
    let raf = 0;
    let lastTick = 0;
    const step = (now: number) => {
      const elapsed = now - start;
      if (now - lastTick >= SCRAMBLE_INTERVAL_MS) {
        lastTick = now;
        setDisplay(makeScrambleFrame(Math.min(1, elapsed / FADE_AT_MS)));
      }
      if (elapsed < FADE_AT_MS) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(TARGET_LABEL);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      window.clearInterval(binaryTimer);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  if (phase === "hidden") return null;

  const currentBinary = BINARY_FRAMES[binaryIdx] ?? "01010110";

  return (
    <div
      aria-hidden="true"
      data-route-transition={phase}
      className={[
        "pointer-events-none fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-4",
        "transition-opacity duration-100",
        phase === "fade" ? "opacity-0" : "opacity-100",
      ].join(" ")}
      style={{
        backgroundColor: isDark ? "#18181a" : "#F6F6F4",
        color: isDark ? "#ffffff" : "#111111",
      }}
    >
      <span
        className="pixel-label inline-flex items-center overflow-visible border px-3 py-2 text-[12px] leading-[1.45] tracking-[0.28em]"
        style={{
          borderColor: isDark ? "rgb(255 255 255 / 0.3)" : "rgb(17 17 17 / 0.28)",
          backgroundColor: isDark ? "#18181a" : "#F6F6F4",
          backgroundImage: isDark
            ? "radial-gradient(rgb(255 255 255 / 0.16) 1px, transparent 1px)"
            : "radial-gradient(rgb(17 17 17 / 0.14) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
          textShadow: isDark
            ? "0 0 8px rgb(255 255 255 / 0.45)"
            : "0 0 6px rgb(17 17 17 / 0.12)",
        }}
        {...LATIN_PIXEL_PROPS}
      >
        {currentBinary}
      </span>
      <span
        className="pixel-label overflow-visible text-[12px] leading-[1.45] tracking-[0.2em]"
        style={{ opacity: isDark ? 0.82 : 0.78 }}
        {...LATIN_PIXEL_PROPS}
      >
        {display}
      </span>
    </div>
  );
}
