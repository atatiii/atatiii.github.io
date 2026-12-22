import { useEffect, useRef, useState } from "react";

/**
 * Canvas-based pixelated image reveal + scroll-velocity pixelation.
 *
 * - ALWAYS renders the base `<img>` visibly (`opacity-100`) so cached or
 *   slow-loading images never appear as blank boxes or flash white.
 * - Overlays a `<canvas>` ONLY while a de-pixelation reveal or scroll-velocity
 *   spike/decay is actively running, then unmounts the canvas so the crisp
 *   native `<img>` beneath shows cleanly.
 * - `mode="scroll"` triggers once via IntersectionObserver (threshold: 0.15)
 *   AND tracks `window` scroll velocity (`Math.abs(deltaY)`) when near/in the
 *   viewport to spike block size (8px–36px) with subtle horizontal slice jitter,
 *   then step-decays (32 → 20 → 12 → 6 → 3 → 1) over ~300ms after scroll stops.
 * - `mode="hover"` replays whenever `active={true}` is passed.
 * - Skips the canvas overlay completely under `prefers-reduced-motion`.
 */

export type PixelRevealMode = "scroll" | "hover";

export interface PixelRevealImageProps {
  readonly src: string;
  readonly alt: string;
  readonly mode?: PixelRevealMode;
  readonly active?: boolean;
  readonly width?: number;
  readonly height?: number;
  readonly className?: string;
  readonly objectFit?: "cover" | "contain" | "fill" | "none" | "scale-down";
  readonly objectPosition?: "center" | "left";
  /** Trim ~10px from the far-right edge (e.g. captured scrollbar sliver) inside overflow-hidden. */
  readonly trimRight?: boolean;
}

const BLOCK_SIZES = [28, 14, 7, 3, 1] as const;
const REVEAL_MS = 380;

const DECAY_STEPS = [32, 20, 12, 6, 3, 1] as const;
const DECAY_MS = 300;
const SCROLL_STOP_DEBOUNCE_MS = 70;
const JITTER_BANDS = 5;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

interface SourceRect {
  sx: number;
  sy: number;
  sw: number;
  sh: number;
}

function computeSourceRect(
  natW: number,
  natH: number,
  dstW: number,
  dstH: number,
  fit: NonNullable<PixelRevealImageProps["objectFit"]>,
  position: NonNullable<PixelRevealImageProps["objectPosition"]>,
  trimRight: boolean,
): SourceRect {
  const usableW = trimRight && natW > 20 ? natW - 10 : natW;
  if (usableW <= 0 || natH <= 0 || dstW <= 0 || dstH <= 0 || fit === "fill" || fit === "none") {
    return { sx: 0, sy: 0, sw: usableW, sh: natH };
  }
  const natAspect = usableW / natH;
  const dstAspect = dstW / dstH;

  if (fit === "cover") {
    if (natAspect > dstAspect) {
      const sw = natH * dstAspect;
      const sx = position === "left" ? 0 : (usableW - sw) / 2;
      return { sx, sy: 0, sw, sh: natH };
    }
    const sh = usableW / dstAspect;
    return { sx: 0, sy: (natH - sh) / 2, sw: usableW, sh };
  }

  return { sx: 0, sy: 0, sw: usableW, sh: natH };
}

