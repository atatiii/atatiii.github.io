import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover } from "../../lib/sfx";

function ScrollIndicator() {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleBackToTop = () => {
    playClick();
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      onMouseEnter={() => playHover()}
      aria-label={t.common.backToTop}
      title={t.common.backToTop}
      className="pixel-frame pixel-frame--heavy pixel-lift relative flex h-8 w-8 cursor-pointer items-center justify-center overflow-hidden bg-page text-ink sm:h-10 sm:w-10"
    >
      {/* Vertical scroll-progress fill */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 bg-ink-20 transition-[height] duration-150"
        style={{ height: `${Math.round(progress * 100)}%` }}
      />
      <svg
        viewBox="0 0 16 16"
        className="pixelated relative z-10 h-4 w-4 sm:h-5 sm:w-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <rect x="7" y="3" width="2" height="10" />
        <rect x="5" y="5" width="2" height="2" />
        <rect x="9" y="5" width="2" height="2" />
        <rect x="3" y="7" width="2" height="2" />
        <rect x="11" y="7" width="2" height="2" />
      </svg>
    </button>
  );
}

export function Footer() {
  const { localize, t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-ink-20 bg-page">
      <div className="mx-auto flex w-full max-w-[var(--container-chrome)] flex-col gap-6 px-[var(--gutter)] py-8 sm:flex-row sm:items-center sm:justify-between">
        {/* Status & copyright */}
        <div className="flex flex-col gap-2">
          {SITE_CONFIG.availability.isAvailable && (
            <div className="flex items-center gap-2.5 text-xs font-bold text-ink">
              <span
                className="led led--green led--blink"
                style={{ width: 8, height: 8 }}
                aria-hidden="true"
              />
              <span>{localize(SITE_CONFIG.availability.label)}</span>
            </div>
          )}
          <p className="text-xs text-ink-muted">
            <span className="pixel-label overflow-visible text-[12px] leading-[1.45]" {...LATIN_PIXEL_PROPS}>
              © {year}
            </span>{" "}
            <span>{t.common.copyright}</span>
          </p>
        </div>

        {/* GitHub + ScrollIndicator */}
        <div className="flex items-center gap-4">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => playHover()}
            onClick={() => playClick()}
            className="text-xs font-bold text-ink underline-offset-4 hover:underline"
            dir="ltr"
            lang="en"
          >
            github.com/atatiii
          </a>
          <ScrollIndicator />
        </div>
      </div>
    </footer>
  );
}
