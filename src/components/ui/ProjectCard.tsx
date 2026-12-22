import { Link } from "react-router-dom";
import type { PortfolioProject, ProjectAccentColor } from "../../data/projects";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover } from "../../lib/sfx";
import { PixelArtwork } from "./PixelArtwork";
import { PixelBadge } from "./PixelBadge";

export interface ProjectCardProps {
  readonly project: PortfolioProject;
  /** Bento card scale matching noeinoi.com 6-col rhythm */
  readonly size?: "hero" | "medium" | "compact";
  readonly className?: string;
}

const WASH_BG_CLASS: Readonly<Record<ProjectAccentColor, string>> = {
  "#006c7f": "bg-wash-teal",
  "#151648": "bg-wash-indigo",
  "#18181a": "bg-wash-charcoal",
  "#212b36": "bg-wash-slate",
};

const SIZE_HEIGHT: Readonly<Record<NonNullable<ProjectCardProps["size"]>, string>> = {
  hero: "min-h-[360px] md:min-h-[460px] lg:min-h-[540px]",
  medium: "min-h-[300px] md:min-h-[380px]",
  compact: "min-h-[240px]",
};

const TITLE_SIZE: Readonly<Record<NonNullable<ProjectCardProps["size"]>, string>> = {
  hero: "text-2xl sm:text-5xl lg:text-6xl",
  medium: "text-xl sm:text-3xl lg:text-4xl",
  compact: "text-lg sm:text-2xl",
};

export function ProjectCard({
  project,
  size = "medium",
  className = "",
}: ProjectCardProps) {
  const { localize, t } = useLanguage();
  const washClass = WASH_BG_CLASS[project.accentColor];

  return (
    <Link
      to={`/projects/${project.slug}`}
      onMouseEnter={() => playHover()}
      onClick={() => playClick()}
      className={[
        "group relative flex flex-col justify-end overflow-hidden border-2 border-ink",
        "bg-wash-charcoal text-on-wash transition-transform duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        SIZE_HEIGHT[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Background artwork (reveals on hover like noeinoi.com feed-card__bg) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <PixelArtwork
          slug={project.slug}
          className="pixelated h-full w-full opacity-30 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-55"
        />
      </div>

      {/* Signature 0.6-opacity color wash */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 group-hover:opacity-60",
          washClass,
        ].join(" ")}
      />

      {/* Top-end Private badge */}
      {project.isPrivate && (
        <div className="pointer-events-none absolute top-6 end-6 z-10">
          <PixelBadge tone="wash" pixel>
            <span className="led led--amber" style={{ width: 6, height: 6 }} aria-hidden="true" />
            <span>PRIVATE</span>
          </PixelBadge>
        </div>
      )}

      {/* Bottom-start content stack */}
      <div className="relative z-10 flex flex-col gap-3 p-[var(--card-padding)]">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-on-wash/85">
          <span className="pixel-label text-on-wash" {...LATIN_PIXEL_PROPS}>
            {project.index}
          </span>
          <span aria-hidden="true">/</span>
          <span>{localize(project.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span className="pixel-label text-on-wash/80" {...LATIN_PIXEL_PROPS}>
            {project.year}
          </span>
        </div>

        <h3
          className={[
            "break-words text-start font-extrabold uppercase tracking-tight text-on-wash",
            TITLE_SIZE[size],
          ].join(" ")}
        >
          <bdi dir="ltr" lang="en">
            {project.title}
          </bdi>
        </h3>

        <p className="line-clamp-2 max-w-2xl text-sm leading-relaxed text-on-wash/90 sm:text-base">
          {localize(project.summary)}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5" dir="ltr" lang="en">
            {project.tags.slice(0, 4).map((tag) => (
              <PixelBadge key={tag} tone="wash">
                {tag}
              </PixelBadge>
            ))}
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-on-wash underline-offset-4 group-hover:underline">
            {t.projects.viewCaseStudy}
          </span>
        </div>
      </div>
    </Link>
  );
}
