import type { ReactNode } from "react";
import { LATIN_PIXEL_PROPS } from "../../i18n/LanguageContext";

export type PixelBadgeTone = "default" | "solid" | "wash" | "soft";

export interface PixelBadgeProps {
  readonly children: ReactNode;
  readonly tone?: PixelBadgeTone;
  /** Set true for Latin/numeric-only badges to render in Press Start 2P */
  readonly pixel?: boolean;
  readonly className?: string;
}

const TONE_CLASSES: Readonly<Record<PixelBadgeTone, string>> = {
  default: "border border-ink-40 bg-transparent text-ink",
  solid: "border border-ink bg-ink text-on-ink",
  wash: "border border-on-wash/45 bg-wash-charcoal/75 text-on-wash",
  soft: "border border-ink-20 bg-soft text-ink",
};

export function PixelBadge({
  children,
  tone = "default",
  pixel = false,
  className = "",
}: PixelBadgeProps) {
  return (
    <span
      {...(pixel ? LATIN_PIXEL_PROPS : {})}
      className={[
        "inline-flex items-center gap-1.5 overflow-visible px-2.5 py-1",
        pixel ? "pixel-label text-[10px] leading-[1.45]" : "text-xs font-bold leading-normal",
        TONE_CLASSES[tone],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </span>
  );
}
