"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Lora, Nunito } from "next/font/google";
import { LanguageProvider, useI18n } from "@/components/language";
import { SiteHeader } from "@/components/site-header";

const serif = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Nunito({
  subsets: ["latin"],
  display: "swap",
});

function PastelFrame({ children }: { children: ReactNode }) {
  const t = useI18n();
  return (
    <div
      className={`${sans.className} min-h-screen overflow-x-clip text-[var(--ink)]`}
      style={{
        backgroundColor: "var(--bg)",
        backgroundImage:
          "radial-gradient(ellipse at 8% 8%, color-mix(in srgb, var(--blush) 80%, transparent), transparent 34%), radial-gradient(ellipse at 96% 22%, color-mix(in srgb, var(--mist) 75%, transparent), transparent 30%), radial-gradient(ellipse at 80% 62%, color-mix(in srgb, var(--leaf) 70%, transparent), transparent 26%), radial-gradient(ellipse at 12% 84%, color-mix(in srgb, var(--butter) 75%, transparent), transparent 28%)",
      }}
    >
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        {t.nav.skip}
      </a>
      <SiteHeader serifClass={serif.className} />
      <main id="inhalt">{children}</main>
      <footer className="mx-auto flex w-[min(100%-1.5rem,76rem)] flex-col gap-4 px-2 py-12 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between">
        <p>{t.footer.line}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/impressum" className="text-[var(--clay-deep)] underline underline-offset-4">
            {t.footer.imprint}
          </Link>
          <Link href="/datenschutz" className="text-[var(--clay-deep)] underline underline-offset-4">
            {t.footer.privacy}
          </Link>
          <Link href="/entwuerfe" className="underline underline-offset-4">
            {t.footer.drafts}
          </Link>
        </p>
      </footer>
    </div>
  );
}

export function PastelPage({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <PastelFrame>{children}</PastelFrame>
    </LanguageProvider>
  );
}

export const pastelSerif = serif.className;
