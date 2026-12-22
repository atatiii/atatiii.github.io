import { useEffect, useRef } from "react";

/**
 * Full-viewport pixel click burst.
 *
 * - Listens to window `pointerdown` (not mousemove) so every click/tap
 *   anywhere spawns a localized scatter of grid-snapped squares.
 * - Each particle flickers and fades over ~550ms; the rAF loop idles
 *   completely when no particles are alive.
 * - Disabled under `prefers-reduced-motion`.
 * - Color locks to `--vibe-accent` when a project vibe is active,
 *   else spawns crisp monochrome ink squares (`#111111` light / `#ffffff` dark).
 */

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  bornAt: number;
  ttl: number;
  color: string;
}

const GRID = 8;
const MIN_SIZE = 4;
const MAX_SIZE = 8;
const MIN_RADIUS = 48;
const MAX_RADIUS = 80;
const MIN_PARTICLES = 18;
const MAX_PARTICLES = 28;
const TTL_MS = 550;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true
  );
}

function snapToGrid(value: number): number {
  return Math.round(value / GRID) * GRID;
}

function readBurstColor(): string {
  if (typeof window === "undefined") return "#111111";
  const root = document.documentElement;
  const styles = getComputedStyle(root);
  const vibeActive = styles.getPropertyValue("--vibe-active").trim() === "1";
  if (vibeActive) {
    const accent = styles.getPropertyValue("--vibe-accent").trim();
    if (accent) return accent;
  }
  return root.getAttribute("data-theme") === "dark" ? "#ffffff" : "#111111";
}

export function PixelClickBurst() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const reducedRef = useRef<boolean>(prefersReducedMotion());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const motionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const onMotionChange = (event: MediaQueryListEvent) => {
      reducedRef.current = event.matches;
      if (event.matches) {
        particlesRef.current = [];
        if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    motionQuery?.addEventListener?.("change", onMotionChange);

    const spawn = (clientX: number, clientY: number) => {
      if (reducedRef.current) return;
      const count =
        MIN_PARTICLES + Math.floor(Math.random() * (MAX_PARTICLES - MIN_PARTICLES + 1));
      const radius = MIN_RADIUS + Math.random() * (MAX_RADIUS - MIN_RADIUS);
      const burstColor = readBurstColor();
      const originX = snapToGrid(clientX);
      const originY = snapToGrid(clientY);

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * radius;
        const px = snapToGrid(originX + Math.cos(angle) * dist);
        const py = snapToGrid(originY + Math.sin(angle) * dist);
        // Mostly outward, slight upward bias for a "burst" feel.
        const speed = 0.6 + Math.random() * 1.6;
        particlesRef.current.push({
          x: px,
          y: py,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.6,
          size: MIN_SIZE + Math.floor(Math.random() * ((MAX_SIZE - MIN_SIZE) / GRID + 1)) * GRID,
          bornAt: performance.now(),
          ttl: TTL_MS * (0.7 + Math.random() * 0.6),
          color: burstColor,
        });
      }

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const tick = (now: number) => {
      const particles = particlesRef.current;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      let alive = 0;
      for (const p of particles) {
        const age = now - p.bornAt;
        if (age >= p.ttl) continue;
        alive += 1;

        // Flicker: opacity oscillates on a fast square wave; overall fade on ttl.
        const lifeT = age / p.ttl;
        const fade = 1 - lifeT;
        const flicker = Math.floor(age / 60) % 2 === 0 ? 1 : 0.55;
        const alpha = Math.max(0, Math.min(1, fade * flicker));

        // Drift slightly outward, slow gravity.
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        const s = snapToGrid(p.size);
        ctx.fillRect(Math.round(p.x / GRID) * GRID, Math.round(p.y / GRID) * GRID, s, s);
      }
      ctx.globalAlpha = 1;

      if (alive === 0) {
        particlesRef.current = [];
        rafRef.current = null;
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onPointerDown = (event: PointerEvent) => {
      spawn(event.clientX, event.clientY);
    };
    window.addEventListener("pointerdown", onPointerDown, { capture: true, passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointerdown", onPointerDown, true);
      motionQuery?.removeEventListener?.("change", onMotionChange);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      particlesRef.current = [];
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full"
    />
  );
}
