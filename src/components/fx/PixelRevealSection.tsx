import { useEffect, useRef, useState, type ReactNode } from "react";

export interface PixelRevealSectionProps {
  readonly children: ReactNode;
  readonly className?: string;
  /** Optional stagger delay in ms (kept subtle, e.g. 0–120ms). */
  readonly delayMs?: number;
  readonly id?: string;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

/**
 * Lightweight stepped pixel entrance on viewport intersection.
 * Snaps in via `steps(3, end)` (`opacity` + `6px` vertical snap) once,
 * and is immediately visible under `prefers-reduced-motion: reduce`.
 */
export function PixelRevealSection({
  children,
  className = "",
  delayMs = 0,
  id,
}: PixelRevealSectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      id={id}
      className={[
        "pixel-scroll-reveal",
        visible ? "is-visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        delayMs > 0
          ? ({ "--reveal-delay": `${delayMs}ms` } as React.CSSProperties)
          : undefined
      }
    >
      {children}
    </div>
  );
}
