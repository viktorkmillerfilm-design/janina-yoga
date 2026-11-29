"use client";

import Link from "next/link";
import Image from "next/image";
import { topics, media, type Topic } from "@/lib/topics";
import { Mandala } from "@/components/mandala";
import { useI18n } from "@/components/language";
import { Reveal } from "@/components/motion";
import { pastelSerif } from "@/components/pastel-chrome";

import { SpotifyEmbed } from "@/components/spotify-embed";

const serif = pastelSerif;

const sectionTitle = `${serif} text-4xl italic text-[var(--clay)] md:text-5xl`;
function Paragraphs({
  items,
  className = "mt-5 text-lg leading-8 first:mt-0",
}: {
  items: readonly string[];
  className?: string;
}) {
  return items.map((paragraph) => (
    <p key={paragraph} className={className}>
      {paragraph}
    </p>
  ));
}

export function HomePage({ topic }: { topic?: Topic }) {
  const t = useI18n();
  const titles = [t.yoga.title, t.schulung.title, t.shake.label, t.mandala.title];
  const summaries = [t.yoga.invite, t.schulung.paragraphs[0], t.shake.invite, t.mandala.paragraphs[0]];
  if (!topic) return <>
    <section className="y-hero">
      <Image src={media("janina.webp")} width={1500} height={1000} alt="Janina" priority />
      <div><p>{t.hero.about}</p><h1 className={serif}>{t.hero.lines.join(" ")}</h1>
      <a href="#angebote">{t.hero.discover} ↓</a></div>
    </section>
    <section id="angebote" className="y-overview"><h2 className={serif}>{t.offerings.title}</h2>
      <div className="y-cards">{topics.map((slug,i) => <Link href={"/"+slug} key={slug}>
        <Image src={media(slug+".webp")} width={720} height={540} alt="" />
        <h3 className={serif}>{titles[i]} ↗</h3><p>{summaries[i]}</p></Link>)}</div>
    </section>
    <section className="y-overview" id="termine"><h2>{t.events.title}</h2><p>{t.events.when}</p></section>
  </>;
  return <>
    <div className="y-detail"><Link href="/#angebote">← {t.offerings.title}</Link>
      <Image src={media(topic+".webp")} width={1100} height={660} alt="" />
    </div>
{topic === "yoga" && <section id="yoga" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal>
        <div className="mx-auto max-w-3xl">
          <h1 className={`${sectionTitle} block text-center`}>{t.yoga.title}</h1>
          <p className={`${serif} mt-6 text-center text-2xl leading-snug md:text-3xl`}>{t.yoga.lead}</p>
          <div className="mt-8">
            <p className="text-lg leading-8">{t.yoga.invite}</p>
            <Paragraphs items={t.yoga.body} />
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-5 md:grid-cols-2">
          <article id="hatha" className="scroll-mt-28 rounded-[2rem] bg-[var(--blush)] p-8 md:p-10">
            <h3 className={`${serif} text-3xl leading-none`}>{t.yoga.hathaTitle}</h3>
            <Paragraphs items={t.yoga.hatha} className="mt-4 leading-7" />
          </article>
          <article id="sessel" className="scroll-mt-28 rounded-[2rem] bg-[var(--mist)] p-8 md:p-10">
            <h3 className={`${serif} text-3xl leading-none`}>{t.yoga.sesselTitle}</h3>
            <Paragraphs items={t.yoga.sessel} className="mt-4 leading-7" />
          </article>
        </div>

        <blockquote className={`${serif} mx-auto mt-14 max-w-3xl text-center text-2xl leading-snug italic text-[var(--clay-deep)] md:text-3xl`}>
          {t.yoga.closing}
        </blockquote>
        </Reveal>
      </section>}
{topic === "sesselyoga" && <section id="schulung" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-[var(--mist)] px-6 py-14 md:px-14 md:py-16">
          <p className="text-sm tracking-[0.14em] text-[var(--clay-deep)] uppercase">{t.schulung.kicker}</p>
          <h1 className={`${sectionTitle} mt-4 max-w-3xl`}>{t.schulung.title}</h1>
          <div className="mt-8 max-w-3xl">
            <Paragraphs items={t.schulung.paragraphs} />
          </div>
          <div className="mt-10 rounded-[2rem] bg-[var(--surface)] p-7 md:p-10">
            <h3 className={`${serif} text-3xl`}>{t.schulung.listTitle}</h3>
            <ul className="mt-6 space-y-3 text-lg leading-8">
              {t.schulung.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--clay)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 max-w-3xl">
            <Paragraphs items={t.schulung.after} />
          </div>
          <p className={`${serif} mt-10 max-w-3xl text-2xl leading-snug italic md:text-3xl`}>{t.schulung.closing}</p>
        </Reveal>
      </section>}
{topic === "shake-the-dust" && <section id="shake" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-sm tracking-[0.16em] text-[var(--clay-deep)] uppercase">{t.shake.label}</p>
          <h1 className={`${serif} mt-4 text-4xl leading-[1.12] text-[var(--ink)] md:text-5xl`}>
            {t.shake.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-8 text-lg leading-8">{t.shake.invite}</p>
          <p className="mt-5 text-lg leading-8">{t.shake.music}</p>
          <p className="mt-5 text-lg leading-8">{t.shake.rhythm}</p>
          <p className={`${serif} mt-8 text-2xl leading-snug`}>{t.shake.room}</p>
          <div className="mt-10 rounded-[2rem] bg-[var(--leaf)] p-7 md:p-9">
            <p className="text-sm tracking-[0.14em] text-[var(--clay-deep)] uppercase">{t.shake.forYou}</p>
            <ul className="mt-4 space-y-3 text-lg leading-8">
              {t.shake.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--clay-deep)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-lg leading-8">{t.shake.love}</p>
          <SpotifyEmbed className="mt-10 w-full max-w-xl" title={t.shake.spotifyTitle} caption={t.shake.caption} />
        </Reveal>
      </section>}
{topic === "mandala" && <section id="mandala" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Mandala variant="fill" className="h-36 w-36 text-[var(--mandala)]" />
          <h1 className={`${sectionTitle} mt-8`}>{t.mandala.title}</h1>
          <div className="mt-8">
            <Paragraphs items={t.mandala.paragraphs} className="mt-5 text-lg leading-8" />
          </div>
        </Reveal>
      </section>}
  </>;
}
