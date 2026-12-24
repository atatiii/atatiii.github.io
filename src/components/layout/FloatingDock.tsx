import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover } from "../../lib/sfx";
import { GLITCH_PULSE_EVENT } from "../fx/ScreenGlitchPulse";

/**
 * Bottom-end floating pixel dock with 3 controls:
 *   1. Contact link
 *   2. Pixel Face Screen-Glitch Pulse trigger (`^_^` → `o_o` / `>_<`)
 *   3. Back-to-Top button
 *
 * Recolors with `--vibe-accent` when a project vibe is active.
 */

type PixelFace = "^_^" | "o_o" | ">_<";

const FACE_RESET_MS = 350;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

export function FloatingDock() {
  const { language, t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [face, setFace] = useState<PixelFace>("^_^");
  const altFaceRef = useRef<boolean>(false);
  const faceTimerRef = useRef<number | null>(null);

  const glitchLabel = language === "fa" ? "پالس گلیچ" : "Glitch Pulse";

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (faceTimerRef.current !== null) {
        window.clearTimeout(faceTimerRef.current);
      }
    };
  }, []);

  const triggerGlitchPulse = () => {
    playClick();
    altFaceRef.current = !altFaceRef.current;
    setFace(altFaceRef.current ? "o_o" : ">_<");

    if (faceTimerRef.current !== null) {
      window.clearTimeout(faceTimerRef.current);
    }
    faceTimerRef.current = window.setTimeout(() => {
      setFace("^_^");
      faceTimerRef.current = null;
    }, FACE_RESET_MS);

    window.dispatchEvent(new CustomEvent(GLITCH_PULSE_EVENT));
  };

  const backToTop = () => {
    playClick();
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <nav
      aria-label="Quick actions"
      className={[
        "pointer-events-none fixed bottom-4 end-4 z-40 flex flex-col gap-2",
        "transition-all duration-300",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      ].join(" ")}
    >
      {/* Contact */}
      <Link
        to="/contact"
        onMouseEnter={() => playHover()}
        onClick={() => playClick()}
        aria-label={t.nav.contact}
        title={t.nav.contact}
        className="pixel-frame pointer-events-auto flex h-11 w-11 items-center justify-center bg-ink text-on-ink transition-colors hover:bg-[var(--vibe-accent)] hover:text-on-ink"
      >
        <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" fill="currentColor" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" />
          <rect x="2" y="3" width="12" height="1" fill="var(--vibe-accent, currentColor)" />
          <rect x="4" y="6" width="8" height="1" opacity="0.5" />
          <rect x="4" y="8" width="6" height="1" opacity="0.5" />
          <rect x="4" y="10" width="4" height="1" opacity="0.5" />
        </svg>
      </Link>

      {/* Pixel Face Screen-Glitch Pulse */}
      <button
        type="button"
        onClick={triggerGlitchPulse}
        onMouseEnter={() => playHover()}
        aria-label={glitchLabel}
        title={glitchLabel}
        className="pixel-frame pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center bg-page text-ink transition-colors hover:bg-[var(--vibe-accent)] hover:text-on-ink"
      >
        <span
          className="pixel-label overflow-visible text-[8px] leading-[1.4] tracking-tight"
          {...LATIN_PIXEL_PROPS}
        >
          {face}
        </span>
      </button>

      {/* Back to top */}
      <button
        type="button"
        onClick={backToTop}
        onMouseEnter={() => playHover()}
        aria-label={t.common.backToTop}
        title={t.common.backToTop}
        className="pixel-frame pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center bg-page text-ink transition-colors hover:bg-[var(--vibe-accent)] hover:text-on-ink"
      >
        <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" fill="currentColor" aria-hidden="true">
          <rect x="7" y="3" width="2" height="10" />
          <rect x="5" y="5" width="2" height="2" />
          <rect x="9" y="5" width="2" height="2" />
          <rect x="3" y="7" width="2" height="2" />
          <rect x="11" y="7" width="2" height="2" />
        </svg>
      </button>
    </nav>
  );
}
