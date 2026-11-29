import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { Mandala } from "@/components/mandala";
import { SiteNav } from "@/components/site-nav";
import { StudyFooter } from "@/components/study-footer";
import { aboutLine, heroLines, NAME, offerings, sinceShort, yogaInvite } from "@/lib/content";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Richtung 1 · Warm und erdig" },
};

const linkClass =
  "block py-2 text-[0.98rem] text-[#5c4b40] underline-offset-8 hover:underline md:inline md:py-0";

export default function DirectionOne() {
  return (
    <div id="top" className={`${sans.className} min-h-screen bg-[#f3ecdf] text-[#2c261f]`}>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="text-sm tracking-[0.16em] uppercase">
          {NAME}
        </a>
        <SiteNav
          linkClassName={linkClass}
          navClassName="gap-8"
          summaryClassName="text-sm tracking-[0.14em] uppercase"
          panelClassName="bg-[#f7f2ea] text-[#2c261f]"
        />
      </header>

      <main>
        <section className="flex min-h-[100svh] flex-col items-center justify-center px-6 pb-20 pt-28 text-center">
          <div className="drift text-[#8c5840]">
            <Mandala className="mx-auto h-16 w-16" />
          </div>
          <p className={`${serif.className} mt-6 text-2xl italic text-[#8c5840]`}>{aboutLine}</p>
          <h1
            className={`${serif.className} rise mt-8 text-[clamp(3rem,8vw,6.6rem)] font-normal leading-[0.92] tracking-[-0.03em]`}
          >
            {heroLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="rise-2 mx-auto mt-8 max-w-xl text-lg leading-8 text-[#5e5148]">
            {yogaInvite}
          </p>
          <p className="rise-3 mt-8 text-sm tracking-[0.04em] text-[#8c5840]">{sinceShort}</p>
        </section>

        <section id="angebot" className="scroll-mt-8 px-6 pb-8 pt-6 md:px-10">
          <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-14 md:grid-cols-3">
            {offerings.map((offering) => (
              <article key={offering.title} className="border-t border-[#d9cbb8] pt-7">
                <h2 className={`${serif.className} text-4xl italic leading-none`}>
                  {offering.title}
                </h2>
                {offering.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-5 text-[1.05rem] leading-7 text-[#4e433b]">
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </section>
      </main>

      <StudyFooter
        className="flex flex-col items-center gap-3 px-6 py-16 text-center text-sm text-[#6d5e52] md:flex-row md:justify-between md:px-10"
        linkClassName="underline decoration-[#8c5840]/50 underline-offset-4"
      />
    </div>
  );
}
