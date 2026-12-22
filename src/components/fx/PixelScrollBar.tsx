import { useEffect, useRef } from "react";

/**
 * 4px segmented pixel reading-progress bar pinned to the bottom edge of the
 * sticky Header. Uses --vibe-accent when a project vibe is active, or --ink
 * at rest. Zero React re-renders during scroll (direct rAF transform update)
 * and clean RTL mirroring via `origin-left rtl:origin-right`.
 */
export function PixelScrollBar() {
  const fillRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = fillRef.current;
      if (!el) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        scrollable <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / scrollable));
      el.style.transform = `scaleX(${ratio})`;
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-1 w-full overflow-hidden bg-ink-10"
    >
      <span
        ref={fillRef}
        className="pixel-scroll-fill block h-full w-full origin-left bg-[var(--vibe-accent,var(--ink))] rtl:origin-right"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}
