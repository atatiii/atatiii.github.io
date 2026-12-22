import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Lightbox } from "../components/ui/Lightbox";
import { PixelArtwork } from "../components/ui/PixelArtwork";
import { PixelBadge } from "../components/ui/PixelBadge";
import { PixelButton } from "../components/ui/PixelButton";
import { PixelMosaicCanvas } from "../components/fx/PixelMosaicCanvas";
import { PixelRevealImage } from "../components/fx/PixelRevealImage";
import { ScrambleText } from "../components/fx/ScrambleText";
import { PROJECTS } from "../data/projects";
import { SITE_CONFIG } from "../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

/** Frameless section heading — EN uses trailing underscores; FA uses Vazirmatn. */
function EditorialHeading({
  children,
  index,
  isLatin,
}: {
  readonly children: string;
  readonly index: string;
  readonly isLatin: boolean;
}) {
  if (!isLatin) {
    return (
      <h2 className="text-xl font-extrabold text-[var(--vibe-accent)] sm:text-2xl">
        {children}
      </h2>
    );
  }
  return (
    <h2 className="flex items-baseline gap-2.5">
      <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
        {index}
      </span>
      <span
        className="pixel-label text-xs text-[var(--vibe-accent)] sm:text-sm"
        {...LATIN_PIXEL_PROPS}
      >
        {children}_
      </span>
    </h2>
  );
}

