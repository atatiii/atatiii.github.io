import { useState } from "react";
import { ScrambleText } from "../components/fx/ScrambleText";
import { PixelBadge } from "../components/ui/PixelBadge";
import { ProjectCard } from "../components/ui/ProjectCard";
import { PROJECTS, type ProjectCategoryKey } from "../data/projects";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

type FilterValue = "all" | ProjectCategoryKey;

const FILTER_OPTIONS: readonly FilterValue[] = ["all", "fullstack", "automation", "creative"];

export function ProjectsPage() {
  const { language, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");
  const [hoveredFilter, setHoveredFilter] = useState<FilterValue | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categoryKey === activeFilter);

  return (
    <div className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Page header */}
      <header
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => setHeaderHovered(false)}
        className={[
          "flex flex-col gap-4 border-4 bg-page p-[var(--card-padding)] transition-colors duration-200",
          headerHovered ? "border-accent" : "border-ink",
        ].join(" ")}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text="02 / PROJECTS" active={headerHovered} as="span" />
          </span>
          <PixelBadge tone="soft">{t.projects.resultCount(filteredProjects.length)}</PixelBadge>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          <ScrambleText text={t.projects.title} active={headerHovered} as="span" />
        </h1>

        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">{t.projects.description}</p>
      </header>

      {/* Flat inline bracketed category filter bar */}
      <div
        role="group"
        aria-label={t.projects.filtersLabel}
        className="flex flex-wrap items-center gap-y-2 border-b border-ink-20 pb-3"
      >
        {FILTER_OPTIONS.map((filter, index) => {
          const isActive = activeFilter === filter;
          const label = t.projects.filters[filter];
          const displayLabel = isActive ? `[${label}]` : label;

          return (
            <span key={filter} className="inline-flex items-center">
              {index > 0 && (
                <span aria-hidden="true" className="mx-2.5 select-none text-ink-40">
                  |
                </span>
              )}
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => {
                  playHover();
                  setHoveredFilter(filter);
                }}
                onMouseLeave={() => setHoveredFilter((cur) => (cur === filter ? null : cur))}
                onFocus={() => setHoveredFilter(filter)}
                onBlur={() => setHoveredFilter((cur) => (cur === filter ? null : cur))}
                onClick={() => {
                  playClick();
                  setActiveFilter(filter);
                }}
                className={[
                  "cursor-pointer overflow-visible px-1.5 py-1 transition-colors duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  language === "en"
                    ? "pixel-label text-[12px] leading-[1.45]"
                    : "text-sm font-bold leading-normal",
                  isActive ? "text-accent" : "text-ink-muted hover:text-ink",
                ].join(" ")}
                {...(language === "en" ? LATIN_PIXEL_PROPS : {})}
              >
                <ScrambleText
                  text={displayLabel}
                  active={hoveredFilter === filter}
                  as="span"
                />
              </button>
            </span>
          );
        })}
      </div>

      {/* 2-column Bento grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-[40px] md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} size="medium" />
          ))}
        </div>
      ) : (
        <div className="border-4 border-ink bg-soft p-[var(--card-padding)] text-center">
          <p className="text-base font-bold text-ink-muted">{t.projects.empty}</p>
        </div>
      )}
    </div>
  );
}
