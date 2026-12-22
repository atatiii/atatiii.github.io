import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PixelRevealSection } from "../components/fx/PixelRevealSection";
import { ScrambleText } from "../components/fx/ScrambleText";
import { PixelBadge } from "../components/ui/PixelBadge";
import { SITE_CONFIG, type LocalizedText } from "../data/site";
import { SERVICES, TECH_STACK, type TechStackItem } from "../data/stack";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playHover } from "../lib/sfx";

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

const MANIFESTO = {
  lead: {
    en: "Software should remove friction, not add ceremony.",
    fa: "نرم\u200cافزار باید کار را ساده\u200cتر کند، نه پیچیده\u200cتر.",
  },
  middle: {
    en: "No bloated frameworks, no brittle glue scripts, no manual copy-paste loops.",
    fa: "بدون ابزارهای سنگین و اضافه، بدون اسکریپت\u200cهای شکننده و بدون تکرارهای دستی خسته\u200cکننده.",
  },
  punchline: {
    en: "Just lean, local-first systems built for real daily workflows.",
    fa: "فقط سیستم\u200cهای سبک و کاربردی که برای کارهای روزمره واقعی ساخته شده\u200cاند.",
  },
} as const;

export function AboutPage() {
  const { localize, t } = useLanguage();
  const { hash } = useLocation();
  const [heroHovered, setHeroHovered] = useState(false);
  const [hoveredApproach, setHoveredApproach] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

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
      <section
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        className={[
          "flex flex-col gap-6 border-4 bg-page p-[var(--card-padding)] transition-colors duration-200",
          heroHovered ? "border-accent" : "border-ink",
        ].join(" ")}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text="03 / ABOUT" active={heroHovered} as="span" />
          </span>
          <PixelBadge tone="soft">{localize(SITE_CONFIG.role)}</PixelBadge>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          <ScrambleText text={t.about.title} active={heroHovered} as="span" />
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
            {t.about.approach.map((point, index) => {
              const isCardHovered = hoveredApproach === index;
              return (
                <div
                  key={point}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredApproach(index);
                  }}
                  onMouseLeave={() => setHoveredApproach((cur) => (cur === index ? null : cur))}
                  className={[
                    "flex flex-col gap-3 border-4 bg-soft p-5 transition-colors duration-200",
                    isCardHovered ? "border-accent" : "border-ink",
                  ].join(" ")}
                >
                  <span
                    className="pixel-label overflow-visible text-[12px] leading-[1.45] text-accent"
                    {...LATIN_PIXEL_PROPS}
                  >
                    <ScrambleText
                      text={String(index + 1).padStart(2, "0")}
                      active={isCardHovered}
                      as="span"
                    />
                  </span>
                  <p className="text-sm font-bold leading-relaxed text-ink">{point}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Centered 3-tone manifesto intro with stepped scroll-reveal */}
      <PixelRevealSection>
        <section className="relative overflow-hidden py-8 text-center sm:py-12">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute start-6 top-4 h-1.5 w-1.5 bg-ink-20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute end-10 top-6 h-1.5 w-1.5 bg-accent/60"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 start-14 h-1 w-1 bg-ink-40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 end-8 h-1.5 w-1.5 bg-ink-20"
          />

          <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 px-4">
            <p className="text-xl font-extrabold leading-[var(--lh-heading)] text-ink sm:text-3xl">
              {localize(MANIFESTO.lead)}
            </p>
            <p className="max-w-2xl text-base font-medium leading-relaxed text-ink-muted sm:text-xl">
              {localize(MANIFESTO.middle)}
            </p>
            <p className="text-xl font-extrabold leading-[var(--lh-heading)] text-ink sm:text-3xl">
              {localize(MANIFESTO.punchline)}
            </p>
          </div>
        </section>
      </PixelRevealSection>

      {/* Services bento grid */}
      <PixelRevealSection>
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-title font-extrabold uppercase text-ink">
              {t.about.servicesTitle}
            </h2>
            <span
              className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
              {...LATIN_PIXEL_PROPS}
            >
              {String(SERVICES.length).padStart(2, "0")} SERVICES
            </span>
          </div>

          <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-3">
            {SERVICES.map((service) => {
              const isHovered = hoveredService === service.id;
              return (
                <article
                  key={service.id}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredService(service.id);
                  }}
                  onMouseLeave={() =>
                    setHoveredService((cur) => (cur === service.id ? null : cur))
                  }
                  className={[
                    "flex flex-col gap-4 border-4 bg-soft p-[var(--card-padding)] transition-colors duration-200",
                    isHovered ? "border-accent" : "border-ink",
                  ].join(" ")}
                >
                  <PixelBadge tone="solid" pixel className="w-fit">
                    <ScrambleText text={service.index} active={isHovered} as="span" />
                  </PixelBadge>
                  <h3 className="text-xl font-extrabold text-ink">
                    <ScrambleText text={localize(service.title)} active={isHovered} as="span" />
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-ink-muted">
                    {localize(service.description)}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-2" dir="ltr" lang="en">
                    {service.tags.map((tag) => (
                      <PixelBadge key={tag} tone="default">
                        <ScrambleText text={tag} active={isHovered} as="span" />
                      </PixelBadge>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </PixelRevealSection>

      {/* Categorized stack matrix (#stack) */}
      <PixelRevealSection id="stack" className="scroll-mt-24">
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-title font-extrabold uppercase text-ink">
                {t.about.stackTitle}
              </h2>
              <span
                className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
                {...LATIN_PIXEL_PROPS}
              >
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
              const isCatHovered = hoveredCategory === category.id;
              return (
                <div
                  key={category.id}
                  onMouseEnter={() => {
                    playHover();
                    setHoveredCategory(category.id);
                  }}
                  onMouseLeave={() =>
                    setHoveredCategory((cur) => (cur === category.id ? null : cur))
                  }
                  className={[
                    "flex flex-col gap-5 border-4 bg-page p-6 transition-colors duration-200",
                    isCatHovered ? "border-accent" : "border-ink",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
                        {...LATIN_PIXEL_PROPS}
                      >
                        <ScrambleText text={category.code} active={isCatHovered} as="span" />
                      </span>
                      <h3 className="text-base font-extrabold uppercase text-ink">
                        <ScrambleText
                          text={localize(category.title)}
                          active={isCatHovered}
                          as="span"
                        />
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
                        onMouseEnter={() => playHover()}
                        className={[
                          "flex items-center justify-between gap-2 border-2 border-ink px-3 py-2.5 text-sm font-bold transition-colors duration-150",
                          item.featured
                            ? "bg-ink text-on-ink sm:col-span-2"
                            : "bg-soft text-ink hover:bg-ink hover:text-on-ink",
                        ].join(" ")}
                      >
                        <span>{item.name}</span>
                        <span
                          className="pixel-label overflow-visible text-[10px] leading-[1.45] opacity-75"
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
      </PixelRevealSection>
    </div>
  );
}
