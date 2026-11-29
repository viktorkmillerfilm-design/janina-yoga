"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { NAME, SITE_NAV } from "@/lib/content";

const sectionIds = SITE_NAV.map((item) => item.href.split("#")[1]);

export function SiteHeader({ serifClass }: { serifClass: string }) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const nodes = sectionIds
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => node !== null);
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id;
        if (id) setActive(id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0.15, 0.35, 0.6] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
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
      "rounded-full text-sm",
      mobile ? "px-4 py-3" : "px-3 py-2",
      current ? "bg-[#f6ddd6] text-[#8f4f46]" : "text-[#3a4150] hover:text-[#8f4f46]",
    ].join(" ");
  }

  return (
    <>
      <header className="relative sticky top-3 z-30 mx-auto flex w-[min(100%-1.5rem,76rem)] items-center justify-between rounded-full bg-white/90 px-4 py-2.5 shadow-[0_10px_40px_rgba(90,70,60,0.08)] backdrop-blur-md md:px-6">
        <Link href="/#top" className={`${serifClass} px-2 text-lg text-[#3a4150]`}>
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
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-[#f6ddd6] px-4 py-2 text-sm text-[#8f4f46] lg:hidden"
          aria-expanded={open}
          aria-controls="seitenmenue"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? "×" : "☰"}</span>
          {open ? "Schließen" : "Menü"}
        </button>
        {open ? (
          <nav
            id="seitenmenue"
            aria-label="Seite"
            className="absolute top-[calc(100%+0.6rem)] right-0 flex w-64 flex-col rounded-3xl bg-white p-3 shadow-[0_16px_40px_rgba(90,70,60,0.12)] lg:hidden"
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
      {showTop ? (
        <a
          href="#top"
          className="fixed right-4 bottom-4 z-40 rounded-full bg-[#8f4f46] px-4 py-3 text-sm text-white shadow-[0_10px_30px_rgba(143,79,70,0.28)]"
        >
          Nach oben
        </a>
      ) : null}
    </>
  );
}
