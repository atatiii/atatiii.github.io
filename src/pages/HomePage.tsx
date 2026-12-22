import { useState } from "react";
import { Link } from "react-router-dom";
import { ScrambleText } from "../components/fx/ScrambleText";
import { LedBadge } from "../components/ui/LedBadge";
import { PixelBadge } from "../components/ui/PixelBadge";
import { PixelButton } from "../components/ui/PixelButton";
import { ProjectCard } from "../components/ui/ProjectCard";
import { getProjectBySlug } from "../data/projects";
import { CONTACT_COPY, SITE_CONFIG, type LocalizedText } from "../data/site";
import { TECH_STACK } from "../data/stack";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

const KEY_STACK_NAMES = ["Python", "FastAPI", "aiogram", "WooCommerce"] as const;

const ABOUT_TILE_CTA: LocalizedText = {
  en: "Explore workflow",
  fa: "مشاهده روش کار",
};

const STACK_TILE_CTA: LocalizedText = {
  en: "View full stack",
  fa: "مشاهده کل ابزارها",
};

const CONTACT_TILE_CTA: LocalizedText = {
  en: "Start a project",
  fa: "شروع یک پروژه",
};

export function HomePage() {
  const { language, localize, t } = useLanguage();
  const [heroHovered, setHeroHovered] = useState(false);
  const [hoveredTile, setHoveredTile] = useState<"about" | "stack" | "contact" | null>(null);

  const propertyManager = getProjectBySlug("property-manager");
  const wooforge = getProjectBySlug("wooforge");
  const freelanceSniper = getProjectBySlug("freelance-sniper");
  const bloodborneShowcase = getProjectBySlug("bloodborne-showcase");

  const keyStack = TECH_STACK.filter((item) =>
    (KEY_STACK_NAMES as readonly string[]).includes(item.name),
  );

  const stackCount = String(TECH_STACK.length).padStart(2, "0");

  return (
    <div className="grid grid-cols-1 gap-[40px] min-[1025px]:grid-cols-6 min-[1025px]:gap-[50px]">
      {/* Row 1: Hero tile (col-span-6) */}
      <section
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        className={[
          "flex min-h-[380px] flex-col justify-between gap-8 border-4 bg-page p-[var(--card-padding)] transition-colors duration-200 min-[1025px]:col-span-6 min-[1025px]:min-h-[520px]",
          heroHovered ? "border-accent" : "border-ink",
        ].join(" ")}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <LedBadge tone="green" blink>
            {localize(SITE_CONFIG.availability.label)}
          </LedBadge>
          <span className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted" {...LATIN_PIXEL_PROPS}>
            <ScrambleText text="01 / PORTFOLIO" active={heroHovered} duration={300} as="span" />
          </span>
        </div>

        <div className="flex flex-col gap-5">
          <h1
            className={
              language === "en"
                ? "break-words text-[clamp(34px,8.5vw,100px)] font-black uppercase leading-[1.02] tracking-tight text-ink"
                : "break-words text-[clamp(34px,5.5vw,76px)] font-black leading-[1.35] text-ink"
            }
          >
            {t.home.titleLines.map((line) => (
              <ScrambleText
                key={line}
                text={line}
                active={heroHovered}
                duration={320}
                as="span"
                className="block"
              />
            ))}
          </h1>

          <p className="max-w-3xl text-base text-ink-muted sm:text-lg">
            {localize(SITE_CONFIG.heroDescription)}
          </p>

          <div className="flex flex-wrap items-center gap-2">
            {SITE_CONFIG.specialties.map((specialty) => (
              <PixelBadge key={specialty.en} tone="soft">
                {localize(specialty)}
              </PixelBadge>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <PixelButton to="/projects" variant="primary" size="lg">
            {t.home.ctaPrimary}
          </PixelButton>
          <PixelButton to="/contact" variant="secondary" size="lg">
            {t.home.ctaSecondary}
          </PixelButton>
        </div>
      </section>

      {/* Row 2: Featured projects (col-span-3 x 2) */}
      {propertyManager && (
        <ProjectCard
          project={propertyManager}
          size="medium"
          className="min-h-[400px] min-[1025px]:col-span-3"
        />
      )}
      {wooforge && (
        <ProjectCard
          project={wooforge}
          size="medium"
          className="min-h-[400px] min-[1025px]:col-span-3"
        />
      )}

      {/* Row 3: Featured projects (col-span-3 x 2) */}
      {freelanceSniper && (
        <ProjectCard
          project={freelanceSniper}
          size="medium"
          className="min-h-[400px] min-[1025px]:col-span-3"
        />
      )}
      {bloodborneShowcase && (
        <ProjectCard
          project={bloodborneShowcase}
          size="medium"
          className="min-h-[400px] min-[1025px]:col-span-3"
        />
      )}

      {/* Row 4: 3 compact utility tiles (col-span-2 x 3) */}
      <Link
        to="/about"
        onMouseEnter={() => {
          playHover();
          setHoveredTile("about");
        }}
        onMouseLeave={() => setHoveredTile(null)}
        onFocus={() => setHoveredTile("about")}
        onBlur={() => setHoveredTile(null)}
        onClick={() => playClick()}
        className="group flex min-h-[240px] flex-col justify-between gap-5 border-4 border-ink bg-soft p-[var(--card-padding)] text-ink transition-colors duration-200 hover:bg-ink-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink min-[1025px]:col-span-2"
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text="05" active={hoveredTile === "about"} duration={280} as="span" />
          </span>
          <PixelBadge tone="default" pixel>
            <ScrambleText text="ABOUT" active={hoveredTile === "about"} duration={280} as="span" />
          </PixelBadge>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            <ScrambleText
              text={`${t.about.title}${language === "fa" ? " و " : " & "}${t.about.approachTitle}`}
              active={hoveredTile === "about"}
              duration={300}
              as="span"
            />
          </h2>
          {t.about.approach[0] && (
            <p className="text-sm leading-relaxed text-ink-muted">{t.about.approach[0]}</p>
          )}
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink underline-offset-4 group-hover:underline">
          <ScrambleText
            text={localize(ABOUT_TILE_CTA)}
            active={hoveredTile === "about"}
            duration={300}
            as="span"
          />
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            →
          </span>
        </span>
      </Link>

      <Link
        to="/about#stack"
        onMouseEnter={() => {
          playHover();
          setHoveredTile("stack");
        }}
        onMouseLeave={() => setHoveredTile(null)}
        onFocus={() => setHoveredTile("stack")}
        onBlur={() => setHoveredTile(null)}
        onClick={() => playClick()}
        className="group flex min-h-[240px] flex-col justify-between gap-5 border-4 border-ink bg-soft p-[var(--card-padding)] text-ink transition-colors duration-200 hover:bg-ink-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink min-[1025px]:col-span-2"
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className="pixel-label overflow-visible text-[16px] leading-[1.45] text-ink"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText
              text={stackCount}
              active={hoveredTile === "stack"}
              duration={280}
              as="span"
            />
          </span>
          <PixelBadge tone="solid" pixel>
            <ScrambleText text="STACK" active={hoveredTile === "stack"} duration={280} as="span" />
          </PixelBadge>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            <ScrambleText
              text={t.about.stackTitle}
              active={hoveredTile === "stack"}
              duration={300}
              as="span"
            />
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {keyStack.map((item) => (
              <PixelBadge key={item.name} tone={item.featured ? "solid" : "default"}>
                <span dir="ltr" lang="en">
                  {item.name}
                </span>
              </PixelBadge>
            ))}
          </div>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink underline-offset-4 group-hover:underline">
          <ScrambleText
            text={localize(STACK_TILE_CTA)}
            active={hoveredTile === "stack"}
            duration={300}
            as="span"
          />
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            →
          </span>
        </span>
      </Link>

      <Link
        to="/contact"
        onMouseEnter={() => {
          playHover();
          setHoveredTile("contact");
        }}
        onMouseLeave={() => setHoveredTile(null)}
        onFocus={() => setHoveredTile("contact")}
        onBlur={() => setHoveredTile(null)}
        onClick={() => playClick()}
        className="group flex min-h-[240px] flex-col justify-between gap-5 border-4 border-ink bg-soft p-[var(--card-padding)] text-ink transition-colors duration-200 hover:bg-ink-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink min-[1025px]:col-span-2"
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text="07" active={hoveredTile === "contact"} duration={280} as="span" />
          </span>
          <LedBadge tone="green" blink pixel={language === "en"}>
            {t.common.statusOnline}
          </LedBadge>
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
            <ScrambleText
              text={localize(CONTACT_COPY.heading)}
              active={hoveredTile === "contact"}
              duration={300}
              as="span"
            />
          </h2>
          <p className="line-clamp-2 text-sm leading-relaxed text-ink-muted">
            {localize(CONTACT_COPY.description)}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-ink underline-offset-4 group-hover:underline">
          <ScrambleText
            text={localize(CONTACT_TILE_CTA)}
            active={hoveredTile === "contact"}
            duration={300}
            as="span"
          />
          <span aria-hidden="true" className="inline-block rtl:rotate-180">
            →
          </span>
        </span>
      </Link>
    </div>
  );
}
