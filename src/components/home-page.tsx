"use client";

import { useEffect } from "react";
import { Mandala } from "@/components/mandala";
import { useI18n } from "@/components/language";
import { HeroMandala, ParallaxShapes, Reveal } from "@/components/motion";
import { pastelSerif } from "@/components/pastel-chrome";
import { PhotoSlot } from "@/components/photo-slot";
import { SpotifyEmbed } from "@/components/spotify-embed";

const serif = pastelSerif;

const sectionTitle = `${serif} text-4xl italic text-[var(--clay)] md:text-5xl`;
const textLink =
  "text-sm text-[var(--clay-deep)] underline decoration-[var(--clay)]/70 underline-offset-4 hover:decoration-[var(--clay-deep)]";
const buttonPrimary =
  "gentle inline-flex items-center justify-center rounded-full bg-[var(--button)] px-6 py-3 text-sm text-[var(--button-text)] hover:bg-[var(--button-hover)]";
const buttonSecondary =
  "gentle inline-flex items-center justify-center rounded-full border border-[var(--clay)]/55 bg-[var(--surface)] px-6 py-3 text-sm text-[var(--ink)] hover:border-[var(--clay-deep)]";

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

function FlowDivider() {
  return (
    <div aria-hidden="true" className="flex items-center justify-center gap-3 px-6 py-3 text-[var(--mandala)]">
      <svg viewBox="0 0 220 28" className="h-7 w-[min(34vw,11rem)]">
        <path
          d="M2 16 C 36 4, 70 24, 110 14 S 176 4, 218 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      <Mandala variant="fill" className="h-8 w-8 shrink-0" />
      <svg viewBox="0 0 220 28" className="h-7 w-[min(34vw,11rem)] -scale-x-100">
        <path
          d="M2 16 C 36 4, 70 24, 110 14 S 176 4, 218 15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function PathLinks({
  moreHref,
  moreLabel,
  extras = [],
  className = "mt-8",
}: {
  moreHref?: string;
  moreLabel?: string;
  extras?: readonly { href: string; label: string }[];
  className?: string;
}) {
  const t = useI18n();
  const links = [
    ...(moreHref && moreLabel ? [{ href: moreHref, label: moreLabel }] : []),
    ...extras,
    { href: "#termine", label: t.links.dates },
    { href: "#kontakt", label: t.links.contact },
  ];

  return (
    <p className={`${className} flex flex-wrap gap-x-5 gap-y-2`}>
      {links.map((link) => (
        <a key={`${link.href}-${link.label}`} href={link.href} className={textLink}>
          {link.label}
        </a>
      ))}
    </p>
  );
}

