import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover } from "../../lib/sfx";

/**
 * Bottom-end floating pixel dock with 3 controls:
 *   1. Contact link
 *   2. Like/Ping counter persisted in localStorage
 *   3. Back-to-Top button
 *
 * Recolors with `--vibe-accent` when a project vibe is active.
 */

const LIKE_KEY = "atatiii-dock-likes";
const LIKE_MAX = 999;

function readLikes(): number {
  try {
    const raw = window.localStorage.getItem(LIKE_KEY);
    const n = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(n) && n > 0 ? Math.min(n, LIKE_MAX) : 0;
  } catch {
    return 0;
  }
}

function writeLikes(n: number): void {
  try {
    window.localStorage.setItem(LIKE_KEY, String(Math.min(n, LIKE_MAX)));
  } catch {
    // Ignore.
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

export function FloatingDock() {
  const { language, t } = useLanguage();
  const [likes, setLikes] = useState<number>(0);
  const [visible, setVisible] = useState(false);
  const likeLabel = language === "fa" ? `پسند (${likes})` : `Like (${likes})`;

  useEffect(() => {
    setLikes(readLikes());
    const onScroll = () => setVisible(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bumpLikes = () => {
    playClick();
    setLikes((prev) => {
      const next = Math.min(prev + 1, LIKE_MAX);
      writeLikes(next);
      return next;
    });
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

      {/* Like / Heart counter */}
      <button
        type="button"
        onClick={bumpLikes}
        onMouseEnter={() => playHover()}
        aria-label={likeLabel}
        title={likeLabel}
        className="pixel-frame pointer-events-auto flex h-11 w-11 cursor-pointer flex-col items-center justify-center gap-0.5 bg-page text-ink transition-colors hover:bg-[var(--vibe-accent)] hover:text-on-ink"
      >
        <svg viewBox="0 0 16 16" className="pixelated h-4 w-4" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="3" height="2" />
          <rect x="10" y="3" width="3" height="2" />
          <rect x="2" y="4" width="5" height="3" />
          <rect x="9" y="4" width="5" height="3" />
          <rect x="2" y="6" width="12" height="2" />
          <rect x="3" y="8" width="10" height="2" />
          <rect x="5" y="10" width="6" height="2" />
          <rect x="7" y="12" width="2" height="2" />
        </svg>
        <span className="pixel-label text-[8px] leading-none" {...LATIN_PIXEL_PROPS}>
          {likes}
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
