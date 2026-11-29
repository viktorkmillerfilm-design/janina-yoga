"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { setLang, useI18n, useLang } from "@/components/language";
import { NAME } from "@/lib/content";

const NAV = [
  { href: "/#yoga", key: "yoga" },
  { href: "/#schulung", key: "training" },
  { href: "/#shake", key: "shake" },
  { href: "/#ueber-mich", key: "about" },
  { href: "/#termine", key: "dates" },
  { href: "/#kontakt", key: "contact" },
] as const;

const sectionIds = NAV.map((item) => item.href.split("#")[1]);

type ThemeName = "day" | "evening";

function readTheme(): ThemeName {
  if (typeof document === "undefined") return "day";
  return document.documentElement.dataset.theme === "evening" ? "evening" : "day";
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener("janina-theme", onChange);
  return () => window.removeEventListener("janina-theme", onChange);
}

export function SiteHeader({ serifClass }: { serifClass: string }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "day" as ThemeName);
  const t = useI18n();

  useEffect(() => {
    const mark = () => {
      const line = 150;
      let current = "";
      for (const id of sectionIds) {
        const node = document.getElementById(id);
        if (!node) continue;
        if (node.getBoundingClientRect().top - line <= 0) current = id;
      }
      setActive(current);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 640);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function linkClass(id: string, mobile = false) {
    const current = active === id;
    return [
      "gentle rounded-full text-sm",
      mobile ? "px-4 py-3" : "px-3 py-2",
      current ? "bg-[var(--blush)] text-[var(--clay-deep)]" : "text-[var(--ink)] hover:text-[var(--clay-deep)]",
    ].join(" ");
  }

  function chooseTheme(next: ThemeName) {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("janina-theme", next);
    window.dispatchEvent(new Event("janina-theme"));
  }

  return (
    <>
      <header className="relative sticky top-3 z-30 mx-auto flex w-[min(100%-1.5rem,78rem)] items-center justify-between rounded-full bg-[var(--nav)] px-4 py-2.5 shadow-[0_10px_40px_rgba(90,70,60,0.08)] backdrop-blur-md md:px-5">
        <Link href="/#top" className={`${serifClass} px-2 text-lg text-[var(--ink)]`}>
          {NAME}
        </Link>
        <nav aria-label={t.nav.page} className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const id = item.href.split("#")[1];
            return (
              <Link key={item.href} href={item.href} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
                {t.nav[item.key]}
              </Link>
            );
          })}
          <LangSwitch className="ml-1" />
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="gentle inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--blush)] text-base text-[var(--clay-deep)]"
            aria-label={theme === "evening" ? t.nav.dayMode : t.nav.eveningMode}
            onClick={() => chooseTheme(theme === "evening" ? "day" : "evening")}
          >
            <span aria-hidden="true">{theme === "evening" ? "☀" : "☾"}</span>
          </button>
          <button
            type="button"
            className="gentle inline-flex items-center gap-2 rounded-full bg-[var(--blush)] px-4 py-2 text-sm text-[var(--clay-deep)] lg:hidden"
            aria-expanded={open}
            aria-controls="seitenmenue"
            onClick={() => setOpen((value) => !value)}
          >
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>
        {open ? (
          <nav
            id="seitenmenue"
            aria-label={t.nav.page}
            className="absolute top-[calc(100%+0.6rem)] right-0 flex w-64 flex-col rounded-3xl bg-[var(--surface)] p-3 shadow-[0_16px_40px_rgba(90,70,60,0.12)] lg:hidden"
          >
            <LangSwitch className="px-4 py-2" />
            {NAV.map((item) => {
              const id = item.href.split("#")[1];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={linkClass(id, true)}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t.nav[item.key]}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </header>
      <nav aria-label={t.nav.sections} className="fixed top-1/2 left-1.5 z-30 flex -translate-y-1/2 flex-col gap-2.5 md:left-3">
          {NAV.map((item) => {
            const id = item.href.split("#")[1];
            const current = active === id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={t.nav[item.key]}
                aria-current={current ? "true" : undefined}
                className="group flex items-center gap-2"
              >
                <span
                  className={`block rounded-full transition-all duration-500 ease-out ${
                    current ? "h-3 w-3 bg-[var(--clay-deep)]" : "h-2 w-2 bg-[var(--clay)]/45"
                  }`}
                />
                <span className="hidden text-xs text-[var(--muted)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 xl:block">
                  {t.nav[item.key]}
                </span>
              </Link>
            );
          })}
        </nav>
      {showTop ? (
        <a
          href="#top"
          className="gentle fixed right-4 bottom-4 z-40 rounded-full bg-[var(--button)] px-4 py-3 text-sm text-[var(--button-text)] shadow-[0_10px_30px_rgba(143,79,70,0.28)]"
        >
          {t.nav.backToTop}
        </a>
      ) : null}
    </>
  );
}

function LangSwitch({ className = "" }: { className?: string }) {
  const t = useI18n();
  const lang = useLang();
  return (
    <div className={`flex items-center gap-1 text-sm ${className}`} role="group" aria-label={t.nav.language}>
      <button
        type="button"
        className={`gentle rounded-full px-2 py-1 ${lang === "de" ? "bg-[var(--blush)] text-[var(--clay-deep)]" : "text-[var(--ink)]"}`}
        aria-pressed={lang === "de"}
        onClick={() => setLang("de")}
      >
        DE
      </button>
      <span aria-hidden="true" className="text-[var(--clay)]">
        |
      </span>
      <button
        type="button"
        className={`gentle rounded-full px-2 py-1 ${lang === "en" ? "bg-[var(--blush)] text-[var(--clay-deep)]" : "text-[var(--ink)]"}`}
        aria-pressed={lang === "en"}
        onClick={() => setLang("en")}
      >
        EN
      </button>
    </div>
  );
}
