import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lightbox } from "../components/ui/Lightbox";
import { PixelArtwork } from "../components/ui/PixelArtwork";
import { PixelBadge } from "../components/ui/PixelBadge";
import { PixelButton } from "../components/ui/PixelButton";
import { PROJECTS } from "../data/projects";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { localize, t } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : undefined;

  if (!project) {
    return (
      <section className="flex flex-col items-start gap-5 border-4 border-ink bg-page p-[var(--card-padding)]">
        <span className="pixel-label text-2xl text-accent" {...LATIN_PIXEL_PROPS}>
          404
        </span>
        <h1 className="text-headline font-extrabold uppercase text-ink">
          {t.projectDetail.notFoundTitle}
        </h1>
        <p className="max-w-xl text-ink-muted">{t.projectDetail.notFoundBody}</p>
        <PixelButton to="/projects" variant="primary">
          {t.projectDetail.backToProjects}
        </PixelButton>
      </section>
    );
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <article className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Back navigation */}
      <div>
        <PixelButton to="/projects" variant="ghost" size="sm">
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            ←
          </span>
          <span>{t.projectDetail.backToProjects}</span>
        </PixelButton>
      </div>

      {/* Header block */}
      <header className="flex flex-col justify-between gap-8 border-4 border-ink bg-page p-[var(--card-padding)] md:flex-row md:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <PixelBadge tone="solid" pixel>
              {project.index}
            </PixelBadge>
            <span className="text-xs font-extrabold uppercase tracking-wider text-ink-muted">
              {localize(project.categoryLabel)}
            </span>
            <PixelBadge pixel>{project.year}</PixelBadge>
            <PixelBadge tone={project.isPrivate ? "soft" : "default"} pixel>
              {project.isPrivate ? "PRIVATE" : "PUBLIC"}
            </PixelBadge>
          </div>

          <h1 className="break-words text-start text-headline font-black uppercase leading-[1.08] tracking-tight text-ink">
            <bdi dir="ltr" lang="en">
              {project.title}
            </bdi>
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {localize(project.summary)}
          </p>

          {project.privateBadge && (
            <p className="text-xs font-bold text-ink-muted">{localize(project.privateBadge)}</p>
          )}

          <div className="flex flex-wrap gap-2" dir="ltr" lang="en">
            {project.tags.map((tag) => (
              <PixelBadge key={tag} tone="soft">
                {tag}
              </PixelBadge>
            ))}
          </div>

          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap gap-3 pt-1">
              {project.liveUrl && (
                <PixelButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  {t.projectDetail.visitLive}
                </PixelButton>
              )}
              {project.repoUrl && (
                <PixelButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant={project.liveUrl ? "secondary" : "primary"}
                >
                  {t.projectDetail.visitRepo}
                </PixelButton>
              )}
            </div>
          )}
        </div>

        {/* Compact PixelArtwork emblem alongside meta when a screenshot exists */}
        {project.screenshot && (
          <div className="w-36 shrink-0 overflow-hidden border-4 border-ink bg-wash-charcoal md:w-44">
            <PixelArtwork
              slug={project.slug}
              className="pixelated block aspect-[4/3] w-full"
            />
          </div>
        )}
      </header>

      {/* Visual showcase stage */}
      {project.screenshot ? (
        <figure className="overflow-hidden border-4 border-ink bg-page">
          {/* Pixel browser bezel bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-ink bg-soft px-4 py-3"
            dir="ltr"
          >
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 bg-ink" />
                <span className="h-2.5 w-2.5 bg-ink-40" />
                <span className="h-2.5 w-2.5 bg-ink-20" />
              </span>
              <span className="pixel-label text-[10px] text-ink" {...LATIN_PIXEL_PROPS}>
                {project.slug}
              </span>
            </div>
            <span className="text-xs font-bold text-ink-muted">
              {t.projectDetail.screenshotHint}
            </span>
          </div>

          <button
            type="button"
            onMouseEnter={() => playHover()}
            onClick={() => {
              playClick();
              setLightboxOpen(true);
            }}
            aria-label={`${t.projectDetail.screenshotHint}: ${project.title}`}
            className="group block w-full cursor-zoom-in overflow-hidden bg-ink-pure focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ink"
          >
            <img
              src={project.screenshot.src}
              alt={localize(project.screenshot.alt)}
              width={project.screenshot.width}
              height={project.screenshot.height}
              className="block aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]"
            />
          </button>

          <Lightbox
            open={lightboxOpen}
            src={project.screenshot.src}
            alt={localize(project.screenshot.alt)}
            caption={project.title}
            onClose={() => setLightboxOpen(false)}
          />
        </figure>
      ) : (
        <figure className="overflow-hidden border-4 border-ink bg-wash-charcoal">
          <div
            className="flex items-center justify-between gap-3 border-b-4 border-ink bg-soft px-4 py-3"
            dir="ltr"
          >
            <span className="pixel-label text-[10px] text-ink" {...LATIN_PIXEL_PROPS}>
              {project.slug}
            </span>
            <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
              PIXEL ARCHIVE
            </span>
          </div>
          <PixelArtwork
            slug={project.slug}
            className="pixelated block aspect-[16/10] w-full"
          />
        </figure>
      )}

      {/* Structured caseRows */}
      <section className="grid grid-cols-1 gap-[40px] md:grid-cols-2">
        {project.caseRows.map((row, idx) => (
          <div
            key={row.label.en}
            className="flex flex-col gap-3 border-4 border-ink bg-soft p-[var(--card-padding)]"
          >
            <div className="flex items-center gap-3">
              <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h2 className="text-base font-extrabold uppercase tracking-wide text-ink">
                {localize(row.label)}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
              {localize(row.body)}
            </p>
          </div>
        ))}
      </section>

      {/* Previous / Next project navigation */}
      <nav
        aria-label="Project pagination"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2"
      >
        {prevProject && (
          <Link
            to={`/projects/${prevProject.slug}`}
            onMouseEnter={() => playHover()}
            onClick={() => playClick()}
            className="group flex flex-col gap-2 border-4 border-ink bg-page p-6 transition-colors duration-200 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-ink-muted">
              <span aria-hidden="true" className="inline-block rtl:rotate-180">
                ←
              </span>
              <span>{t.projectDetail.previousProject}</span>
            </span>
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                {prevProject.index}
              </span>
              <span
                className="text-lg font-extrabold uppercase text-ink underline-offset-4 group-hover:underline sm:text-xl"
                dir="ltr"
                lang="en"
              >
                {prevProject.title}
              </span>
            </div>
          </Link>
        )}

        {nextProject && (
          <Link
            to={`/projects/${nextProject.slug}`}
            onMouseEnter={() => playHover()}
            onClick={() => playClick()}
            className="group flex flex-col items-end gap-2 border-4 border-ink bg-page p-6 text-end transition-colors duration-200 hover:bg-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-ink-muted">
              <span>{t.projectDetail.nextProject}</span>
              <span aria-hidden="true" className="inline-block rtl:rotate-180">
                →
              </span>
            </span>
            <div className="flex flex-wrap items-baseline justify-end gap-3">
              <span
                className="text-lg font-extrabold uppercase text-ink underline-offset-4 group-hover:underline sm:text-xl"
                dir="ltr"
                lang="en"
              >
                {nextProject.title}
              </span>
              <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                {nextProject.index}
              </span>
            </div>
          </Link>
        )}
      </nav>
    </article>
  );
}
