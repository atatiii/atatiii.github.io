import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export interface VibePalette {
  readonly bg: string;
  readonly accent: string;
  readonly lightBg: string;
  readonly lightSurface: string;
  readonly lightAccent: string;
}

export interface VibeDefinition extends VibePalette {
  readonly slug: string;
}

/**
 * Four signature project vibes keyed by project slug.
 * Actual CSS custom properties (`--vibe-bg`, `--vibe-surface`, `--vibe-accent`)
 * are resolved in `src/styles/tokens.css` via `html[data-theme="dark"][data-vibe="..."]`
 * and `html:not([data-theme="dark"])[data-vibe="..."]` so live Light ↔ Dark
 * toggling switches palettes immediately with zero inline-style conflicts.
 */
export const VIBES: Readonly<Record<string, VibeDefinition>> = {
  "property-manager": {
    slug: "property-manager",
    bg: "#053B46",
    accent: "#F5B700",
    lightBg: "#E5F3F5",
    lightSurface: "#F2FAFB",
    lightAccent: "#0B6E7C",
  },
  wooforge: {
    slug: "wooforge",
    bg: "#17162E",
    accent: "#FF8A00",
    lightBg: "#EEEAFF",
    lightSurface: "#F7F5FF",
    lightAccent: "#5B21B6",
  },
  "freelance-sniper": {
    slug: "freelance-sniper",
    bg: "#0A1410",
    accent: "#00E676",
    lightBg: "#E6F6EE",
    lightSurface: "#F2FBF6",
    lightAccent: "#047857",
  },
  "bloodborne-showcase": {
    slug: "bloodborne-showcase",
    bg: "#190A10",
    accent: "#FF1E4F",
    lightBg: "#F9ECEF",
    lightSurface: "#FDF6F7",
    lightAccent: "#BE123C",
  },
} as const;

export interface VibeContextValue {
  /** Currently rendered vibe — locked wins over hover, falls back to null (monochrome). */
  readonly activeVibe: VibeDefinition | null;
  /** Hover-driven vibe; cleared on mouse leave unless a lock is held. */
  readonly hoverVibe: VibeDefinition | null;
  /** Route-pinned vibe for `/projects/:slug`. */
  readonly lockedVibe: VibeDefinition | null;
  readonly setHoverVibe: (slug: string | null) => void;
  readonly setLockedVibe: (slug: string | null) => void;
}

const VibeContext = createContext<VibeContextValue | null>(null);

function resolveVibe(slug: string | null | undefined): VibeDefinition | null {
  if (!slug) return null;
  return VIBES[slug] ?? null;
}

const VIBE_ACTIVE_VAR = "--vibe-active";

function applyVibeAttribute(vibe: VibeDefinition | null): void {
  const root = document.documentElement;
  if (vibe) {
    root.style.setProperty(VIBE_ACTIVE_VAR, "1");
    root.setAttribute("data-vibe", vibe.slug);
  } else {
    root.style.setProperty(VIBE_ACTIVE_VAR, "0");
    root.removeAttribute("data-vibe");
  }
}

export function VibeProvider({ children }: { readonly children: ReactNode }) {
  const [hoverVibe, setHoverVibeState] = useState<VibeDefinition | null>(null);
  const [lockedVibe, setLockedVibeState] = useState<VibeDefinition | null>(null);
  const activeVibe = lockedVibe ?? hoverVibe;

  const activeVibeRef = useRef<VibeDefinition | null>(activeVibe);
  activeVibeRef.current = activeVibe;

  useEffect(() => {
    applyVibeAttribute(activeVibe);
  }, [activeVibe]);

  useEffect(() => {
    return () => applyVibeAttribute(activeVibeRef.current);
  }, []);

  const setHoverVibe = useCallback((slug: string | null) => {
    setHoverVibeState(resolveVibe(slug));
  }, []);

  const setLockedVibe = useCallback((slug: string | null) => {
    setLockedVibeState(resolveVibe(slug));
  }, []);

  const value = useMemo<VibeContextValue>(
    () => ({
      activeVibe,
      hoverVibe,
      lockedVibe,
      setHoverVibe,
      setLockedVibe,
    }),
    [activeVibe, hoverVibe, lockedVibe, setHoverVibe, setLockedVibe],
  );

  return <VibeContext.Provider value={value}>{children}</VibeContext.Provider>;
}

export function useVibe(): VibeContextValue {
  const ctx = useContext(VibeContext);
  if (!ctx) {
    throw new Error("useVibe() must be used inside <VibeProvider>");
  }
  return ctx;
}
