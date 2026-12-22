import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { SITE_CONFIG } from "../../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover, playOpen, playToggle } from "../../lib/sfx";
import { useSfx } from "../../lib/sfx";
import { useTheme } from "../../lib/theme";
import { PixelScrollBar } from "../fx/PixelScrollBar";
import { ScrambleText } from "../fx/ScrambleText";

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

export function Header({ isMenuOpen, onOpenMenu }: HeaderProps) {
  const { language, t, toggleLanguage } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const { muted, toggleMuted } = useSfx();
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-40 border-b-4 border-ink bg-page">
      <div className="mx-auto flex h-[76px] w-full max-w-[var(--container-chrome)] items-center justify-between gap-2 px-[var(--gutter)] sm:gap-4">
        {/* Brand — ATATIII + inline inverted marquee on one single row */}
        <Link
          to="/"
          aria-label={t.common.brandLabel}
          onMouseEnter={() => playHover()}
          onClick={() => playClick()}
          className="group flex min-w-0 shrink-0 flex-nowrap items-center gap-2 text-ink sm:gap-3"
        >
          <span
            aria-hidden="true"
            className="pixel-frame pixel-lift flex h-9 w-9 shrink-0 items-center justify-center bg-ink text-on-ink sm:h-10 sm:w-10"
          >
            <svg viewBox="0 0 16 16" className="pixelated h-4 w-4 sm:h-5 sm:w-5" fill="currentColor">
              <rect x="4" y="3" width="2" height="2" />
              <rect x="2" y="5" width="2" height="2" />
              <rect x="4" y="7" width="2" height="2" />
              <rect x="10" y="3" width="2" height="2" />
              <rect x="12" y="5" width="2" height="2" />
              <rect x="10" y="7" width="2" height="2" />
              <rect x="6" y="10" width="4" height="2" />
            </svg>
          </span>
          <span className="pixel-label shrink-0 overflow-visible whitespace-nowrap text-[10px] leading-[1.45] text-ink sm:text-[12px]" {...LATIN_PIXEL_PROPS}>
            {SITE_CONFIG.brand.toUpperCase()}
            <span className="text-accent">.</span>
          </span>
          {/* Inline inverted pixel marquee strip — stays on the same single row */}
          <span
            aria-hidden="true"
            className="block h-5 w-20 shrink-0 overflow-hidden border border-ink bg-ink sm:w-32 md:w-40"
          >
            <span className="vibe-marquee pixel-label flex h-full items-center whitespace-nowrap text-[8px] leading-[1.4] text-on-ink">
              {"PYTHON • AUTOMATION • FULL-STACK ▲● PYTHON • AUTOMATION • FULL-STACK ▲● "}
            </span>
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
              onMouseEnter={() => {
                playHover();
                setHoveredNav(item.to);
              }}
              onMouseLeave={() => setHoveredNav((cur) => (cur === item.to ? null : cur))}
              onFocus={() => setHoveredNav(item.to)}
              onBlur={() => setHoveredNav((cur) => (cur === item.to ? null : cur))}
              onClick={() => playClick()}
              className={({ isActive }) =>
                [
                  "relative whitespace-nowrap pb-2.5 pt-2 text-sm font-extrabold uppercase tracking-wide transition-colors duration-200",
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink",
                ].join(" ")
              }
            >
              {({ isActive }) => (
                <>
                  <ScrambleText
                    text={t.nav[item.key]}
                    active={hoveredNav === item.to}
                    as="span"
                  />
                  {isActive && <MarqueeUnderline />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Square 4px-bordered pixel controls (toggles hidden on <sm; live in MobileMenu top bar) */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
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
                <span className="pixel-label overflow-visible text-[10px] leading-[1.45]" {...LATIN_PIXEL_PROPS}>
                  EN
                </span>
              )}
            </button>
          </div>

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
            className="pixel-frame pixel-lift flex h-9 shrink-0 cursor-pointer items-center justify-center bg-ink px-2 text-on-ink sm:h-10 sm:px-2.5 lg:hidden"
          >
            {language === "en" ? (
              <span className="pixel-label overflow-visible text-[10px] leading-[1.45]" {...LATIN_PIXEL_PROPS}>
                [ MENU ]
              </span>
            ) : (
              <span className="text-xs font-extrabold leading-none">
                [ {t.nav.menuTitle} ]
              </span>
            )}
          </button>
        </div>
      </div>
      <PixelScrollBar />
    </header>
  );
}
