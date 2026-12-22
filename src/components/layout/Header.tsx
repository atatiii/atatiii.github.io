import { Link, NavLink } from "react-router-dom";
import { SITE_CONFIG } from "../../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover, playOpen, playToggle } from "../../lib/sfx";
import { useSfx } from "../../lib/sfx";
import { useTheme } from "../../lib/theme";

export interface HeaderProps {
  readonly isMenuOpen: boolean;
  readonly onOpenMenu: () => void;
}

const NAV_ITEMS = [
  { to: "/", key: "home", end: true },
  { to: "/projects", key: "projects", end: false },
  { to: "/about", key: "about", end: false },
  { to: "/contact", key: "contact", end: false },
] as const;

function MarqueeUnderline() {
  return (
    <span className="pixel-marquee" aria-hidden="true">
      <span className="pixel-marquee__dot" />
      <span className="pixel-marquee__dot" />
      <span className="pixel-marquee__dot" />
      <span className="pixel-marquee__dot" />
      <span className="pixel-marquee__dot" />
    </span>
  );
}

function ThemeIcon({ isDark }: { readonly isDark: boolean }) {
  return isDark ? (
    <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" aria-hidden="true" fill="currentColor">
      <rect x="7" y="1" width="2" height="2" />
      <rect x="7" y="13" width="2" height="2" />
      <rect x="1" y="7" width="2" height="2" />
      <rect x="13" y="7" width="2" height="2" />
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      <rect x="5" y="5" width="6" height="6" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" aria-hidden="true" fill="currentColor">
      <rect x="6" y="2" width="4" height="2" />
      <rect x="4" y="4" width="2" height="2" />
      <rect x="3" y="6" width="2" height="4" />
      <rect x="4" y="10" width="2" height="2" />
      <rect x="6" y="12" width="6" height="2" />
      <rect x="10" y="10" width="3" height="2" />
      <rect x="8" y="4" width="2" height="2" />
      <rect x="7" y="6" width="2" height="4" />
      <rect x="8" y="10" width="2" height="2" />
    </svg>
  );
}

function SoundIcon({ muted }: { readonly muted: boolean }) {
  return muted ? (
    <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" aria-hidden="true" fill="currentColor">
      <rect x="2" y="6" width="3" height="4" />
      <rect x="5" y="4" width="2" height="8" />
      <rect x="7" y="2" width="2" height="12" />
      <rect x="10" y="5" width="2" height="2" />
      <rect x="12" y="7" width="2" height="2" />
      <rect x="10" y="9" width="2" height="2" />
      <rect x="12" y="5" width="2" height="2" />
      <rect x="12" y="9" width="2" height="2" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" aria-hidden="true" fill="currentColor">
      <rect x="2" y="6" width="3" height="4" />
      <rect x="5" y="4" width="2" height="8" />
      <rect x="7" y="2" width="2" height="12" />
      <rect x="10" y="5" width="2" height="6" />
      <rect x="13" y="3" width="2" height="10" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" aria-hidden="true" fill="currentColor">
      <rect x="2" y="3" width="12" height="2" />
      <rect x="2" y="7" width="12" height="2" />
      <rect x="2" y="11" width="12" height="2" />
    </svg>
  );
}

export function Header({ isMenuOpen, onOpenMenu }: HeaderProps) {
  const { language, t, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { muted, toggleMuted } = useSfx();

  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-page">
      <div className="mx-auto flex h-[76px] w-full max-w-[var(--container-chrome)] items-center justify-between gap-4 px-[var(--gutter)]">
        {/* Brand */}
        <Link
          to="/"
          aria-label={t.common.brandLabel}
          onMouseEnter={() => playHover()}
          onClick={() => playClick()}
          className="group inline-flex shrink-0 items-center gap-3 text-ink"
        >
          <span
            aria-hidden="true"
            className="pixel-frame pixel-lift flex h-10 w-10 items-center justify-center bg-ink text-on-ink"
          >
            <svg viewBox="0 0 16 16" className="pixelated h-5 w-5" fill="currentColor">
              <rect x="4" y="3" width="2" height="2" />
              <rect x="2" y="5" width="2" height="2" />
              <rect x="4" y="7" width="2" height="2" />
              <rect x="10" y="3" width="2" height="2" />
              <rect x="12" y="5" width="2" height="2" />
              <rect x="10" y="7" width="2" height="2" />
              <rect x="6" y="10" width="4" height="2" />
            </svg>
          </span>
          <span className="pixel-label text-xs text-ink sm:text-[13px]" {...LATIN_PIXEL_PROPS}>
            {SITE_CONFIG.brand}
            <span className="text-accent">.</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label={t.nav.label}
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onMouseEnter={() => playHover()}
              onClick={() => playClick()}
              className={({ isActive }) =>
                [
                  "relative py-2 text-sm font-extrabold uppercase tracking-wide whitespace-nowrap transition-colors duration-200",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <span>{t.nav[item.key]}</span>
                  {isActive && <MarqueeUnderline />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Square 4px-bordered pixel controls */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => {
              toggleTheme();
              playToggle(!isDark);
            }}
            onMouseEnter={() => playHover()}
            aria-label={isDark ? t.toggles.theme.switchToLight : t.toggles.theme.switchToDark}
            aria-pressed={isDark}
            title={isDark ? t.toggles.theme.light : t.toggles.theme.dark}
            className="pixel-frame pixel-lift flex h-10 w-10 cursor-pointer items-center justify-center bg-page text-ink hover:bg-ink hover:text-on-ink"
          >
            <ThemeIcon isDark={isDark} />
          </button>

          <button
            type="button"
            onClick={toggleMuted}
            onMouseEnter={() => playHover()}
            aria-label={muted ? t.toggles.sound.enable : t.toggles.sound.disable}
            aria-pressed={!muted}
            title={muted ? t.toggles.sound.off : t.toggles.sound.on}
            className="pixel-frame pixel-lift flex h-10 w-10 cursor-pointer items-center justify-center bg-page text-ink hover:bg-ink hover:text-on-ink"
          >
            <SoundIcon muted={muted} />
          </button>

          <button
            type="button"
            onClick={() => {
              toggleLanguage();
              playClick();
            }}
            onMouseEnter={() => playHover()}
            aria-label={t.toggles.language.switchToOther}
            title={t.toggles.language.label}
            className="pixel-frame pixel-lift flex h-10 min-w-10 cursor-pointer items-center justify-center bg-page px-2 text-ink hover:bg-ink hover:text-on-ink"
          >
            {language === "en" ? (
              <span className="text-xs font-bold leading-none" lang="fa" dir="rtl">
                فارسی
              </span>
            ) : (
              <span className="pixel-label text-[10px] leading-none" {...LATIN_PIXEL_PROPS}>
                EN
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              playOpen();
              onOpenMenu();
            }}
            onMouseEnter={() => playHover()}
            aria-label={t.nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="pixel-frame pixel-lift flex h-10 w-10 cursor-pointer items-center justify-center bg-ink text-on-ink lg:hidden"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
