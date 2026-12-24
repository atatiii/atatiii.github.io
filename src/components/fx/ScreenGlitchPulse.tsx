import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../lib/theme";

export const GLITCH_PULSE_EVENT = "atatiii:glitch-pulse";

const PULSE_MS = 280;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

/**
 * Full-viewport ~280ms stepped CRT screen glitch pulse triggered by
 * `window.dispatchEvent(new CustomEvent("atatiii:glitch-pulse"))`.
 *
 * - Renders a subtle CRT scanline wash + 3 chromatic slice bands using
 *   `--vibe-accent`, `#00e5ff`, and `#ff1e4f` with stepped ±2px shifts.
 * - Theme-aware alphas keep it crisp in both Dark and Light modes without glare.
 * - Completely skipped under `prefers-reduced-motion: reduce`.
 * - Unmounts cleanly after 280ms so idle cost is zero.
 */
export function ScreenGlitchPulse() {
  const { isDark } = useTheme();
  const [pulseId, setPulseId] = useState(0);
  const [active, setActive] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const onPulse = () => {
      if (prefersReducedMotion()) return;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      setPulseId((n) => n + 1);
      setActive(true);
      timerRef.current = window.setTimeout(() => {
        setActive(false);
        timerRef.current = null;
      }, PULSE_MS);
    };

    window.addEventListener(GLITCH_PULSE_EVENT, onPulse);
    return () => {
      window.removeEventListener(GLITCH_PULSE_EVENT, onPulse);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, []);

  if (!active) return null;

  return (
    <div
      key={pulseId}
      aria-hidden="true"
      data-glitch-pulse="active"
      className="screen-glitch-overlay pointer-events-none fixed inset-0 z-[9997] overflow-hidden"
      style={
        {
          "--glitch-scan-alpha": isDark ? "0.14" : "0.08",
          "--glitch-band-alpha": isDark ? "0.28" : "0.22",
        } as React.CSSProperties
      }
    >
      {/* Subtle horizontal CRT scanline wash */}
      <div className="screen-glitch-scanlines absolute inset-0" />

      {/* 3 snappy chromatic slice bands */}
      <div className="screen-glitch-band screen-glitch-band--1" />
      <div className="screen-glitch-band screen-glitch-band--2" />
      <div className="screen-glitch-band screen-glitch-band--3" />
    </div>
  );
}
