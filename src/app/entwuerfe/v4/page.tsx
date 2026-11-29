import type { Metadata } from "next";
import { Instrument_Serif, Outfit } from "next/font/google";
import { Mandala } from "@/components/mandala";
import { SiteNav } from "@/components/site-nav";
import { SpotifyEmbed } from "@/components/spotify-embed";
import { StudyFooter } from "@/components/study-footer";
import { aboutLine, NAME, shake } from "@/lib/content";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Outfit({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Richtung 4 · Nacht" },
};

const linkClass =
  "block py-2 text-sm text-[#f4ecdf] underline-offset-8 hover:text-[#d2b07a] md:inline md:py-0";

export default function DirectionFour() {
  return (
    <div id="top" className={`${sans.className} scheme-dark min-h-screen bg-[#101412] text-[#f4ecdf]`}>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-12">
        <a href="#top" className="text-sm tracking-[0.18em] uppercase">
          {NAME}
        </a>
        <SiteNav
          linkClassName={linkClass}
          navClassName="gap-8"
          summaryClassName="text-sm tracking-[0.14em] uppercase"
          panelClassName="bg-[#1a221e] text-[#f4ecdf] ring-1 ring-[#d2b07a]/30"
        />
      </header>

      <main>
        <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 md:px-12">
          <div className="pointer-events-none absolute top-24 right-8 hidden text-[#d2b07a] lg:block">
            <div className="drift">
              <Mandala className="h-60 w-60" />
            </div>
          </div>
          <div className="relative max-w-3xl border-l border-[#d2b07a] pl-6 md:pl-10">
            <p className={`${serif.className} text-3xl italic text-[#d2b07a]`}>{aboutLine}</p>
            <p className="mt-4 text-xs tracking-[0.24em] text-[#d2b07a] uppercase">Shake the Dust</p>
            <h1
              className={`${serif.className} rise mt-5 text-[clamp(3.2rem,7vw,6.4rem)] leading-[0.92]`}
            >
              <span className="block">{shake.lines[0]}</span>
              <span className="block italic text-[#d2b07a]">{shake.lines[1]}</span>
              <span className="block">{shake.lines[2]}</span>
            </h1>
            <p className="rise-2 mt-8 max-w-xl text-lg leading-8 text-[#cbbfaa]">{shake.invite}</p>
          </div>
        </section>

        <section
          id="angebot"
          className="scroll-mt-8 border-t border-[#f4ecdf]/10 bg-[#171d1a] px-5 py-20 md:px-12"
        >
          <div className="mx-auto grid max-w-6xl items-start gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <p className="max-w-xl text-lg leading-8">{shake.music}</p>
              <p className="mt-5 max-w-xl leading-7 text-[#cbbfaa]">{shake.rhythm}</p>
              <p className={`${serif.className} mt-8 max-w-xl text-3xl leading-snug`}>{shake.room}</p>
              <p className="mt-10 text-sm tracking-[0.16em] text-[#d2b07a] uppercase">{shake.forYou}</p>
              <ul className="mt-4 max-w-xl space-y-3 text-[1.02rem] leading-7 text-[#cbbfaa]">
                {shake.points.map((point) => (
                  <li key={point} className="border-l border-[#d2b07a]/50 pl-4">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
            <SpotifyEmbed className="w-full max-w-xl lg:pt-2" />
          </div>
        </section>
      </main>

      <StudyFooter
        className="flex flex-col gap-3 px-5 py-10 text-sm text-[#cbbfaa] md:flex-row md:items-center md:justify-between md:px-12"
        linkClassName="text-[#d2b07a] underline underline-offset-4"
      />
    </div>
  );
}
