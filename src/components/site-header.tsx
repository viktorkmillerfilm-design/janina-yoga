"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore } from "react";
import { useI18n, useLang, setLang } from "./language";
import { media, topics } from "@/lib/topics";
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
  const dialog = useRef<HTMLDialogElement>(null);
  const [photo, setPhoto] = useState(true);
  const de = useLang() === "de";
  const t = useI18n();
  const theme = useSyncExternalStore(subscribeTheme, readTheme, () => "day" as ThemeName);
  const titles = [t.yoga.title, t.schulung.title, t.shake.label, t.mandala.title];
  function chooseTheme(next: ThemeName) {
    document.documentElement.dataset.theme = next;
    localStorage.setItem("janina-theme", next);
    window.dispatchEvent(new Event("janina-theme"));
  }

  return <header className="y-header">
    <Link href="/" className={serifClass}>Mandalayoga</Link>
    <div><LangSwitch /><button aria-label={theme === "day" ? t.nav.eveningMode : t.nav.dayMode} onClick={() => chooseTheme(theme === "day" ? "evening" : "day")}>{theme === "day" ? "☾" : "☀"}</button>
    <button aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>{t.nav.menu} ☰</button></div>
    <dialog ref={dialog} className={photo ? "y-menu photo" : "y-menu full"} aria-label={t.nav.menu}>
      <div className="y-panel">{photo && <Image src={media("yoga.webp")} width={540} height={800} alt="" />}
      <div className="y-links"><button autoFocus className="y-close" onClick={() => dialog.current?.close()} aria-label={t.nav.close}>×</button>
      <nav><Link onClick={() => dialog.current?.close()} href="/">{de ? "Startseite" : "Home"}</Link>
        {topics.map((slug,i) => <Link onClick={() => dialog.current?.close()} key={slug} href={"/"+slug}>{titles[i]}</Link>)}
      <Link onClick={() => dialog.current?.close()} href="/#termine">{t.links.dates}</Link>
      </nav><div className="y-choices"><button aria-pressed={photo} onClick={() => setPhoto(true)}>{de ? "Fotoansicht" : "Photo view"}</button>
      <button aria-pressed={!photo} onClick={() => setPhoto(false)}>{de ? "Vollbild" : "Full screen"}</button></div></div></div>
    </dialog>
  </header>;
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
