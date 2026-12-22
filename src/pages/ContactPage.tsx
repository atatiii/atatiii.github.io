import { useCallback, useEffect, useRef, useState } from "react";
import { ScrambleText } from "../components/fx/ScrambleText";
import { LedBadge } from "../components/ui/LedBadge";
import { PixelBadge } from "../components/ui/PixelBadge";
import { PixelButton } from "../components/ui/PixelButton";
import { CONTACT_COPY, SITE_CONFIG, SITE_META, type LocalizedText } from "../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick, playHover } from "../lib/sfx";

type CopyKey = "email" | "telegram" | "github";

const COPY_HANDLE_LABEL: LocalizedText = {
  en: "Copy handle",
  fa: "کپی نشانی",
};

function copyTextFallback(value: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = value;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactPage() {
  const { language, localize, t } = useLanguage();
  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [headerHovered, setHeaderHovered] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<CopyKey | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(async (key: CopyKey, value: string) => {
    playClick();
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        success = true;
      } else {
        success = copyTextFallback(value);
      }
    } catch {
      success = copyTextFallback(value);
    }

    if (success) {
      setCopiedKey(key);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopiedKey(null), 2000);
    }
  }, []);

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    SITE_META[language].emailSubject,
  )}`;
  const telegramHandle = `@${SITE_CONFIG.telegram}`;
  const telegramHref = `https://t.me/${SITE_CONFIG.telegram}`;
  const githubHandle = "github.com/atatiii";

  return (
    <div className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Availability & heading tile */}
      <header
        onMouseEnter={() => setHeaderHovered(true)}
        onMouseLeave={() => setHeaderHovered(false)}
        className={[
          "flex flex-col gap-5 border-4 bg-page p-[var(--card-padding)] transition-colors duration-200",
          headerHovered ? "border-accent" : "border-ink",
        ].join(" ")}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <LedBadge tone="green" blink>
            {localize(SITE_CONFIG.availability.label)}
          </LedBadge>
          <span
            className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
            {...LATIN_PIXEL_PROPS}
          >
            <ScrambleText text="04 / CONTACT" active={headerHovered} as="span" />
          </span>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          <ScrambleText text={localize(CONTACT_COPY.heading)} active={headerHovered} as="span" />
        </h1>

        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">
          {localize(CONTACT_COPY.description)}
        </p>
      </header>

      {/* 3 direct action tiles (zero fake backend form) */}
      <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-3">
        {/* Email */}
        <article
          onMouseEnter={() => {
            playHover();
            setHoveredCard("email");
          }}
          onMouseLeave={() => setHoveredCard((cur) => (cur === "email" ? null : cur))}
          className={[
            "flex flex-col justify-between gap-6 border-4 bg-soft p-[var(--card-padding)] transition-colors duration-200",
            hoveredCard === "email" ? "border-accent" : "border-ink",
          ].join(" ")}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span
                className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
                {...LATIN_PIXEL_PROPS}
              >
                <ScrambleText text="01" active={hoveredCard === "email"} as="span" />
              </span>
              <PixelBadge tone="solid" pixel>
                <ScrambleText text="EMAIL" active={hoveredCard === "email"} as="span" />
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">
              <ScrambleText text={t.contact.emailLabel} active={hoveredCard === "email"} as="span" />
            </h2>
            <p
              className="break-all font-mono text-sm font-bold text-ink-muted"
              dir="ltr"
              lang="en"
            >
              {SITE_CONFIG.email}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <PixelButton href={mailtoHref} variant="primary" fullWidth>
              {localize(CONTACT_COPY.emailCta)}
            </PixelButton>
            <PixelButton
              variant="secondary"
              fullWidth
              silent
              onClick={() => handleCopy("email", SITE_CONFIG.email)}
              aria-live="polite"
            >
              {copiedKey === "email" ? t.contact.copied : t.contact.copyEmail}
            </PixelButton>
          </div>
        </article>

        {/* Telegram */}
        <article
          onMouseEnter={() => {
            playHover();
            setHoveredCard("telegram");
          }}
          onMouseLeave={() => setHoveredCard((cur) => (cur === "telegram" ? null : cur))}
          className={[
            "flex flex-col justify-between gap-6 border-4 bg-soft p-[var(--card-padding)] transition-colors duration-200",
            hoveredCard === "telegram" ? "border-accent" : "border-ink",
          ].join(" ")}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span
                className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
                {...LATIN_PIXEL_PROPS}
              >
                <ScrambleText text="02" active={hoveredCard === "telegram"} as="span" />
              </span>
              <PixelBadge tone="default" pixel>
                <ScrambleText text="TELEGRAM" active={hoveredCard === "telegram"} as="span" />
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">
              <ScrambleText
                text={t.contact.telegramLabel}
                active={hoveredCard === "telegram"}
                as="span"
              />
            </h2>
            <p className="font-mono text-sm font-bold text-ink-muted" dir="ltr" lang="en">
              {telegramHandle}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <PixelButton
              href={telegramHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              fullWidth
            >
              {localize(CONTACT_COPY.telegramCta)}
            </PixelButton>
            <PixelButton
              variant="secondary"
              fullWidth
              silent
              onClick={() => handleCopy("telegram", telegramHandle)}
              aria-live="polite"
            >
              {copiedKey === "telegram" ? t.contact.copied : localize(COPY_HANDLE_LABEL)}
            </PixelButton>
          </div>
        </article>

        {/* GitHub */}
        <article
          onMouseEnter={() => {
            playHover();
            setHoveredCard("github");
          }}
          onMouseLeave={() => setHoveredCard((cur) => (cur === "github" ? null : cur))}
          className={[
            "flex flex-col justify-between gap-6 border-4 bg-soft p-[var(--card-padding)] transition-colors duration-200",
            hoveredCard === "github" ? "border-accent" : "border-ink",
          ].join(" ")}
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span
                className="pixel-label overflow-visible text-[12px] leading-[1.45] text-ink-muted"
                {...LATIN_PIXEL_PROPS}
              >
                <ScrambleText text="03" active={hoveredCard === "github"} as="span" />
              </span>
              <PixelBadge tone="default" pixel>
                <ScrambleText text="GITHUB" active={hoveredCard === "github"} as="span" />
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">
              <ScrambleText text={t.contact.githubLabel} active={hoveredCard === "github"} as="span" />
            </h2>
            <p className="font-mono text-sm font-bold text-ink-muted" dir="ltr" lang="en">
              {githubHandle}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <PixelButton
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              fullWidth
            >
              {t.contact.githubLabel}
            </PixelButton>
            <PixelButton
              variant="secondary"
              fullWidth
              silent
              onClick={() => handleCopy("github", SITE_CONFIG.github)}
              aria-live="polite"
            >
              {copiedKey === "github" ? t.contact.copied : localize(COPY_HANDLE_LABEL)}
            </PixelButton>
          </div>
        </article>
      </div>
    </div>
  );
}
