import { useState } from "react";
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

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categoryKey === activeFilter);

  return (
    <div className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Page header */}
      <header className="flex flex-col gap-4 border-4 border-ink bg-page p-[var(--card-padding)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
            02 / PROJECTS
          </span>
          <PixelBadge tone="soft">{t.projects.resultCount(filteredProjects.length)}</PixelBadge>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          {t.projects.title}
        </h1>

        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">{t.projects.description}</p>
      </header>

      {/* Flat inline bracketed category filter bar (4px borders reserved strictly for cards) */}
      <div
        role="group"
        aria-label={t.projects.filtersLabel}
        className="flex flex-wrap items-center gap-y-2 border-b border-ink-20 pb-3"
      >
        {FILTER_OPTIONS.map((filter, index) => {
          const isActive = activeFilter === filter;
          const label = t.projects.filters[filter];

          return (
            <span key={filter} className="inline-flex items-center">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-2.5 select-none text-ink-40"
                >
                  |
                </span>
              )}
              <button
                type="button"
                aria-pressed={isActive}
                onMouseEnter={() => playHover()}
                onClick={() => {
                  playClick();
                  setActiveFilter(filter);
                }}
                className={[
                  "cursor-pointer px-1 py-1 transition-colors duration-200",
                  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                  language === "en"
                    ? "pixel-label text-[11px] leading-none"
                    : "text-sm font-bold leading-none",
                  isActive
                    ? "text-ink"
                    : "text-ink-muted hover:text-ink",
                ].join(" ")}
                {...(language === "en" ? LATIN_PIXEL_PROPS : {})}
              >
                {isActive ? `[${label}]` : label}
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
