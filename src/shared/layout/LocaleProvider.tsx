"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  getSiteContent,
  normalizeLocale,
  type Locale,
  type SiteContent,
} from "@/features/landing/content";

const STORAGE_KEY = "looma-locale";
const COOKIE_NAME = "looma-locale";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  content: SiteContent;
  isSpanish: boolean;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readPersistedLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return normalizeLocale(stored);
  } catch {
    // Ignore storage access errors in restricted environments.
  }

  const cookieMatch = document.cookie.split("; ").find((row) => row.startsWith(`${COOKIE_NAME}=`));
  if (cookieMatch) {
    return normalizeLocale(decodeURIComponent(cookieMatch.split("=")[1] ?? ""));
  }
  return null;
}

function persistLocale(locale: Locale) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota / private mode errors.
  }
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(locale)}; path=/; max-age=31536000; SameSite=Lax${window.location.protocol === "https:" ? "; Secure" : ""}`;
  document.documentElement.lang = locale;
}

const emptySubscribe = () => () => {};

export function LocaleProvider({
  initialLocale = DEFAULT_LOCALE,
  children,
}: {
  initialLocale?: Locale;
  children: ReactNode;
}) {
  const persistedLocale = useSyncExternalStore<Locale | null>(
    emptySubscribe,
    readPersistedLocale,
    () => null
  );
  const [selectedLocale, setSelectedLocale] = useState<Locale | null>(null);
  const locale = selectedLocale ?? persistedLocale ?? initialLocale;

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    const normalized = normalizeLocale(next);
    setSelectedLocale(normalized);
    persistLocale(normalized);
  }, []);

  const toggleLocale = useCallback(() => {
    const next: Locale = locale === "en" ? "es-MX" : "en";
    setSelectedLocale(next);
    persistLocale(next);
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      content: getSiteContent(locale),
      isSpanish: locale === "es-MX",
    }),
    [locale, setLocale, toggleLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

/**
 * Returns the active locale, setter, toggle, and localized SiteContent.
 * Falls back safely to English if rendered outside LocaleProvider (e.g. isolated unit tests).
 */
export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (ctx) return ctx;
  return {
    locale: DEFAULT_LOCALE,
    setLocale: () => {},
    toggleLocale: () => {},
    content: getSiteContent(DEFAULT_LOCALE),
    isSpanish: false,
  };
}
