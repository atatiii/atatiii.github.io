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
}

export interface VibeDefinition extends VibePalette {
  readonly slug: string;
}

/** Four signature project vibes keyed by project slug. */
export const VIBES: Readonly<Record<string, VibeDefinition>> = {
  "property-manager": { slug: "property-manager", bg: "#053B46", accent: "#F5B700" },
  wooforge: { slug: "wooforge", bg: "#17162E", accent: "#FF8A00" },
  "freelance-sniper": { slug: "freelance-sniper", bg: "#0A1410", accent: "#00E676" },
  "bloodborne-showcase": { slug: "bloodborne-showcase", bg: "#190A10", accent: "#FF1E4F" },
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

const VIBE_BG_VAR = "--vibe-bg";
const VIBE_ACCENT_VAR = "--vibe-accent";
const VIBE_ACTIVE_VAR = "--vibe-active";

function applyVibeVars(vibe: VibeDefinition | null): void {
  const root = document.documentElement;
  if (vibe) {
    root.style.setProperty(VIBE_BG_VAR, vibe.bg);
    root.style.setProperty(VIBE_ACCENT_VAR, vibe.accent);
    root.style.setProperty(VIBE_ACTIVE_VAR, "1");
    root.setAttribute("data-vibe", vibe.slug);
  } else {
    root.style.setProperty(VIBE_BG_VAR, "");
    root.style.setProperty(VIBE_ACCENT_VAR, "");
    root.style.setProperty(VIBE_ACTIVE_VAR, "0");
    root.removeAttribute("data-vibe");
  }
}

export function VibeProvider({ children }: { readonly children: ReactNode }) {
  const [hoverVibe, setHoverVibeState] = useState<VibeDefinition | null>(null);
  const [lockedVibe, setLockedVibeState] = useState<VibeDefinition | null>(null);
  const activeVibe = lockedVibe ?? hoverVibe;

  // Keep latest vibe in a ref so the cleanup effect doesn't re-run on every change.
  const activeVibeRef = useRef<VibeDefinition | null>(activeVibe);
  activeVibeRef.current = activeVibe;

  // Push vibe vars to <html> whenever the resolved vibe changes.
  useEffect(() => {
    applyVibeVars(activeVibe);
  }, [activeVibe]);

  // On unmount, reset vibe vars so we don't leak colors into a subsequent mount.
  useEffect(() => {
    return () => applyVibeVars(activeVibeRef.current);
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
