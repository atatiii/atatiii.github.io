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
  const { localize, t, language } = useLanguage();
  const { setHoverVibe, hoverVibe } = useVibe();
  const isDimmed = hoverVibe !== null && hoverVibe.slug !== project.slug;
  const isHovered = hoverVibe?.slug === project.slug;
  const binaryIndex = toBinaryIndex(project.index);
  const slugLabel = project.slug.replace(/-/g, "_").toUpperCase();
  const isLatin = language === "en";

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
          />
        ) : (
          <PixelArtwork
            slug={project.slug}
            className="pixelated h-full w-full opacity-55"
          />
        )}
      </div>

      {/* Dark/vibe gradient scrim so foreground text stays legible over artwork */}
      <div
        aria-hidden="true"
        className={[
          "pointer-events-none absolute inset-0 transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0",
        ].join(" ")}
        style={{
          background:
            "linear-gradient(to top, color-mix(in srgb, var(--vibe-bg) 94%, #000) 0%, color-mix(in srgb, var(--vibe-bg) 62%, transparent) 55%, color-mix(in srgb, var(--vibe-bg) 35%, transparent) 100%)",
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
              className="pixel-label inline-flex items-center gap-1.5 text-[var(--vibe-accent)]"
              {...LATIN_PIXEL_PROPS}
            >
              <span className="inline-block h-1.5 w-1.5 bg-[var(--vibe-accent)]" aria-hidden="true" />
              <span className="inline-block h-1.5 w-1.5 bg-[var(--vibe-accent)] opacity-60" aria-hidden="true" />
              <span className="inline-block h-1.5 w-1.5 bg-[var(--vibe-accent)] opacity-30" aria-hidden="true" />
              <ScrambleText text={slugLabel} active={isHovered} duration={320} as="span" />
            </span>
          ) : (
            <span className="pixel-label text-ink" {...LATIN_PIXEL_PROPS}>
              {binaryIndex}
            </span>
          )}
          <span aria-hidden="true">/</span>
          <span>{localize(project.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span className={isHovered ? "pixel-label text-on-wash/80" : "pixel-label text-ink-muted"} {...LATIN_PIXEL_PROPS}>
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
          {isLatin ? (
            <ScrambleText
              text={project.title}
              active={isHovered}
              duration={320}
              className="block"
              as="span"
            />
          ) : (
            <bdi dir="ltr" lang="en">
              {project.title}
            </bdi>
          )}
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
            {project.tags.slice(0, 4).map((tag) =>
              isLatin ? (
                <ScrambleText
                  key={tag}
                  text={tag}
                  active={isHovered}
                  duration={320}
                  as="span"
                  className={[
                    "pixel-label inline-flex items-center border px-2.5 py-1",
                    isHovered
                      ? "border-on-wash/40 bg-wash-charcoal/60 text-on-wash"
                      : "border-ink-20 bg-soft text-ink",
                  ].join(" ")}
                />
              ) : (
                <PixelBadge key={tag} tone={isHovered ? "wash" : "soft"}>
                  {tag}
                </PixelBadge>
              ),
            )}
          </div>

          <span
            className={[
              "text-xs font-bold uppercase tracking-wider underline-offset-4 group-hover:underline",
              isHovered ? "text-[var(--vibe-accent)]" : "text-ink",
            ].join(" ")}
          >
            {t.projects.viewCaseStudy}
          </span>
        </div>
      </div>
    </Link>
  );
}
