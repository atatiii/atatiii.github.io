import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover, playToggle, useSfx } from "../../lib/sfx";
import { useTheme } from "../../lib/theme";

export interface MobileMenuProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

const NAV_ITEMS = [
  { to: "/", key: "home", index: "01", end: true },
  { to: "/projects", key: "projects", index: "02", end: false },
  { to: "/about", key: "about", index: "03", end: false },
  { to: "/contact", key: "contact", index: "04", end: false },
] as const;

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { language, t, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { muted, toggleMuted } = useSfx();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        playClick();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      const prev = previousFocusRef.current;
      if (prev && prev.isConnected) {
        prev.focus();
      }
      previousFocusRef.current = null;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t.nav.menuTitle}
      className="pixel-reveal fixed inset-0 z-50 flex flex-col justify-between bg-ink p-[var(--gutter)] text-on-ink"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between border-b-2 border-paper-20 pb-5">
        <span className="pixel-label text-xs text-on-ink" {...LATIN_PIXEL_PROPS}>
          {t.nav.menuTitle}
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => {
            playClick();
            onClose();
          }}
          aria-label={t.nav.closeMenu}
          className="flex h-11 w-11 cursor-pointer items-center justify-center border-4 border-on-ink bg-ink text-xl font-extrabold leading-none text-on-ink hover:bg-on-ink hover:text-ink"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      {/* Large nav links */}
      <nav aria-label={t.nav.label} className="flex flex-col gap-5 py-8">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onMouseEnter={() => playHover()}
            onClick={() => {
              playClick();
              onClose();
            }}
            className={({ isActive }) =>
              [
                "group relative flex items-baseline gap-4 border-b border-paper-20 pb-4 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl",
                isActive ? "text-on-ink" : "text-paper-60 hover:text-on-ink",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <span className="pixel-label text-xs text-paper-60" {...LATIN_PIXEL_PROPS}>
                  {item.index}
                </span>
                <span>{t.nav[item.key]}</span>
                {isActive && (
                  <span className="pixel-marquee" aria-hidden="true">
                    <span className="pixel-marquee__dot" />
                    <span className="pixel-marquee__dot" />
                    <span className="pixel-marquee__dot" />
                    <span className="pixel-marquee__dot" />
                    <span className="pixel-marquee__dot" />
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom toggles */}
      <div className="flex flex-wrap items-center gap-3 border-t-2 border-paper-20 pt-5">
        <button
          type="button"
          onClick={() => {
            toggleTheme();
            playToggle(!isDark);
          }}
          className="cursor-pointer border-4 border-on-ink px-4 py-2 text-xs font-extrabold uppercase text-on-ink hover:bg-on-ink hover:text-ink"
        >
          {isDark ? t.toggles.theme.light : t.toggles.theme.dark}
        </button>

        <button
          type="button"
          onClick={toggleMuted}
          className="cursor-pointer border-4 border-on-ink px-4 py-2 text-xs font-extrabold uppercase text-on-ink hover:bg-on-ink hover:text-ink"
        >
          {muted ? t.toggles.sound.off : t.toggles.sound.on}
        </button>

        <button
          type="button"
          onClick={() => {
            toggleLanguage();
            playClick();
          }}
          className="cursor-pointer border-4 border-on-ink px-4 py-2 text-xs font-extrabold uppercase text-on-ink hover:bg-on-ink hover:text-ink"
        >
          {language === "en" ? (
            <span lang="fa" dir="rtl">
              فارسی
            </span>
          ) : (
            <span className="pixel-label text-[10px]" {...LATIN_PIXEL_PROPS}>
              EN
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