function paintCanvasFrame(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  container: HTMLDivElement,
  objectFit: NonNullable<PixelRevealImageProps["objectFit"]>,
  objectPosition: NonNullable<PixelRevealImageProps["objectPosition"]>,
  trimRight: boolean,
  blockSize: number,
  jitterPx: number,
  off: HTMLCanvasElement,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx || !img.complete || img.naturalWidth === 0) return;

  const rect = container.getBoundingClientRect();
  const cssW = Math.max(1, Math.round(rect.width > 0 ? rect.width : img.naturalWidth));
  const cssH = Math.max(1, Math.round(rect.height > 0 ? rect.height : img.naturalHeight));
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const targetW = Math.floor(cssW * dpr);
  const targetH = Math.floor(cssH * dpr);
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssW, cssH);

  const srcRect = computeSourceRect(
    img.naturalWidth,
    img.naturalHeight,
    cssW,
    cssH,
    objectFit,
    objectPosition,
    trimRight,
  );

  if (blockSize <= 1) {
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(
      img,
      srcRect.sx,
      srcRect.sy,
      srcRect.sw,
      srcRect.sh,
      0,
      0,
      cssW,
      cssH,
    );
    return;
  }

  const offCtx = off.getContext("2d");
  if (!offCtx) return;

  const smallW = Math.max(1, Math.floor(cssW / blockSize));
  const smallH = Math.max(1, Math.floor(cssH / blockSize));
  off.width = smallW;
  off.height = smallH;
  offCtx.imageSmoothingEnabled = true;
  offCtx.drawImage(
    img,
    srcRect.sx,
    srcRect.sy,
    srcRect.sw,
    srcRect.sh,
    0,
    0,
    smallW,
    smallH,
  );

  ctx.imageSmoothingEnabled = false;
  // Always draw the unshifted base frame first so edges never show gaps or flash white.
  ctx.drawImage(off, 0, 0, smallW, smallH, 0, 0, cssW, cssH);

  if (jitterPx > 0 && blockSize >= 8) {
    const bandSrcH = smallH / JITTER_BANDS;
    const bandDstH = cssH / JITTER_BANDS;
    for (let i = 0; i < JITTER_BANDS; i++) {
      const sign = i % 2 === 0 ? 1 : -1;
      const offset = sign * jitterPx;
      ctx.drawImage(
        off,
        0,
        i * bandSrcH,
        smallW,
        bandSrcH,
        offset,
        i * bandDstH,
        cssW,
        bandDstH,
      );
    }
  }
}

