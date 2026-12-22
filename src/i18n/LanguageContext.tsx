import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SITE_CONFIG, SITE_META, type Language, type LocalizedText } from "../data/site";
import { EN, type UiDictionary } from "./en";
import { FA } from "./fa";

export type Direction = "ltr" | "rtl";

const DICTIONARIES: Readonly<Record<Language, UiDictionary>> = { en: EN, fa: FA };

const DIRECTIONS: Readonly<Record<Language, Direction>> = { en: "ltr", fa: "rtl" };

const NUMBER_FORMATTERS: Readonly<Record<Language, Intl.NumberFormat>> = {
  en: new Intl.NumberFormat("en-US"),
  fa: new Intl.NumberFormat("fa-IR"),
};

/**
 * Spread onto any element rendering Latin/numeric pixel text so it always
 * uses Press Start 2P and LTR order — even inside Persian pages.
 *   <span className="pixel-label" {...LATIN_PIXEL_PROPS}>01</span>
 */
export const LATIN_PIXEL_PROPS = { lang: "en", dir: "ltr" } as const;

export interface LanguageContextValue {
  readonly language: Language;
  readonly dir: Direction;
  readonly isRtl: boolean;
  readonly t: UiDictionary;
  readonly setLanguage: (language: Language) => void;
  readonly toggleLanguage: () => void;
  readonly localize: (text: LocalizedText) => string;
  readonly formatNumber: (value: number) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLanguage(value: unknown): value is Language {
  return value === "en" || value === "fa";
}

function readInitialLanguage(): Language {
  if (typeof window === "undefined") return SITE_CONFIG.defaultLanguage;

  try {
    const stored = window.localStorage.getItem(SITE_CONFIG.storageKey);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage unavailable — fall through.
  }

  const fromAttribute = document.documentElement.getAttribute("lang");
  return isLanguage(fromAttribute) ? fromAttribute : SITE_CONFIG.defaultLanguage;
}

export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);
  const dir = DIRECTIONS[language];

  // Sync <html lang dir>, document title, meta description, persistence.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("lang", language);
    root.setAttribute("dir", dir);

    const meta = SITE_META[language];
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);

    try {
      window.localStorage.setItem(SITE_CONFIG.storageKey, language);
    } catch {
      // Ignore restricted storage.
    }
  }, [language, dir]);

  // Cross-tab sync
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === SITE_CONFIG.storageKey && isLanguage(event.newValue)) {
        setLanguageState(event.newValue);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setLanguage = useCallback((next: Language) => setLanguageState(next), []);

  const toggleLanguage = useCallback(
    () => setLanguageState((current) => (current === "en" ? "fa" : "en")),
    [],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRtl: dir === "rtl",
      t: DICTIONARIES[language],
      setLanguage,
      toggleLanguage,
      localize: (text) => text[language],
      formatNumber: (n) => NUMBER_FORMATTERS[language].format(n),
    }),
    [language, dir, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage() must be used inside <LanguageProvider>");
  }
  return context;
}
