import { Link } from "react-router-dom";
import type { PortfolioProject } from "../../data/projects";
import { useVibe } from "../../context/VibeContext";
import { LATIN_PIXEL_PROPS, useLanguage } from "../../i18n/LanguageContext";
import { playClick, playHover } from "../../lib/sfx";
import { PixelArtwork } from "./PixelArtwork";
import { PixelBadge } from "./PixelBadge";
import { PixelRevealImage } from "../fx/PixelRevealImage";
import { ScrambleText } from "../fx/ScrambleText";

export interface ProjectCardProps {
  readonly project: PortfolioProject;
  /** Bento card scale matching noeinoi.com 6-col rhythm */
  readonly size?: "hero" | "medium" | "compact";
  readonly className?: string;
}

const SIZE_HEIGHT: Readonly<Record<NonNullable<ProjectCardProps["size"]>, string>> = {
  hero: "min-h-[360px] md:min-h-[460px] lg:min-h-[540px]",
  medium: "min-h-[300px] md:min-h-[380px]",
  compact: "min-h-[240px]",
};

const TITLE_SIZE: Readonly<Record<NonNullable<ProjectCardProps["size"]>, string>> = {
  hero: "text-3xl sm:text-5xl lg:text-6xl",
  medium: "text-2xl sm:text-3xl lg:text-4xl",
  compact: "text-xl sm:text-2xl",
};

/** Convert "01"-"04" display index into an 8-bit binary string. */
function toBinaryIndex(index: string): string {
  const n = Number.parseInt(index, 10);
  if (!Number.isFinite(n) || n < 0) return "00000000";
  return n.toString(2).padStart(8, "0");
}

