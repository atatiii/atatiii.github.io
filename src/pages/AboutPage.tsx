import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PixelBadge } from "../components/ui/PixelBadge";
import { SITE_CONFIG, type LocalizedText } from "../data/site";
import { SERVICES, TECH_STACK, type TechStackItem } from "../data/stack";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";

interface StackCategory {
  readonly id: string;
  readonly code: string;
  readonly title: LocalizedText;
  readonly names: readonly string[];
}

const STACK_CATEGORIES: readonly StackCategory[] = [
  {
    id: "backend-automation",
    code: "01",
    title: {
      en: "Backend & Automation",
      fa: "بک\u200cاند و اتوماسیون",
    },
    names: ["Python", "FastAPI", "aiogram", "asyncio", "REST API"],
  },
  {
    id: "ecommerce-data",
    code: "02",
    title: {
      en: "E-Commerce & Data",
      fa: "فروشگاه و داده",
    },
    names: ["WooCommerce", "HPOS", "SQL Server", "SQLite", "Excel / CSV"],
  },
  {
    id: "frontend-tooling",
    code: "03",
    title: {
      en: "Frontend & Tooling",
      fa: "فرانت\u200cاند و ابزارها",
    },
    names: ["JavaScript", "HTML / CSS", "Git"],
  },
];

function getItemsForCategory(category: StackCategory): readonly TechStackItem[] {
  return TECH_STACK.filter((item) => category.names.includes(item.name));
}

export function AboutPage() {
  const { localize, t } = useLanguage();
  const { hash } = useLocation();

  useEffect(() => {
    if (hash !== "#stack") return;
    const target = document.getElementById("stack");
    if (!target) return;
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
  }, [hash]);

  return (
    <div className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Bio & engineering philosophy */}
      <section className="flex flex-col gap-6 border-4 border-ink bg-page p-[var(--card-padding)]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
            03 / ABOUT
          </span>
          <PixelBadge tone="soft">{localize(SITE_CONFIG.role)}</PixelBadge>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          {t.about.title}
        </h1>

        <p className="max-w-3xl text-base leading-relaxed text-ink sm:text-lg">
          {t.about.intro}
        </p>

        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {localize(SITE_CONFIG.heroDescription)}
        </p>

        <div className="flex flex-col gap-4 pt-2">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ink">
            {t.about.approachTitle}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {t.about.approach.map((point, index) => (
              <div
                key={point}
                className="flex flex-col gap-3 border-4 border-ink bg-soft p-5"
              >
                <span className="pixel-label text-[10px] text-accent" {...LATIN_PIXEL_PROPS}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-bold leading-relaxed text-ink">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services bento grid */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-title font-extrabold uppercase text-ink">
            {t.about.servicesTitle}
          </h2>
          <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
            {String(SERVICES.length).padStart(2, "0")} SERVICES
          </span>
        </div>

        <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col gap-4 border-4 border-ink bg-soft p-[var(--card-padding)]"
            >
              <PixelBadge tone="solid" pixel className="w-fit">
                {service.index}
              </PixelBadge>
              <h3 className="text-xl font-extrabold text-ink">{localize(service.title)}</h3>
              <p className="flex-1 text-sm leading-relaxed text-ink-muted">
                {localize(service.description)}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-2" dir="ltr" lang="en">
                {service.tags.map((tag) => (
                  <PixelBadge key={tag} tone="default">
                    {tag}
                  </PixelBadge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Categorized stack matrix (#stack) */}
      <section id="stack" className="flex scroll-mt-24 flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-title font-extrabold uppercase text-ink">
              {t.about.stackTitle}
            </h2>
            <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
              {String(TECH_STACK.length).padStart(2, "0")} TOOLS
            </span>
          </div>
          <p className="max-w-2xl text-sm text-ink-muted sm:text-base">
            {t.about.stackDescription}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-3">
          {STACK_CATEGORIES.map((category) => {
            const items = getItemsForCategory(category);
            return (
              <div
                key={category.id}
                className="flex flex-col gap-5 border-4 border-ink bg-page p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="pixel-label text-[10px] text-ink-muted" {...LATIN_PIXEL_PROPS}>
                      {category.code}
                    </span>
                    <h3 className="text-base font-extrabold uppercase text-ink">
                      {localize(category.title)}
                    </h3>
                  </div>
                  <PixelBadge tone="soft" pixel>
                    {String(items.length).padStart(2, "0")}
                  </PixelBadge>
                </div>

                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2" dir="ltr" lang="en">
                  {items.map((item) => (
                    <li
                      key={item.name}
                      className={[
                        "flex items-center justify-between gap-2 border-2 border-ink px-3 py-2.5 text-sm font-bold",
                        item.featured
                          ? "bg-ink text-on-ink sm:col-span-2"
                          : "bg-soft text-ink",
                      ].join(" ")}
                    >
                      <span>{item.name}</span>
                      <span
                        className={[
                          "pixel-label text-[10px]",
                          item.featured ? "text-on-ink/80" : "text-ink-muted",
                        ].join(" ")}
                        {...LATIN_PIXEL_PROPS}
                      >
                        {item.symbol}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
