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
      className="pixel-reveal fixed inset-0 z-50 flex flex-col justify-between bg-wash-charcoal p-[var(--gutter)] text-on-wash"
    >
      {/* Top bar: Theme, Sound, EN/FA toggles on start + Close button on end */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-on-wash/20 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              toggleTheme();
              playToggle(!isDark);
            }}
            aria-label={isDark ? t.toggles.theme.switchToLight : t.toggles.theme.switchToDark}
            aria-pressed={isDark}
            className="cursor-pointer border-2 border-on-wash px-3 py-2 text-xs font-extrabold uppercase text-on-wash transition-colors hover:bg-on-wash hover:text-wash-charcoal"
          >
            {isDark ? t.toggles.theme.light : t.toggles.theme.dark}
          </button>

          <button
            type="button"
            onClick={toggleMuted}
            aria-label={muted ? t.toggles.sound.enable : t.toggles.sound.disable}
            aria-pressed={!muted}
            className="cursor-pointer border-2 border-on-wash px-3 py-2 text-xs font-extrabold uppercase text-on-wash transition-colors hover:bg-on-wash hover:text-wash-charcoal"
          >
            {muted ? t.toggles.sound.off : t.toggles.sound.on}
          </button>

          <button
            type="button"
            onClick={() => {
              toggleLanguage();
              playClick();
            }}
            aria-label={t.toggles.language.switchToOther}
            className="cursor-pointer border-2 border-on-wash px-3 py-2 text-xs font-extrabold uppercase text-on-wash transition-colors hover:bg-on-wash hover:text-wash-charcoal"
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

        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => {
            playClick();
            onClose();
          }}
          aria-label={t.nav.closeMenu}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border-4 border-on-wash bg-wash-charcoal text-xl font-extrabold leading-none text-on-wash hover:bg-on-wash hover:text-wash-charcoal"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>

      {/* Stacked nav links + marching 5-dot active indicator */}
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
                "group relative flex items-baseline gap-4 border-b border-on-wash/20 pb-4 text-3xl font-extrabold uppercase tracking-tight sm:text-5xl",
                isActive ? "text-on-wash" : "text-on-wash/60 hover:text-on-wash",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <span className="pixel-label text-xs text-on-wash/60" {...LATIN_PIXEL_PROPS}>
                  {item.index}
                </span>
                <span className="relative pb-1.5">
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
                </span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom drawer footer */}
      <div className="flex items-center justify-between border-t-2 border-on-wash/20 pt-4">
        <span className="pixel-label text-[10px] text-on-wash/60" {...LATIN_PIXEL_PROPS}>
          ATATIII // {language === "en" ? "NAV" : "SYS"}
        </span>
        <span className="led led--green led--blink" aria-hidden="true" />
      </div>
    </div>
  );
}