export function PixelRevealImage({
  src,
  alt,
  mode = "scroll",
  active = false,
  width,
  height,
  className = "",
  objectFit = "cover",
  objectPosition = "center",
  trimRight = false,
}: PixelRevealImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const hasPlayedScrollRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const lastScrollYRef = useRef(0);
  const scrollStopTimerRef = useRef<number | null>(null);
  const decayRafRef = useRef<number | null>(null);
  const pendingSpikeRef = useRef<{ blockSize: number; jitter: number } | null>(null);

  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [scrollOverlayActive, setScrollOverlayActive] = useState(false);
  const [runId, setRunId] = useState(0);

  const getOffscreen = (): HTMLCanvasElement => {
    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement("canvas");
    }
    return offscreenRef.current;
  };

  // Reset state on src change and detect already-cached images immediately.
  useEffect(() => {
    hasPlayedScrollRef.current = false;
    setIsAnimating(false);
    setScrollOverlayActive(false);
    setInView(false);
    pendingSpikeRef.current = null;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  // IntersectionObserver for scroll mode (attached to always-mounted container).
  useEffect(() => {
    if (mode !== "scroll") return;
    const node = containerRef.current;
    if (!node) return;
    if (prefersReducedMotion()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [mode, src]);

  // Trigger scroll-mode reveal once both loaded and intersecting.
  useEffect(() => {
    if (mode !== "scroll") return;
    if (!loaded || !inView || hasPlayedScrollRef.current || prefersReducedMotion()) return;
    hasPlayedScrollRef.current = true;
    setIsAnimating(true);
    setRunId((n) => n + 1);
  }, [mode, loaded, inView]);

  // Trigger hover-mode reveal whenever `active` flips true.
  useEffect(() => {
    if (mode !== "hover") return;
    if (active && loaded && !prefersReducedMotion()) {
      setIsAnimating(true);
      setRunId((n) => n + 1);
    } else {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      setIsAnimating(false);
    }
  }, [mode, active, loaded]);

  // Draw the stepped de-pixelation overlay while initial/hover reveal runs.
  useEffect(() => {
    if (!isAnimating || runId === 0) return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const container = containerRef.current;
    if (!canvas || !img || !container || !img.complete || img.naturalWidth === 0) {
      setIsAnimating(false);
      return;
    }

    const off = getOffscreen();
    paintCanvasFrame(canvas, img, container, objectFit, objectPosition, trimRight, BLOCK_SIZES[0], 0, off);

    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / REVEAL_MS);
      const idx = Math.min(BLOCK_SIZES.length - 1, Math.floor(t * BLOCK_SIZES.length));
      paintCanvasFrame(canvas, img, container, objectFit, objectPosition, trimRight, BLOCK_SIZES[idx] ?? 1, 0, off);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setIsAnimating(false);
      }
    };
    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isAnimating, runId, objectFit, objectPosition, trimRight]);

  // Paint pending scroll spike immediately once the overlay canvas mounts.
  useEffect(() => {
    if (!scrollOverlayActive) return;
    const spike = pendingSpikeRef.current;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    const container = containerRef.current;
    if (!spike || !canvas || !img || !container) return;
    paintCanvasFrame(
      canvas,
      img,
      container,
      objectFit,
      objectPosition,
      trimRight,
      spike.blockSize,
      spike.jitter,
      getOffscreen(),
    );
  }, [scrollOverlayActive, objectFit, objectPosition, trimRight]);

  // Passive scroll-velocity pixelation in scroll mode.
  useEffect(() => {
    if (mode !== "scroll" || !loaded || prefersReducedMotion()) return;

    lastScrollYRef.current = window.scrollY;

    const startDecay = () => {
      const spike = pendingSpikeRef.current;
      const canvas = canvasRef.current;
      const img = imgRef.current;
      const container = containerRef.current;
      if (!spike || !canvas || !img || !container) {
        pendingSpikeRef.current = null;
        setScrollOverlayActive(false);
        return;
      }

      const startIdx = DECAY_STEPS.findIndex((s) => s <= spike.blockSize);
      const steps: readonly number[] =
        startIdx >= 0 ? DECAY_STEPS.slice(startIdx) : DECAY_STEPS;
      const startJitter = spike.jitter;
      const start = performance.now();
      const off = getOffscreen();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / DECAY_MS);
        const idx = Math.min(steps.length - 1, Math.floor(t * steps.length));
        const block = steps[idx] ?? 1;
        const jitter = Math.round(startJitter * (1 - t));
        paintCanvasFrame(canvas, img, container, objectFit, objectPosition, trimRight, block, jitter, off);
        if (t < 1) {
          decayRafRef.current = requestAnimationFrame(tick);
        } else {
          decayRafRef.current = null;
          pendingSpikeRef.current = null;
          setScrollOverlayActive(false);
        }
      };
      decayRafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaY = Math.abs(currentY - lastScrollYRef.current);
      lastScrollYRef.current = currentY;
      if (deltaY < 2) return;

      const container = containerRef.current;
      const img = imgRef.current;
      if (!container || !img || !img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      const nearViewport = rect.bottom > -160 && rect.top < window.innerHeight + 160;
      if (!nearViewport) return;

      const spikeBlock = Math.min(36, Math.max(8, Math.round(8 + deltaY * 0.45)));
      const jitter = Math.min(6, Math.round(spikeBlock * 0.18));

      if (decayRafRef.current !== null) {
        cancelAnimationFrame(decayRafRef.current);
        decayRafRef.current = null;
      }
      if (scrollStopTimerRef.current !== null) {
        window.clearTimeout(scrollStopTimerRef.current);
      }

      pendingSpikeRef.current = { blockSize: spikeBlock, jitter };

      const canvas = canvasRef.current;
      if (canvas) {
        paintCanvasFrame(
          canvas,
          img,
          container,
          objectFit,
          objectPosition,
          trimRight,
          spikeBlock,
          jitter,
          getOffscreen(),
        );
      } else {
        setScrollOverlayActive(true);
      }

      scrollStopTimerRef.current = window.setTimeout(() => {
        scrollStopTimerRef.current = null;
        startDecay();
      }, SCROLL_STOP_DEBOUNCE_MS);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (scrollStopTimerRef.current !== null) {
        window.clearTimeout(scrollStopTimerRef.current);
        scrollStopTimerRef.current = null;
      }
      if (decayRafRef.current !== null) {
        cancelAnimationFrame(decayRafRef.current);
        decayRafRef.current = null;
      }
      pendingSpikeRef.current = null;
    };
  }, [mode, loaded, objectFit, objectPosition, trimRight]);

  const showCanvas = isAnimating || scrollOverlayActive;

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-transparent ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        onLoad={() => setLoaded(true)}
        decoding="async"
        className={[
          "block h-full w-full opacity-100",
          trimRight ? "origin-left scale-x-[1.01]" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{
          objectFit,
          objectPosition: objectPosition === "left" ? "left center" : "center",
        }}
      />
      {showCanvas && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />
      )}
    </div>
  );
}
