import type { Metadata } from "next";
import { Lora, Nunito } from "next/font/google";
import { Blob } from "@/components/blob";
import { Mandala } from "@/components/mandala";
import { SiteNav } from "@/components/site-nav";
import { StudyFooter } from "@/components/study-footer";
import { aboutLine, heroLines, NAME, offerings, yogaInvite } from "@/lib/content";

const serif = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Nunito({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Richtung 5 · Luftig und pastell" },
};

const cardTones = ["bg-[#f6ddd6]", "bg-[#d7e6ee]", "bg-[#e3eee4]"] as const;

const linkClass =
  "block rounded-full px-1 py-2 text-[0.98rem] text-[#3a4150] hover:text-[#c47b6b] md:inline md:py-0";

export default function DirectionFive() {
  return (
    <div
      id="top"
      className={`${sans.className} min-h-screen overflow-x-hidden bg-[#fbf8f5] text-[#3a4150] [--mandala-core:#fbf8f5]`}
    >
      <header className="relative z-20 mx-auto mt-4 flex w-[min(100%-1.5rem,68rem)] items-center justify-between rounded-full bg-white/80 px-5 py-3 shadow-[0_10px_40px_rgba(90,70,60,0.06)] backdrop-blur-sm md:px-7">
        <a href="#top" className={`${serif.className} text-lg`}>
          {NAME}
        </a>
        <SiteNav
          linkClassName={linkClass}
          navClassName="gap-6"
          summaryClassName="text-sm"
          panelClassName="rounded-3xl bg-white"
        />
      </header>

      <main>
        <section className="relative px-5 pb-16 pt-12 md:px-10 md:pt-20">
          <Blob className="floaty pointer-events-none absolute -right-16 -top-10 h-72 w-72 text-[#f6ddd6] md:h-96 md:w-96" />
          <Blob className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 text-[#d7e6ee]" />
          <Blob className="floaty pointer-events-none absolute right-[18%] bottom-6 hidden h-40 w-40 text-[#e3eee4] md:block" />
          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <div className="rounded-full bg-white/70 p-4 shadow-[0_10px_30px_rgba(196,123,107,0.12)]">
              <Mandala variant="fill" className="h-24 w-24 text-[#e7b2a6]" />
            </div>
            <p className={`${serif.className} mt-8 text-2xl italic text-[#c47b6b]`}>{aboutLine}</p>
            <h1
              className={`${serif.className} rise mt-4 text-[clamp(2.8rem,6.4vw,5.6rem)] font-normal leading-[1.08]`}
            >
              {heroLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <svg viewBox="0 0 120 12" className="mt-5 h-3 w-28 text-[#c47b6b]" aria-hidden="true">
              <path
                d="M2 8 C 20 2, 40 12, 60 6 S 100 2, 118 7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
            <p className="rise-2 mt-6 max-w-xl text-lg leading-8">{yogaInvite}</p>
          </div>
        </section>

        <section id="angebot" className="scroll-mt-8 px-5 pb-8 pt-4 md:px-10">
          <h2 className={`${serif.className} text-center text-4xl italic text-[#c47b6b]`}>Angebot</h2>
          <div className="mx-auto mt-10 grid max-w-6xl items-start gap-5 md:grid-cols-3">
            {offerings.map((offering, index) => (
              <article
                key={offering.title}
                className={`relative overflow-hidden rounded-[2rem] p-8 ${cardTones[index]} ${
                  index === 1 ? "md:mt-14" : index === 2 ? "md:mt-6" : ""
                }`}
              >
                <Mandala
                  variant="fill"
                  className="pointer-events-none absolute -right-6 -top-8 h-28 w-28 text-white/70"
                />
                <h3 className={`${serif.className} relative text-3xl leading-none`}>{offering.title}</h3>
                {offering.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="relative mt-4 leading-7">
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </section>
      </main>

      <StudyFooter
        className="mx-auto flex w-[min(100%-1.5rem,68rem)] flex-col gap-3 px-2 py-12 text-sm text-[#6a7280] md:flex-row md:items-center md:justify-between"
        linkClassName="text-[#c47b6b] underline underline-offset-4"
      />
    </div>
  );
}
