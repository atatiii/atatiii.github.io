import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../i18n/LanguageContext";
import { ScreenGlitchPulse } from "../fx/ScreenGlitchPulse";
import { FloatingDock } from "./FloatingDock";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileMenu } from "./MobileMenu";

export interface AppShellProps {
  readonly children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = useCallback(() => setMenuOpen(false), []);

  // Close mobile menu and scroll to top on route navigation
  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-page text-ink">
      <a
        href="#main"
        className="fixed start-3 top-3 z-50 -translate-y-24 border-2 border-ink bg-page px-4 py-2 text-sm font-bold text-ink focus:translate-y-0"
      >
        {t.common.skipToContent}
      </a>

      <Header isMenuOpen={menuOpen} onOpenMenu={() => setMenuOpen(true)} />

      <MobileMenu open={menuOpen} onClose={handleCloseMenu} />

      <main
        id="main"
        className="mx-auto w-full max-w-[var(--container-page)] flex-1 px-[var(--gutter)] py-10 md:py-14"
      >
        {children}
      </main>

      <Footer />

      <FloatingDock />

      <ScreenGlitchPulse />
    </div>
  );
}
