import { useEffect, useState } from "react";
import { LATIN_PIXEL_PROPS } from "../../i18n/LanguageContext";

/**
 * Fresh-load boot splash (~1300ms).
 *
 * - Runs on every fresh page load/reload so the cycling dot-matrix binary
 *   string and scrambling `LOADING...` splash are clearly readable.
 * - Skipped under `prefers-reduced-motion`.
 */

const TOTAL_MS = 1300;
const SCRAMBLE_MS = 620;
const BINARY_INTERVAL_MS = 180;
const BINARY_FRAMES = [
  "01010110",
  "10101001",
  "01100101",
  "11001010",
  "01010110",
] as const;
const GLYPHS = "!<>-_\\/[]{}=+*^?#$%&@0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? "!";
}

export function BootLoader() {
  const [phase, setPhase] = useState<"idle" | "scramble" | "fade" | "done">(() =>
    prefersReducedMotion() ? "done" : "idle",
  );
  const [display, setDisplay] = useState("LOADING...");
  const [binaryIdx, setBinaryIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setPhase("done");
      return;
    }

    setPhase("idle");

    // Schedule: idle → scramble → fade → done (~1300ms total)
    const scrambleStart = 450;
    const fadeStart = 1120;
    const doneAt = TOTAL_MS;

    const t1 = window.setTimeout(() => setPhase("scramble"), scrambleStart);
    const t2 = window.setTimeout(() => setPhase("fade"), fadeStart);
    const t3 = window.setTimeout(() => setPhase("done"), doneAt);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    if (phase === "done") return;
    const id = window.setInterval(() => {
      setBinaryIdx((i) => (i + 1) % BINARY_FRAMES.length);
    }, BINARY_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "scramble") {
      setDisplay("LOADING...");
      return;
    }
    const start = performance.now();
    let raf = 0;
    const source = "LOADING...";
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / SCRAMBLE_MS);
      const resolved = Math.floor(t * source.length);
      let out = "";
      for (let i = 0; i < source.length; i++) {
        const ch = source[i] ?? "";
        out += i < resolved || ch === "." ? ch : randomGlyph();
      }
      setDisplay(out);
      if (t < 1) raf = requestAnimationFrame(step);
      else setDisplay(source);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  if (phase === "done") return null;

  const currentBinary = BINARY_FRAMES[binaryIdx] ?? "01010110";

  return (
    <div
      aria-hidden="true"
      className={[
        "fixed inset-0 z-[9998] flex flex-col items-center justify-center gap-5",
        "bg-wash-charcoal text-on-wash transition-opacity duration-150",
        phase === "fade" ? "opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <span
        className="pixel-label relative inline-flex items-center gap-1.5 border border-on-wash/30 bg-wash-charcoal px-3 py-2 text-sm tracking-[0.28em] text-on-wash"
        style={{
          backgroundImage:
            "radial-gradient(rgb(255 255 255 / 0.16) 1px, transparent 1px)",
          backgroundSize: "4px 4px",
          textShadow: "0 0 8px rgb(255 255 255 / 0.45)",
        }}
        {...LATIN_PIXEL_PROPS}
      >
        {currentBinary}
      </span>
      <span
        className="pixel-label text-xs tracking-[0.2em] text-on-wash/80"
        {...LATIN_PIXEL_PROPS}
        aria-live="polite"
      >
        {display}
      </span>
    </div>
  );
}
