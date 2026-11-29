"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { dictionary, type Lang } from "@/lib/i18n";

const eventName = "janina-lang";
const storageKey = "janina-lang";

const LangContext = createContext<Lang>("de");

function readLang(): Lang {
  if (typeof window === "undefined") return "de";
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "de" || stored === "en") return stored;
    return navigator.language.toLowerCase().startsWith("en") ? "en" : "de";
  } catch {
    return "de";
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(eventName, onChange);
  return () => window.removeEventListener(eventName, onChange);
}

export function setLang(next: Lang) {
  localStorage.setItem(storageKey, next);
  document.documentElement.lang = next;
  window.dispatchEvent(new Event(eventName));
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => "de" as Lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

export function useI18n() {
  return dictionary[useLang()];
}
