import { useCallback, useEffect, useRef, useState } from "react";
import { LedBadge } from "../components/ui/LedBadge";
import { PixelBadge } from "../components/ui/PixelBadge";
import { PixelButton } from "../components/ui/PixelButton";
import { CONTACT_COPY, SITE_CONFIG, SITE_META } from "../data/site";
import { LATIN_PIXEL_PROPS, useLanguage } from "../i18n/LanguageContext";
import { playClick } from "../lib/sfx";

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
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    playClick();
    let success = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.email);
        success = true;
      } else {
        success = copyTextFallback(SITE_CONFIG.email);
      }
    } catch {
      success = copyTextFallback(SITE_CONFIG.email);
    }

    if (success) {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    }
  }, []);

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    SITE_META[language].emailSubject,
  )}`;
  const telegramHref = `https://t.me/${SITE_CONFIG.telegram}`;

  return (
    <div className="flex flex-col gap-[40px] min-[1025px]:gap-[50px]">
      {/* Availability & heading tile */}
      <header className="flex flex-col gap-5 border-4 border-ink bg-page p-[var(--card-padding)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <LedBadge tone="green" blink>
            {localize(SITE_CONFIG.availability.label)}
          </LedBadge>
          <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
            04 / CONTACT
          </span>
        </div>

        <h1 className="text-headline font-extrabold uppercase leading-[var(--lh-display)] text-ink">
          {localize(CONTACT_COPY.heading)}
        </h1>

        <p className="max-w-2xl text-base text-ink-muted sm:text-lg">
          {localize(CONTACT_COPY.description)}
        </p>
      </header>

      {/* 3 direct action tiles (zero fake backend form) */}
      <div className="grid grid-cols-1 gap-[40px] lg:grid-cols-3">
        {/* Email */}
        <article className="flex flex-col justify-between gap-6 border-4 border-ink bg-soft p-[var(--card-padding)]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
                01
              </span>
              <PixelBadge tone="solid" pixel>
                EMAIL
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">{t.contact.emailLabel}</h2>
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
              onClick={handleCopyEmail}
              aria-live="polite"
            >
              {copied ? t.contact.copied : t.contact.copyEmail}
            </PixelButton>
          </div>
        </article>

        {/* Telegram */}
        <article className="flex flex-col justify-between gap-6 border-4 border-ink bg-soft p-[var(--card-padding)]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
                02
              </span>
              <PixelBadge tone="default" pixel>
                TELEGRAM
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">{t.contact.telegramLabel}</h2>
            <p className="font-mono text-sm font-bold text-ink-muted" dir="ltr" lang="en">
              @{SITE_CONFIG.telegram}
            </p>
          </div>

          <PixelButton
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            fullWidth
          >
            {localize(CONTACT_COPY.telegramCta)}
          </PixelButton>
        </article>

        {/* GitHub */}
        <article className="flex flex-col justify-between gap-6 border-4 border-ink bg-soft p-[var(--card-padding)]">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="pixel-label text-ink-muted" {...LATIN_PIXEL_PROPS}>
                03
              </span>
              <PixelBadge tone="default" pixel>
                GITHUB
              </PixelBadge>
            </div>
            <h2 className="text-2xl font-extrabold text-ink">{t.contact.githubLabel}</h2>
            <p className="font-mono text-sm font-bold text-ink-muted" dir="ltr" lang="en">
              github.com/atatiii
            </p>
          </div>

          <PixelButton
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            fullWidth
          >
            {t.contact.githubLabel}
          </PixelButton>
        </article>
      </div>
    </div>
  );
}
