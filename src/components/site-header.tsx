"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { NAME, SITE_NAV } from "@/lib/content";

const sectionIds = SITE_NAV.map((item) => item.href.split("#")[1]);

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
        <nav aria-label="Seite" className="hidden items-center gap-1 lg:flex">
          {SITE_NAV.map((item) => {
            const id = item.href.split("#")[1];
            return (
              <Link key={item.href} href={item.href} className={linkClass(id)} aria-current={active === id ? "true" : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="gentle inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--blush)] text-base text-[var(--clay-deep)]"
            aria-label={theme === "evening" ? "Tagmodus einschalten" : "Abendmodus einschalten"}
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
            {open ? "Schließen" : "Menü"}
          </button>
        </div>
        {open ? (
          <nav
            id="seitenmenue"
            aria-label="Seite"
            className="absolute top-[calc(100%+0.6rem)] right-0 flex w-64 flex-col rounded-3xl bg-[var(--surface)] p-3 shadow-[0_16px_40px_rgba(90,70,60,0.12)] lg:hidden"
          >
            {SITE_NAV.map((item) => {
              const id = item.href.split("#")[1];
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={linkClass(id, true)}
                  aria-current={active === id ? "true" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : null}
      </header>
      <nav aria-label="Abschnitte" className="fixed top-1/2 left-1.5 z-30 flex -translate-y-1/2 flex-col gap-2.5 md:left-3">
          {SITE_NAV.map((item) => {
            const id = item.href.split("#")[1];
            const current = active === id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-label={item.label}
                aria-current={current ? "true" : undefined}
                className="group flex items-center gap-2"
              >
                <span
                  className={`block rounded-full transition-all duration-500 ease-out ${
                    current ? "h-3 w-3 bg-[var(--clay-deep)]" : "h-2 w-2 bg-[var(--clay)]/45"
                  }`}
                />
                <span className="hidden text-xs text-[var(--muted)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 xl:block">
                  {item.label}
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
          Nach oben
        </a>
      ) : null}
    </>
  );
}
