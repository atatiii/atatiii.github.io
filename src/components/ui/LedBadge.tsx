import type { ReactNode } from "react";
import { LATIN_PIXEL_PROPS } from "../../i18n/LanguageContext";

export type LedTone = "green" | "red" | "amber";

export interface LedBadgeProps {
  readonly children: ReactNode;
  readonly tone?: LedTone;
  /**
   * Pixel-label mode: Latin/numeric-only badges render in Press Start 2P.
   * Persian content automatically falls back to Vazirmatn via `.pixel-label:lang(fa)`.
   */
  readonly pixel?: boolean;
  readonly blink?: boolean;
  readonly className?: string;
}

const TONE_CLASS: Readonly<Record<LedTone, string>> = {
  green: "led--green",
  red: "led--red",
  amber: "led--amber",
};

/**
 * Status pill with a blinking pixel LED square. 0-radius, hairline-bordered.
 * LED size defaults to 6px (matches existing badge usage in App.tsx).
 */
export function LedBadge({
  children,
  tone = "green",
  pixel = false,
  blink = true,
  className = "",
}: LedBadgeProps) {
  return (
    <span
      {...(pixel ? LATIN_PIXEL_PROPS : {})}
      className={[
        "inline-flex items-center gap-1.5 border px-2.5 py-1 leading-none",
        "border-ink bg-page text-ink",
        pixel ? "pixel-label" : "text-xs font-bold",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span
        aria-hidden="true"
        className={[
          "led",
          TONE_CLASS[tone],
          blink ? "led--blink animate-led-blink" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ width: 6, height: 6 }}
      />
      <span>{children}</span>
    </span>
  );
}
