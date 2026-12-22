import { Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { PixelButton } from "./components/ui/PixelButton";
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

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AppShell>
  );
}
