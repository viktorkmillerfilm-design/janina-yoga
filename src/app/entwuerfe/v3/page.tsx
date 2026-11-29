import type { Metadata } from "next";
import { Fraunces, Sora } from "next/font/google";
import { Mandala } from "@/components/mandala";
import { SiteNav } from "@/components/site-nav";
import { StudyFooter } from "@/components/study-footer";
import { aboutLine, hatha, heroLines, NAME, notPerfection, sessel, since, yogaInvite } from "@/lib/content";

const serif = Fraunces({
  subsets: ["latin"],
  display: "swap",
});

const sans = Sora({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "Richtung 3 · Terrakotta" },
};

const linkClass =
  "block py-2 text-sm text-[#f6efe6] underline-offset-8 hover:underline md:inline md:py-0";

export default function DirectionThree() {
  return (
    <div id="top" className={`${sans.className} min-h-screen bg-[#f6efe6] text-[#3a221c]`}>
      <section className="relative min-h-[100svh] overflow-hidden bg-[#b54432] text-[#f6efe6]">
        <div className="pointer-events-none absolute -right-[22%] -top-[28%] w-[min(110vw,1040px)] text-[#f6efe6]/30">
          <div className="drift">
            <Mandala className="h-auto w-full" />
          </div>
        </div>
        <header className="relative z-20 flex items-center justify-between px-5 py-5 md:px-12">
          <a href="#top" className="text-sm tracking-[0.18em] uppercase">
            {NAME}
          </a>
          <SiteNav
            linkClassName={linkClass}
            navClassName="gap-8"
            summaryClassName="text-sm tracking-[0.14em] uppercase"
            panelClassName="bg-[#8f3224] text-[#f6efe6]"
          />
        </header>
        <div className="relative z-10 flex min-h-[calc(100svh-4.5rem)] flex-col justify-end px-5 pb-16 pt-16 md:px-12 md:pb-20">
          <p className={`${serif.className} text-3xl italic text-[#f6efe6]`}>{aboutLine}</p>
          <h1
            className={`${serif.className} rise mt-4 max-w-5xl text-[clamp(3.3rem,9vw,8.2rem)] font-semibold leading-[0.84] tracking-[-0.045em]`}
          >
            {heroLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="rise-2 mt-8 max-w-lg text-lg leading-8 text-[#f6efe6]/95">{yogaInvite}</p>
        </div>
      </section>

      <section id="angebot" className="scroll-mt-8">
        <div className="grid items-center gap-10 px-5 py-20 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] md:px-12 md:py-28">
          <Mandala className="mx-auto h-auto w-full max-w-[22rem] text-[#b54432]" />
          <div>
            <p className={`${serif.className} text-3xl leading-snug md:text-4xl`}>{since}</p>
            <p className="mt-6 max-w-xl text-base leading-7 text-[#5a3a32]">{notPerfection}</p>
          </div>
        </div>
        <div className="grid gap-12 border-t border-[#b54432]/25 px-5 py-16 md:grid-cols-2 md:px-12">
          {[hatha, sessel].map((block) => (
            <article key={block.title}>
              <h2 className={`${serif.className} text-4xl leading-none text-[#8f3224]`}>
                {block.title}
              </h2>
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-4 max-w-xl leading-7 text-[#4a322c]">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <StudyFooter
        className="flex flex-col gap-3 bg-[#3a221c] px-5 py-10 text-sm text-[#f6efe6] md:flex-row md:items-center md:justify-between md:px-12"
        linkClassName="underline underline-offset-4"
      />
    </div>
  );
}
