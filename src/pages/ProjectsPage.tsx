import { useState } from "react";
import { PixelBadge } from "../components/ui/PixelBadge";
import { ProjectCard } from "../components/ui/ProjectCard";
import { PROJECTS, type ProjectCategoryKey } from "../data/projects";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

type FilterValue = "all" | ProjectCategoryKey;

const FILTER_OPTIONS: readonly FilterValue[] = ["all", "fullstack", "automation", "creative"];

export function ProjectsPage() {
  const { t } = useLanguage();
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

      {/* 0px-radius category filter bar */}
      <div
        role="group"
        aria-label={t.projects.filtersLabel}
        className="flex flex-wrap gap-3"
      >
        {FILTER_OPTIONS.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "all"
              ? PROJECTS.length
              : PROJECTS.filter((p) => p.categoryKey === filter).length;

          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onMouseEnter={() => playHover()}
              onClick={() => {
                playClick();
                setActiveFilter(filter);
              }}
              className={[
                "inline-flex min-h-11 cursor-pointer items-center gap-2.5 border-4 border-ink px-5 py-2 text-sm font-extrabold uppercase transition-colors duration-200",
                "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink",
                isActive
                  ? "bg-ink text-on-ink"
                  : "bg-page text-ink hover:bg-ink-10",
              ].join(" ")}
            >
              <span>{t.projects.filters[filter]}</span>
              <span
                className={[
                  "pixel-label text-[10px]",
                  isActive ? "text-on-ink/80" : "text-ink-muted",
                ].join(" ")}
                {...LATIN_PIXEL_PROPS}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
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
