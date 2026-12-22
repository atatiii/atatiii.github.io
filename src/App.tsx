import { useEffect } from "react";
import { Route, Routes, useParams } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { PixelButton } from "./components/ui/PixelButton";
import { BootLoader } from "./components/fx/BootLoader";
import { PixelClickBurst } from "./components/fx/PixelClickBurst";
import { RouteTransition } from "./components/fx/RouteTransition";
import { VibeProvider, useVibe } from "./context/VibeContext";
import { LATIN_PIXEL_PROPS, useLanguage } from "./i18n/LanguageContext";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { HomePage } from "./pages/HomePage";
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
import { ProjectsPage } from "./pages/ProjectsPage";

function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <section className="flex flex-col items-start gap-5 border-4 border-ink bg-page p-[var(--card-padding)]">
      <p className="pixel-label text-2xl text-accent" {...LATIN_PIXEL_PROPS}>
        {t.notFound.code}
      </p>
      <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
        {t.notFound.title}
      </h1>
      <p className="max-w-xl text-base text-ink-muted sm:text-lg">{t.notFound.body}</p>
      <div className="flex flex-wrap gap-3 pt-2">
        <PixelButton to="/" variant="primary">
          {t.notFound.cta}
        </PixelButton>
        <PixelButton to="/projects" variant="secondary">
          {t.notFound.ctaProjects}
        </PixelButton>
      </div>
    </section>
  );
}

/** Locks the page vibe to the current `/projects/:slug` route. */
function ProjectDetailVibeLock({ slug }: { readonly slug: string | undefined }) {
  const { setLockedVibe } = useVibe();
  useEffect(() => {
    setLockedVibe(slug ?? null);
    return () => setLockedVibe(null);
  }, [slug, setLockedVibe]);
  return null;
}

function ProjectDetailRoute() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <>
      <ProjectDetailVibeLock slug={slug} />
      <ProjectDetailPage />
    </>
  );
}

export default function App() {
  return (
    <VibeProvider>
      <BootLoader />
      <RouteTransition />
      <PixelClickBurst />
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailRoute />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppShell>
    </VibeProvider>
  );
}
