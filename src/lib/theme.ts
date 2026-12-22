import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

/** Must match the pre-paint bootstrap script in index.html */
export const THEME_STORAGE_KEY = "atatiii-theme";

const THEME_COLORS: Readonly<Record<Theme, string>> = {
  light: "#ffffff",
  dark: "#111111",
};

const listeners = new Set<() => void>();
const isBrowser = typeof window !== "undefined" && typeof document !== "undefined";

function isTheme(value: unknown): value is Theme {
  return value === "light" || value === "dark";
}

function readStoredTheme(): Theme | null {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : null;
  } catch {
    return null;
  }
}

function getSystemTheme(): Theme {
  return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function resolveInitialTheme(): Theme {
  if (!isBrowser) return "light";
  const fromAttribute = document.documentElement.getAttribute("data-theme");
  if (isTheme(fromAttribute)) return fromAttribute;
  return readStoredTheme() ?? getSystemTheme();
}

function applyTheme(theme: Theme): void {
  if (!isBrowser) return;
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

let currentTheme: Theme = resolveInitialTheme();
applyTheme(currentTheme);

function emit(): void {
  listeners.forEach((listener) => listener());
}

const systemQuery: MediaQueryList | null =
  isBrowser && typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

export function getTheme(): Theme {
  return currentTheme;
}

export function setTheme(theme: Theme, persist = true): void {
  if (theme === currentTheme) return;
  currentTheme = theme;
  applyTheme(theme);
  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Storage unavailable (private mode) — theme still applies for this session.
    }
  }
  emit();
}

export function toggleTheme(): void {
  setTheme(currentTheme === "dark" ? "light" : "dark");
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (listeners.size === 1 && isBrowser) {
    window.addEventListener("storage", handleStorage);
    systemQuery?.addEventListener("change", handleSystemChange);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && isBrowser) {
      window.removeEventListener("storage", handleStorage);
      systemQuery?.removeEventListener("change", handleSystemChange);
    }
  };
}

/** Cross-tab sync */
function handleStorage(event: StorageEvent): void {
  if (event.key !== THEME_STORAGE_KEY) return;
  if (isTheme(event.newValue)) setTheme(event.newValue, false);
}

/** Follow OS changes only while the user has no explicit preference */
function handleSystemChange(event: MediaQueryListEvent): void {
  if (readStoredTheme() !== null) return;
  setTheme(event.matches ? "dark" : "light", false);
}

export interface UseThemeResult {
  readonly theme: Theme;
  readonly isDark: boolean;
  readonly setTheme: (theme: Theme) => void;
  readonly toggleTheme: () => void;
}

export function useTheme(): UseThemeResult {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);
  const set = useCallback((next: Theme) => setTheme(next), []);
  const toggle = useCallback(() => toggleTheme(), []);

  return { theme, isDark: theme === "dark", setTheme: set, toggleTheme: toggle };
}