export function ProjectCard({
  project,
  size = "medium",
  className = "",
}: ProjectCardProps) {
  const { localize, t } = useLanguage();
  const { setHoverVibe, hoverVibe } = useVibe();
  const isDimmed = hoverVibe !== null && hoverVibe.slug !== project.slug;
  const isHovered = hoverVibe?.slug === project.slug;
  const binaryIndex = toBinaryIndex(project.index);
  const slugLabel = project.slug.replace(/-/g, "_").toUpperCase();

  return (
    <Link
      to={`/projects/${project.slug}`}
      onMouseEnter={() => {
        playHover();
        setHoverVibe(project.slug);
      }}
      onMouseLeave={() => setHoverVibe(null)}
      onFocus={() => setHoverVibe(project.slug)}
      onBlur={() => setHoverVibe(null)}
      onClick={() => playClick()}
      data-vibe-dim={isDimmed ? "true" : undefined}
      className={[
        "group relative flex flex-col justify-end overflow-hidden border-4 bg-page",
        isHovered
          ? "border-[var(--vibe-accent)] text-on-wash"
          : "border-ink text-ink",
        isDimmed ? "opacity-25" : "opacity-100",
        "transition-all duration-200",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
        SIZE_HEIGHT[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Background cover artwork — strictly hidden at rest, de-pixelates on hover */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0",
        ].join(" ")}
      >
        {project.screenshot ? (
          <PixelRevealImage
            src={project.screenshot.src}
            alt=""
            mode="hover"
            active={isHovered}
            className="h-full w-full"
            objectFit="cover"
            objectPosition={project.screenshot.trimRight ? "left" : "center"}
            trimRight={project.screenshot.trimRight}
          />
        ) : (
          <PixelArtwork
            slug={project.slug}
            className="pixelated h-full w-full opacity-55"
          />
        )}
      </div>

      {/* Dark/tinted gradient scrim so white card text stays crisp over screenshots in BOTH Light & Dark modes */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0",
        ].join(" ")}
        style={{
          background: project.screenshot?.lightScrim
            ? "linear-gradient(to top, rgba(14, 7, 10, 0.88) 0%, rgba(14, 7, 10, 0.28) 46%, rgba(14, 7, 10, 0.06) 100%)"
            : `linear-gradient(to top, color-mix(in srgb, ${project.accentColor} 88%, #000) 0%, color-mix(in srgb, ${project.accentColor} 58%, transparent) 55%, color-mix(in srgb, ${project.accentColor} 28%, transparent) 100%)`,
        }}
      />

      {/* Top-end Private badge */}
      {project.isPrivate && (
        <div className="pointer-events-none absolute top-6 end-6 z-10">
          <PixelBadge tone={isHovered ? "wash" : "soft"} pixel>
            <span className="led led--amber" style={{ width: 6, height: 6 }} aria-hidden="true" />
            <span>PRIVATE</span>
          </PixelBadge>
        </div>
      )}

      {/* Bottom-start content stack */}
      <div className="relative z-10 flex flex-col gap-3 p-[var(--card-padding)]">
        {/* Eyebrow row — binary index at rest, pixel-dot slug label on hover */}
        <div
          className={[
            "flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider",
            isHovered ? "text-on-wash/85" : "text-ink-muted",
          ].join(" ")}
        >
          {isHovered ? (
            <span
              className="pixel-label inline-flex items-center gap-1.5 overflow-visible text-[12px] leading-[1.45] text-on-wash dark:text-[var(--vibe-accent)]"
              {...LATIN_PIXEL_PROPS}
            >
              <span className="inline-block h-1.5 w-1.5 bg-on-wash dark:bg-[var(--vibe-accent)]" aria-hidden="true" />
              <span className="inline-block h-1.5 w-1.5 bg-on-wash opacity-60 dark:bg-[var(--vibe-accent)]" aria-hidden="true" />
              <span className="inline-block h-1.5 w-1.5 bg-on-wash opacity-30 dark:bg-[var(--vibe-accent)]" aria-hidden="true" />
              <ScrambleText text={slugLabel} active={isHovered} duration={320} as="span" />
            </span>
          ) : (
            <span
              className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink"
              {...LATIN_PIXEL_PROPS}
            >
              {binaryIndex}
            </span>
          )}
          <span aria-hidden="true">/</span>
          <ScrambleText
            text={localize(project.categoryLabel)}
            active={isHovered}
            duration={300}
            as="span"
          />
          <span aria-hidden="true">·</span>
          <span
            className={[
              "pixel-label overflow-visible text-[12px] leading-[1.45]",
              isHovered ? "text-on-wash/80" : "text-ink-muted",
            ].join(" ")}
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text={project.year} active={isHovered} duration={320} as="span" />
          </span>
        </div>

        <h3
          className={[
            "break-words text-start font-extrabold uppercase tracking-tight",
            isHovered ? "crt-fringe text-on-wash" : "text-ink",
            TITLE_SIZE[size],
          ].join(" ")}
        >
          <bdi dir="ltr" lang="en">
            <ScrambleText
              text={project.title}
              active={isHovered}
              duration={320}
              className="inline-block"
              as="span"
            />
          </bdi>
        </h3>

        <p
          className={[
            "line-clamp-2 max-w-2xl text-sm leading-relaxed sm:text-base",
            isHovered ? "text-on-wash/90" : "text-ink-muted",
          ].join(" ")}
        >
          {localize(project.summary)}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5" dir="ltr" lang="en">
            {project.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className={[
                  "pixel-label inline-flex items-center overflow-visible border px-2.5 py-1 text-[10px] leading-[1.45]",
                  isHovered
                    ? "border-on-wash/40 bg-wash-charcoal/70 text-on-wash"
                    : "border-ink-20 bg-soft text-ink",
                ].join(" ")}
                {...LATIN_PIXEL_PROPS}
              >
                <ScrambleText text={tag} active={isHovered} duration={320} as="span" />
              </span>
            ))}
          </div>

          <span
            className={[
              "text-xs font-bold uppercase tracking-wider underline-offset-4 group-hover:underline",
              isHovered ? "text-on-wash dark:text-[var(--vibe-accent)]" : "text-ink",
            ].join(" ")}
          >
            <ScrambleText
              text={t.projects.viewCaseStudy}
              active={isHovered}
              duration={300}
              as="span"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
