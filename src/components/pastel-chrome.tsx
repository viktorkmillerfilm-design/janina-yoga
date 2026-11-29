import type { ReactNode } from "react";
import Link from "next/link";
import { Lora, Nunito } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { NAME } from "@/lib/content";

const serif = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Nunito({
  subsets: ["latin"],
  display: "swap",
});

export function PastelPage({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${sans.className} min-h-screen overflow-x-clip text-[#3a4150] [--mandala-core:#fbf8f5]`}
      style={{
        backgroundColor: "#fbf8f5",
        backgroundImage:
          "radial-gradient(ellipse at 8% 8%, rgba(246,221,214,0.9), transparent 34%), radial-gradient(ellipse at 96% 22%, rgba(215,230,238,0.85), transparent 30%), radial-gradient(ellipse at 80% 62%, rgba(227,238,228,0.7), transparent 26%), radial-gradient(ellipse at 12% 84%, rgba(246,237,217,0.85), transparent 28%)",
      }}
    >
      <a
        href="#inhalt"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Zum Inhalt
      </a>
      <SiteHeader serifClass={serif.className} />
      <main id="inhalt">{children}</main>
      <footer className="mx-auto flex w-[min(100%-1.5rem,76rem)] flex-col gap-4 px-2 py-12 text-sm text-[#5c6573] md:flex-row md:items-center md:justify-between">
        <p>{NAME} · Yoga, SesselYoga, Shake the Dust</p>
        <p className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/impressum" className="text-[#8f4f46] underline underline-offset-4">
            Impressum
          </Link>
          <Link href="/datenschutz" className="text-[#8f4f46] underline underline-offset-4">
            Datenschutz
          </Link>
          <Link href="/entwuerfe" className="underline underline-offset-4">
            Entwürfe
          </Link>
        </p>
      </footer>
    </div>
  );
}

export const pastelSerif = serif.className;
