import { useEffect, useRef } from "react";
import { useTheme } from "../../lib/theme";

/**
 * Full-viewport ambient mosaic of large (56px) low-contrast tiles that
 * gently shimmer on project detail pages.
 *
 * - Reads `--vibe-accent` from `<html>` so it automatically matches the
 *   locked project palette in BOTH Light and Dark modes (re-syncs live
 *   when toggling Light ↔ Dark).
 * - Uses crisp, airy low-alpha tiles in Light Mode so backdrops never
 *   look muddy on soft pastel tints.
 * - Throttled to ~13fps (`75ms` interval) for minimal CPU usage.
 * - Renders a single static frame under `prefers-reduced-motion`.
 */

export interface PixelMosaicCanvasProps {
  /** Changes whenever the locked project changes so accent is re-sampled. */
  readonly accentKey?: string;
}

interface MosaicTile {
  readonly col: number;
  readonly row: number;
  readonly phase: number;
  readonly speed: number;
  readonly tinted: boolean;
  readonly baseAlpha: number;
}

const TILE_SIZE = 56;
const FRAME_INTERVAL_MS = 75;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

function hexToRgb(hex: string): string | null {
  const clean = hex.trim().replace(/^#/, "");
  if (clean.length === 3) {
    const r = Number.parseInt((clean[0] ?? "f") + (clean[0] ?? "f"), 16);
    const g = Number.parseInt((clean[1] ?? "f") + (clean[1] ?? "f"), 16);
    const b = Number.parseInt((clean[2] ?? "f") + (clean[2] ?? "f"), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return `${r}, ${g}, ${b}`;
  }
  if (clean.length === 6) {
    const r = Number.parseInt(clean.slice(0, 2), 16);
    const g = Number.parseInt(clean.slice(2, 4), 16);
    const b = Number.parseInt(clean.slice(4, 6), 16);
    if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return null;
    return `${r}, ${g}, ${b}`;
  }
  return null;
}

function buildTiles(width: number, height: number): MosaicTile[] {
  const cols = Math.ceil(width / TILE_SIZE);
  const rows = Math.ceil(height / TILE_SIZE);
  const tiles: MosaicTile[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const seed = Math.sin(col * 12.9898 + row * 78.233) * 43758.5453;
      const frac = seed - Math.floor(seed);
      if (frac > 0.38) continue;
      tiles.push({
        col,
        row,
        phase: frac * Math.PI * 2 * 3,
        speed: 0.4 + (frac / 0.38) * 0.9,
        tinted: frac < 0.14,
        baseAlpha: 0.02 + (frac / 0.38) * 0.035,
      });
    }
  }
  return tiles;
}

export function PixelMosaicCanvas({ accentKey }: PixelMosaicCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const readAccentRgb = (): string => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--vibe-accent")
        .trim();
      return hexToRgb(raw) ?? (isDark ? "255, 255, 255" : "17, 17, 17");
    };

    let accentRgb = readAccentRgb();
    let tiles: MosaicTile[] = [];
    let viewW = window.innerWidth;
    let viewH = window.innerHeight;

    const draw = (timeSec: number) => {
      ctx.clearRect(0, 0, viewW, viewH);
      for (const tile of tiles) {
        const wave = 0.5 + 0.5 * Math.sin(timeSec * tile.speed + tile.phase);
        if (isDark) {
          const alpha = Math.min(0.07, tile.baseAlpha + wave * 0.025);
          ctx.fillStyle = tile.tinted
            ? `rgba(${accentRgb}, ${alpha.toFixed(4)})`
            : `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(4)})`;
        } else {
          // Subtle, airy low-contrast tiles on light pastel vibe surfaces
          const tintedAlpha = Math.min(0.055, tile.baseAlpha * 0.85 + wave * 0.018);
          const neutralAlpha = Math.min(0.025, tile.baseAlpha * 0.45 + wave * 0.008);
          ctx.fillStyle = tile.tinted
            ? `rgba(${accentRgb}, ${tintedAlpha.toFixed(4)})`
            : `rgba(17, 17, 17, ${neutralAlpha.toFixed(4)})`;
        }
        ctx.fillRect(
          tile.col * TILE_SIZE,
          tile.row * TILE_SIZE,
          TILE_SIZE - 2,
          TILE_SIZE - 2,
        );
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      viewW = window.innerWidth;
      viewH = window.innerHeight;
      canvas.width = Math.floor(viewW * dpr);
      canvas.height = Math.floor(viewH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tiles = buildTiles(viewW, viewH);
      accentRgb = readAccentRgb();
      draw(0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Re-read accent on next tick in case VibeContext updates data-vibe in a sibling effect.
    const accentSyncId = window.setTimeout(() => {
      accentRgb = readAccentRgb();
      draw(performance.now() / 1000);
    }, 30);

    if (prefersReducedMotion()) {
      return () => {
        window.clearTimeout(accentSyncId);
        window.removeEventListener("resize", resize);
      };
    }

    let raf = 0;
    let lastDraw = 0;
    const tick = (now: number) => {
      if (now - lastDraw >= FRAME_INTERVAL_MS) {
        lastDraw = now;
        draw(now / 1000);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(accentSyncId);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, [accentKey, isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