export function HomePage() {
  const t = useI18n();
  const offeringCards = [
    {
      title: t.offerings.yogaTitle,
      href: "#yoga",
      line: t.offerings.yogaLine,
      tone: "bg-[var(--blush)]",
      extra: null,
    },
    {
      title: t.offerings.sesselTitle,
      href: "#sessel",
      line: t.offerings.sesselLine,
      tone: "bg-[var(--mist)]",
      extra: { href: "#schulung", label: t.links.toTraining },
    },
    {
      title: t.offerings.shakeTitle,
      href: "#shake",
      line: t.offerings.shakeLine,
      tone: "bg-[var(--leaf)]",
      extra: null,
    },
  ];

  useEffect(() => {
    document.title = t.meta.homeTitle;
  }, [t.meta.homeTitle]);

  return (
    <div className="relative">
      <ParallaxShapes />
      <section id="top" className="relative px-5 pt-12 pb-6 md:px-10 md:pt-20">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <HeroMandala />
          <p className={`${serif} mt-8 text-2xl italic text-[var(--clay)]`}>{t.hero.about}</p>
          <h1 className={`${serif} rise mt-4 text-[clamp(2.7rem,6.2vw,5.4rem)] leading-[1.08] font-normal`}>
            {t.hero.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <svg viewBox="0 0 120 12" className="mt-5 h-3 w-28 text-[var(--clay)]" aria-hidden="true">
            <path
              d="M2 8 C 20 2, 40 12, 60 6 S 100 2, 118 7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
          <p className="rise-2 mt-6 max-w-xl text-lg leading-8">{t.hero.invite}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#angebote" className={buttonPrimary}>
              {t.hero.discover}
            </a>
            <a href="#kontakt" className={buttonSecondary}>
              {t.hero.contact}
            </a>
          </div>
        </div>
      </section>

      <FlowDivider />

      <section id="angebote" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-6xl">
          <h2 className={`${sectionTitle} text-center`}>{t.offerings.title}</h2>
          <div className="relative mt-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 800 32"
              preserveAspectRatio="none"
              className="pointer-events-none absolute top-1/2 left-[4%] hidden h-8 w-[92%] -translate-y-1/2 text-[var(--clay)] md:block"
            >
              <path
                d="M0 18 C 120 4, 240 28, 400 16 S 620 6, 800 18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                opacity="0.45"
              />
            </svg>
            <div className="relative grid items-stretch gap-5 md:grid-cols-3">
              {offeringCards.map((card) => (
                <article key={card.title} className={`flex flex-col rounded-[2rem] p-8 ${card.tone}`}>
                  <Mandala variant="fill" className="h-12 w-12 text-[var(--mandala)]" />
                  <h3 className={`${serif} mt-5 text-3xl leading-none`}>
                    <a href={card.href} className="hover:text-[var(--clay-deep)]">
                      {card.title}
                    </a>
                  </h3>
                  <p className="mt-4 leading-7">{card.line}</p>
                  <PathLinks
                    className="mt-auto pt-8"
                    moreHref={card.href}
                    moreLabel={t.links.more}
                    extras={card.extra ? [card.extra] : []}
                  />
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <section id="yoga" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal>
        <div className="mx-auto max-w-3xl">
          <h2 className={`${sectionTitle} block text-center`}>{t.yoga.title}</h2>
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
            <PathLinks />
          </article>
          <article id="sessel" className="scroll-mt-28 rounded-[2rem] bg-[var(--mist)] p-8 md:p-10">
            <h3 className={`${serif} text-3xl leading-none`}>{t.yoga.sesselTitle}</h3>
            <Paragraphs items={t.yoga.sessel} className="mt-4 leading-7" />
            <PathLinks moreHref="#schulung" moreLabel={t.links.toTrainingLong} />
          </article>
        </div>

        <blockquote className={`${serif} mx-auto mt-14 max-w-3xl text-center text-2xl leading-snug italic text-[var(--clay-deep)] md:text-3xl`}>
          {t.yoga.closing}
        </blockquote>
        </Reveal>
      </section>

      <FlowDivider />

      <section id="schulung" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-6xl rounded-[2rem] bg-[var(--mist)] px-6 py-14 md:px-14 md:py-16">
          <p className="text-sm tracking-[0.14em] text-[var(--clay-deep)] uppercase">{t.schulung.kicker}</p>
          <h2 className={`${sectionTitle} mt-4 max-w-3xl`}>{t.schulung.title}</h2>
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
          <PathLinks moreHref="#sessel" moreLabel={t.links.inClass} />
        </Reveal>
      </section>

      <FlowDivider />

      <section id="shake" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-3xl">
          <p className="text-sm tracking-[0.16em] text-[var(--clay-deep)] uppercase">{t.shake.label}</p>
          <h2 className={`${serif} mt-4 text-4xl leading-[1.12] text-[var(--ink)] md:text-5xl`}>
            {t.shake.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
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
          <PathLinks />
        </Reveal>
      </section>

      <FlowDivider />

      <section id="mandala" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Mandala variant="fill" className="h-36 w-36 text-[var(--mandala)]" />
          <h2 className={`${sectionTitle} mt-8`}>{t.mandala.title}</h2>
          <div className="mt-8">
            <Paragraphs items={t.mandala.paragraphs} className="mt-5 text-lg leading-8" />
          </div>
        </Reveal>
      </section>

      <section id="ueber-mich" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal>
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <PhotoSlot
            badge={t.photo.badge}
            caption={t.photo.portrait}
            className="gallery-zoom flex min-h-[26rem] flex-col justify-between rounded-[2rem] border border-dashed border-[var(--clay)]/45 bg-[var(--blush)] px-8 py-10"
            captionClassName="text-[var(--clay-deep)]"
          >
            <div className="zoom-target">
              <Mandala variant="fill" className="h-28 w-28 text-[var(--mandala)]" />
            </div>
          </PhotoSlot>
          <div>
            <h2 className={sectionTitle}>{t.about.title}</h2>
            <p className={`${serif} mt-6 text-3xl`}>{t.about.line}</p>
            <div className="mt-6 rounded-[1.5rem] border border-dashed border-[var(--clay)]/50 bg-[var(--surface)] p-6">
              <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">{t.about.placeholderLabel}</p>
              <p className="mt-3 text-lg leading-8">{t.about.placeholder}</p>
            </div>
            <PathLinks
              moreHref="#yoga"
              moreLabel={t.links.yoga}
              extras={[{ href: "#schulung", label: t.links.training }]}
            />
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-6xl gap-4 sm:grid-cols-3">
          {t.photo.notes.map((note) => (
            <PhotoSlot
              key={note}
              badge={t.photo.badge}
              caption={note}
              className="gallery-zoom flex min-h-56 flex-col justify-between rounded-[2rem] border border-dashed border-[var(--clay)]/45 bg-[var(--butter)] px-6 py-8"
              captionClassName="text-[var(--clay-deep)]"
            >
              <div className="zoom-target">
                <Mandala variant="fill" className="h-16 w-16 text-[var(--mandala)]" />
              </div>
            </PhotoSlot>
          ))}
        </div>
        </Reveal>
      </section>

      <section id="termine" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <Reveal className="mx-auto max-w-6xl">
          <h2 className={`${sectionTitle} text-center`}>{t.events.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg leading-8">{t.events.note}</p>
          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2">
            {t.events.cards.map((title, index) => (
              <article
                key={title}
                className={`flex flex-col rounded-[2rem] p-8 ${
                  ["bg-[var(--blush)]", "bg-[var(--mist)]", "bg-[var(--leaf)]", "bg-[var(--butter)]"][index]
                }`}
              >
                <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">{t.events.label}</p>
                <h3 className={`${serif} mt-3 text-3xl leading-none`}>
                  <a href={t.events.hrefs[index]} className="hover:text-[var(--clay-deep)]">
                    {title}
                  </a>
                </h3>
                <p className="mt-4 leading-7">{index === 3 ? t.events.trainingDetail : t.events.when}</p>
                <p className="mt-auto pt-6">
                  <a href="#kontakt" className={textLink}>
                    Kontakt
                  </a>
                </p>
              </article>
            ))}
          </div>
        </Reveal>
      </section>

      <section id="kontakt" className="scroll-mt-28 px-5 pt-4 pb-20 md:px-10">
        <Reveal className="mx-auto max-w-3xl rounded-[2rem] bg-[var(--surface)] px-6 py-12 text-center shadow-[0_16px_50px_rgba(90,70,60,0.06)] md:px-12">
          <h2 className={sectionTitle}>{t.contact.title}</h2>
          <p className="mt-4 text-lg leading-8">{t.contact.note}</p>
          <dl className="mt-8 space-y-4 text-lg">
            {[
              [t.contact.email, t.contact.emailValue],
              [t.contact.phone, t.contact.phoneValue],
              [t.contact.place, t.contact.placeValue],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm tracking-[0.14em] text-[var(--clay-deep)] uppercase">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a href="#angebote" className={textLink}>
              {t.links.offerings}
            </a>
            <a href="#termine" className={textLink}>
              {t.links.dates}
            </a>
          </p>
        </Reveal>
      </section>
    </div>
  );
}