function EditorialBullet({
  children,
  isLatin,
}: {
  readonly children: string;
  readonly isLatin: boolean;
}) {
  return (
    <li className="flex items-start gap-2.5 text-base leading-relaxed text-ink-80">
      <span
        aria-hidden="true"
        className="mt-0.5 shrink-0 font-bold text-[var(--vibe-accent)]"
      >
        {isLatin ? ">" : "•"}
      </span>
      <span>{children}</span>
    </li>
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { localize, t, language } = useLanguage();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [backHovered, setBackHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const isLatin = language === "en";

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
  const slugLabel = `${project.index} // ${project.slug.replace(/-/g, "_").toUpperCase()}`;

  const primaryUrl = project.liveUrl ?? project.repoUrl;
  const primaryLabel = project.liveUrl
    ? isLatin
      ? "LIVE DEMO"
      : t.projectDetail.visitLive
    : isLatin
      ? "VIEW REPO"
      : t.projectDetail.visitRepo;
  const secondaryUrl = project.liveUrl && project.repoUrl ? project.repoUrl : undefined;

  return (
    <>
      <PixelMosaicCanvas accentKey={project.slug} />

      <article className="relative z-10 flex flex-col gap-10 py-4 md:gap-12">
        {/* Top bar: < BACK */}
        <div>
          <Link
            to="/projects"
            onMouseEnter={() => {
              playHover();
              setBackHovered(true);
            }}
            onMouseLeave={() => setBackHovered(false)}
            onFocus={() => setBackHovered(true)}
            onBlur={() => setBackHovered(false)}
            onClick={() => playClick()}
            className="inline-flex items-center gap-2 py-1 text-ink transition-colors hover:text-[var(--vibe-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
          >
            {isLatin ? (
              <ScrambleText
                text="< BACK"
                active={backHovered}
                as="span"
                className="pixel-label overflow-visible text-[12px] leading-[1.45]"
              />
            ) : (
              <>
                <span aria-hidden="true" className="inline-block rtl:rotate-180">
                  ←
                </span>
                <ScrambleText
                  text={t.projectDetail.backToProjects}
                  active={backHovered}
                  as="span"
                  className="text-sm font-bold"
                />
              </>
            )}
          </Link>
        </div>

        {/* Full-bleed hero */}
        <header className="flex flex-col gap-5 border-b border-ink-20 pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="pixel-label inline-flex items-center border border-ink-20 px-3 py-1.5 text-[10px] tracking-[0.2em] text-ink"
              style={{
                backgroundImage:
                  "radial-gradient(rgb(255 255 255 / 0.14) 1px, transparent 1px)",
                backgroundSize: "4px 4px",
              }}
              {...LATIN_PIXEL_PROPS}
            >
              {slugLabel}
            </span>
            <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
              {project.year}
            </span>
            <PixelBadge tone="wash" pixel>
              {project.isPrivate ? "PRIVATE" : "PUBLIC"}
            </PixelBadge>
          </div>

          <h1 className="break-words text-start text-[clamp(2.25rem,6vw,4.5rem)] font-black uppercase leading-[1.06] tracking-tight text-[var(--vibe-accent)] crt-fringe">
            <bdi dir="ltr" lang="en">
              <ScrambleText text={project.title} trigger="mount" as="span" />
            </bdi>
          </h1>

          <div className="flex flex-wrap gap-2 pt-1" dir="ltr" lang="en">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="pixel-label inline-flex items-center overflow-visible border border-ink-20 px-2.5 py-1 text-[10px] leading-[1.45] text-ink-80"
                {...LATIN_PIXEL_PROPS}
              >
                <ScrambleText text={tag} trigger="hover" as="span" />
              </span>
            ))}
          </div>
        </header>

        {/* Open 2-column editorial grid: content + sticky frameless META rail */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_280px]">
          {/* Start column */}
          <div className="flex min-w-0 flex-col gap-10">
            <div className="flex flex-col gap-3">
              <p className="text-xl font-bold leading-relaxed text-ink sm:text-2xl">
                {localize(project.summary)}
              </p>
              {project.privateBadge && (
                <p className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                  {localize(project.privateBadge)}
                </p>
              )}
            </div>

            {/* Screenshot showcase stage */}
            {project.screenshot ? (
              <figure className="flex flex-col gap-2">
                <div
                  className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted"
                  dir="ltr"
                >
                  <span className="pixel-label text-[10px] text-ink-80" {...LATIN_PIXEL_PROPS}>
                    {project.slug}
                  </span>
                  <span>{t.projectDetail.screenshotHint}</span>
                </div>

                <button
                  type="button"
                  onMouseEnter={() => playHover()}
                  onClick={() => {
                    playClick();
                    setLightboxOpen(true);
                  }}
                  aria-label={`${t.projectDetail.screenshotHint}: ${project.title}`}
                  style={{
                    aspectRatio: `${project.screenshot.width} / ${project.screenshot.height}`,
                  }}
                  className="group block w-full cursor-zoom-in overflow-hidden border border-ink-20 bg-transparent transition-colors hover:border-[var(--vibe-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <PixelRevealImage
                    src={project.screenshot.src}
                    alt={localize(project.screenshot.alt)}
                    mode="scroll"
                    width={project.screenshot.width}
                    height={project.screenshot.height}
                    className="h-full w-full transition-transform duration-300 group-hover:scale-[1.015]"
                    objectFit="cover"
                    objectPosition={project.screenshot.trimRight ? "left" : "center"}
                    trimRight={project.screenshot.trimRight}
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
              <figure className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs text-ink-muted" dir="ltr">
                  <span className="pixel-label text-[10px] text-ink-80" {...LATIN_PIXEL_PROPS}>
                    {project.slug}
                  </span>
                  <span className="pixel-label text-[10px]" {...LATIN_PIXEL_PROPS}>
                    PIXEL ARCHIVE
                  </span>
                </div>
                <PixelArtwork
                  slug={project.slug}
                  className="pixelated block aspect-[16/10] w-full border border-ink-20"
                />
              </figure>
            )}

            {/* Frameless caseRows sections */}
            {project.caseRows.map((row, idx) => {
              const headingText = isLatin
                ? ["WORKFLOW", "FEATURES", "ARCHITECTURE", "CAPABILITIES", "HARDENING"][idx] ??
                  localize(row.label).toUpperCase()
                : localize(row.label);
              const bodyText = localize(row.body);
              const sentences = isLatin
                ? bodyText.split(/(?<=\.)\s+/).filter(Boolean)
                : [bodyText];

              return (
                <section
                  key={row.label.en}
                  className="flex flex-col gap-4 border-t border-ink-20 pt-8"
                >
                  <EditorialHeading index={String(idx + 1).padStart(2, "0")} isLatin={isLatin}>
                    {headingText}
                  </EditorialHeading>
                  <ul className="flex flex-col gap-3">
                    {sentences.map((sentence, i) => (
                      <EditorialBullet key={i} isLatin={isLatin}>
                        {sentence}
                      </EditorialBullet>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {/* End column: sticky frameless META rail */}
          <aside className="flex flex-col gap-6 self-start border-t border-ink-20 pt-6 lg:sticky lg:top-24 lg:border-s lg:border-t-0 lg:ps-8 lg:pt-0">
            <EditorialHeading index="M" isLatin={isLatin}>
              {isLatin ? "META" : "مشخصات"}
            </EditorialHeading>

            <dl className="flex flex-col gap-4 text-sm">
              <div className="flex flex-col gap-1 border-b border-ink-10 pb-3">
                <dt className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                  TYPE
                </dt>
                <dd className="font-bold text-ink">{localize(project.categoryLabel)}</dd>
              </div>

              <div className="flex flex-col gap-1 border-b border-ink-10 pb-3">
                <dt className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                  STATUS
                </dt>
                <dd className="font-bold text-ink">
                  {project.isPrivate
                    ? isLatin
                      ? "Private Source"
                      : t.projectDetail.private
                    : isLatin
                      ? "Public"
                      : t.projectDetail.public}
                </dd>
              </div>

              <div className="flex flex-col gap-1 border-b border-ink-10 pb-3">
                <dt className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                  YEAR
                </dt>
                <dd className="pixel-label text-xs text-ink" {...LATIN_PIXEL_PROPS}>
                  {project.year}
                </dd>
              </div>

              <div className="flex flex-col gap-1 border-b border-ink-10 pb-3">
                <dt className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                  ROLE
                </dt>
                <dd className="font-bold text-ink">{localize(SITE_CONFIG.role)}</dd>
              </div>

              <div className="flex flex-col gap-2">
                <dt className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                  STACK
                </dt>
                <dd className="flex flex-wrap gap-1.5" dir="ltr" lang="en">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="pixel-label inline-flex items-center border border-ink-20 px-2 py-1 text-[10px] text-ink-80"
                      {...LATIN_PIXEL_PROPS}
                    >
                      {tag}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            {primaryUrl && (
              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => {
                    playHover();
                    setCtaHovered(true);
                  }}
                  onMouseLeave={() => setCtaHovered(false)}
                  onFocus={() => setCtaHovered(true)}
                  onBlur={() => setCtaHovered(false)}
                  onClick={() => playClick()}
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--vibe-accent)] px-5 py-3 text-center text-xs font-extrabold uppercase tracking-wider text-on-ink transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--vibe-accent)]"
                >
                  <ScrambleText
                    text={primaryLabel}
                    active={ctaHovered}
                    as="span"
                    className={
                      isLatin ? "pixel-label overflow-visible text-[10px] leading-[1.45]" : ""
                    }
                  />
                  <span aria-hidden="true">↗</span>
                </a>

                {secondaryUrl && (
                  <a
                    href={secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => playHover()}
                    onClick={() => playClick()}
                    className="inline-flex min-h-10 items-center justify-center gap-2 border border-ink-40 px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-[var(--vibe-accent)] hover:text-[var(--vibe-accent)]"
                  >
                    <span>{t.projectDetail.visitRepo}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </aside>
        </div>

        {/* Frameless Previous / Next project navigation */}
        <nav
          aria-label="Project pagination"
          className="grid grid-cols-1 gap-8 border-t border-ink-20 pt-8 sm:grid-cols-2"
        >
          {prevProject && (
            <Link
              to={`/projects/${prevProject.slug}`}
              onMouseEnter={() => playHover()}
              onClick={() => playClick()}
              className="group flex flex-col gap-2 py-2 transition-colors hover:text-[var(--vibe-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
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
                  className="text-lg font-extrabold uppercase text-ink underline-offset-4 group-hover:text-[var(--vibe-accent)] group-hover:underline sm:text-xl"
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
              className="group flex flex-col items-end gap-2 py-2 text-end transition-colors hover:text-[var(--vibe-accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase text-ink-muted">
                <span>{t.projectDetail.nextProject}</span>
                <span aria-hidden="true" className="inline-block rtl:rotate-180">
                  →
                </span>
              </span>
              <div className="flex flex-wrap items-baseline justify-end gap-3">
                <span
                  className="text-lg font-extrabold uppercase text-ink underline-offset-4 group-hover:text-[var(--vibe-accent)] group-hover:underline sm:text-xl"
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
    </>
  );
}
