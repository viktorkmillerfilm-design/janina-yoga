import type { Metadata } from "next";
import { Cormorant_Garamond, Karla } from "next/font/google";
import { Mandala } from "@/components/mandala";
import { PhotoSlot } from "@/components/photo-slot";
import { SiteNav } from "@/components/site-nav";
import { StudyFooter } from "@/components/study-footer";
import { aboutLine, heroLines, NAME, offerings, since, yogaInvite } from "@/lib/content";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Karla({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Richtung 2 · Salbei und Leinen" },
};

const linkClass =
  "block py-2 text-[0.92rem] tracking-[0.08em] uppercase text-[#24352c] hover:text-[#3f5c4c] md:inline md:py-0";

export default function DirectionTwo() {
  return (
    <div id="top" className={`${sans.className} min-h-screen bg-[#f4f1ea] text-[#1c2822]`}>
      <header className="flex items-center justify-between border-b border-[#5e7264]/25 px-5 py-5 md:px-12 lg:px-16">
        <a href="#top" className={`${serif.className} text-2xl italic leading-none`}>
          {NAME}
        </a>
        <SiteNav
          linkClassName={linkClass}
          navClassName="gap-7"
          summaryClassName="text-xs tracking-[0.16em] uppercase"
          panelClassName="border border-[#5e7264]/20 bg-[#f7f5f0]"
        />
      </header>

      <main>
        <section className="grid items-center gap-12 px-5 py-14 md:min-h-[calc(100svh-4.75rem)] md:grid-cols-[1.15fr_0.85fr] md:px-12 md:py-16 lg:px-16">
          <div>
            <p className={`${serif.className} text-3xl italic leading-none text-[#3f5c4c]`}>
              {aboutLine}
            </p>
            <p className="mt-3 text-xs tracking-[0.22em] text-[#3f5c4c] uppercase">
              Yogalehrerin · Sozialarbeiterin
            </p>
            <h1
              className={`${serif.className} rise mt-5 text-[clamp(3.4rem,7vw,7rem)] font-medium leading-[0.86] tracking-[-0.03em]`}
            >
              <span className="block italic">{heroLines[0]}</span>
              <span className="block">{heroLines[1]}</span>
              <span className="block">{heroLines[2]}</span>
            </h1>
            <p className="rise-2 mt-8 max-w-xl text-lg leading-8 text-[#31443a]">
              {yogaInvite}
            </p>
            <p className="mt-5 max-w-xl leading-7 text-[#31443a]">{since}</p>
            <a
              href="#angebot"
              className="mt-8 inline-flex items-center gap-3 text-sm tracking-[0.16em] text-[#3f5c4c] uppercase"
            >
              Zum Angebot
              <span aria-hidden="true">→</span>
            </a>
          </div>
          <PhotoSlot
            caption="Porträt folgt. Hier kann später ein eigenes Foto stehen."
            className="flex min-h-[28rem] flex-col justify-between border border-dashed border-[#5e7264]/50 bg-[#e7eee8] px-8 py-10 text-[#24352c]"
            captionClassName="text-[#3f5c4c]"
          >
            <Mandala className="h-40 w-40 text-[#5e7264]/80" />
          </PhotoSlot>
        </section>

        <section id="angebot" className="scroll-mt-8 bg-[#e7eee8] px-5 py-20 md:px-12 lg:px-16">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[9rem_1fr]">
            <p className={`${serif.className} text-5xl italic leading-none text-[#3f5c4c]`}>
              Angebot
            </p>
            <div>
              {offerings.map((offering, index) => (
                <article
                  key={offering.title}
                  className="grid gap-3 border-t border-[#5e7264]/30 py-9 md:grid-cols-[3.5rem_13rem_1fr] md:gap-8"
                >
                  <span className="text-sm tracking-[0.16em] text-[#3f5c4c]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className={`${serif.className} text-4xl leading-none`}>{offering.title}</h2>
                  <div className="max-w-xl">
                    {offering.paragraphs.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-[1.02rem] leading-7 first:mt-0">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <StudyFooter
        className="flex flex-col gap-3 border-t border-[#5e7264]/25 px-5 py-10 text-sm text-[#3f5c4c] md:flex-row md:items-center md:justify-between md:px-12 lg:px-16"
        linkClassName="underline underline-offset-4"
      />
    </div>
  );
}
