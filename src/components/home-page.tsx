import { Mandala } from "@/components/mandala";
import { pastelSerif } from "@/components/pastel-chrome";
import { PhotoSlot } from "@/components/photo-slot";
import { SpotifyEmbed } from "@/components/spotify-embed";
import {
  aboutLine,
  events,
  hatha,
  heroLines,
  mandalaCopy,
  schulung,
  sessel,
  shake,
  shakeLove,
  yogaBody,
  yogaClosing,
  yogaInvite,
} from "@/lib/content";

const serif = pastelSerif;

const sectionTitle = `${serif} text-4xl italic text-[#c47b6b] md:text-5xl`;
const textLink =
  "text-sm text-[#8f4f46] underline decoration-[#c47b6b]/70 underline-offset-4 hover:decoration-[#8f4f46]";
const buttonPrimary =
  "inline-flex items-center justify-center rounded-full bg-[#8f4f46] px-6 py-3 text-sm text-white hover:bg-[#743f38]";
const buttonSecondary =
  "inline-flex items-center justify-center rounded-full border border-[#c47b6b]/55 bg-white/85 px-6 py-3 text-sm text-[#3a4150] hover:border-[#8f4f46]";

const offeringCards = [
  {
    title: "Yoga",
    href: "#yoga",
    line: "Bewege dich. Atme. Komm bei dir an.",
    tone: "bg-[#f6ddd6]",
    extra: null,
  },
  {
    title: "SesselYoga",
    href: "#sessel",
    line: "Yoga braucht keine Matte und keine besonderen körperlichen Voraussetzungen.",
    tone: "bg-[#d7e6ee]",
    extra: { href: "#schulung", label: "Zur Schulung" },
  },
  {
    title: "Shake the Dust",
    href: "#shake",
    line: "Bewege dich. Schüttle ab. Komm in deine Lebendigkeit.",
    tone: "bg-[#e3eee4]",
    extra: null,
  },
] as const;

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

function Bridge() {
  return (
    <div aria-hidden="true" className="flex justify-center text-[#e7b2a6]">
      <Mandala variant="fill" className="h-9 w-9" />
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
  const links = [
    ...(moreHref && moreLabel ? [{ href: moreHref, label: moreLabel }] : []),
    ...extras,
    { href: "#termine", label: "Termine" },
    { href: "#kontakt", label: "Kontakt" },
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
  return (
    <>
      <section id="top" className="relative px-5 pt-12 pb-6 md:px-10 md:pt-20">
        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="rounded-full bg-white/75 p-4 shadow-[0_10px_30px_rgba(196,123,107,0.12)]">
            <Mandala variant="fill" className="h-24 w-24 text-[#e7b2a6]" />
          </div>
          <p className={`${serif} mt-8 text-2xl italic text-[#c47b6b]`}>{aboutLine}</p>
          <h1 className={`${serif} rise mt-4 text-[clamp(2.7rem,6.2vw,5.4rem)] leading-[1.08] font-normal`}>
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
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <a href="#angebote" className={buttonPrimary}>
              Angebote entdecken
            </a>
            <a href="#kontakt" className={buttonSecondary}>
              Kontakt
            </a>
          </div>
        </div>
      </section>

      <Bridge />

      <section id="angebote" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${sectionTitle} text-center`}>Angebote</h2>
          <div className="relative mt-12">
            <div aria-hidden="true" className="absolute top-1/2 right-[6%] left-[6%] hidden h-px bg-[#c47b6b]/35 md:block" />
            <div className="relative grid items-stretch gap-5 md:grid-cols-3">
              {offeringCards.map((card) => (
                <article key={card.title} className={`flex flex-col rounded-[2rem] p-8 ${card.tone}`}>
                  <Mandala variant="fill" className="h-12 w-12 text-[#e7b2a6]" />
                  <h3 className={`${serif} mt-5 text-3xl leading-none`}>
                    <a href={card.href} className="hover:text-[#8f4f46]">
                      {card.title}
                    </a>
                  </h3>
                  <p className="mt-4 leading-7">{card.line}</p>
                  <PathLinks
                    className="mt-auto pt-8"
                    moreHref={card.href}
                    moreLabel="Weiter"
                    extras={card.extra ? [card.extra] : []}
                  />
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="yoga" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className={`${sectionTitle} block text-center`}>Yoga</h2>
          <p className={`${serif} mt-6 text-center text-2xl leading-snug md:text-3xl`}>
            Bewege dich. Atme. Komm bei dir an.
          </p>
          <div className="mt-8">
            <p className="text-lg leading-8">{yogaInvite}</p>
            <Paragraphs items={yogaBody} />
          </div>
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl items-stretch gap-5 md:grid-cols-2">
          <article id="hatha" className="scroll-mt-28 rounded-[2rem] bg-[#f6ddd6] p-8 md:p-10">
            <h3 className={`${serif} text-3xl leading-none`}>{hatha.title}</h3>
            <Paragraphs items={hatha.paragraphs} className="mt-4 leading-7" />
            <PathLinks />
          </article>
          <article id="sessel" className="scroll-mt-28 rounded-[2rem] bg-[#d7e6ee] p-8 md:p-10">
            <h3 className={`${serif} text-3xl leading-none`}>{sessel.title}</h3>
            <Paragraphs items={sessel.paragraphs} className="mt-4 leading-7" />
            <PathLinks moreHref="#schulung" moreLabel="Zur Schulung für Fachkräfte" />
          </article>
        </div>

        <blockquote className={`${serif} mx-auto mt-14 max-w-3xl text-center text-2xl leading-snug italic text-[#8f4f46] md:text-3xl`}>
          {yogaClosing}
        </blockquote>
      </section>

      <Bridge />

      <section id="schulung" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl rounded-[2rem] bg-[#d7e6ee]/75 px-6 py-14 md:px-14 md:py-16">
          <p className="text-sm tracking-[0.14em] text-[#8f4f46] uppercase">{schulung.kicker}</p>
          <h2 className={`${sectionTitle} mt-4 max-w-3xl`}>{schulung.title}</h2>
          <div className="mt-8 max-w-3xl">
            <Paragraphs items={schulung.paragraphs} />
          </div>
          <div className="mt-10 rounded-[2rem] bg-white/80 p-7 md:p-10">
            <h3 className={`${serif} text-3xl`}>{schulung.listTitle}</h3>
            <ul className="mt-6 space-y-3 text-lg leading-8">
              {schulung.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c47b6b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 max-w-3xl">
            <Paragraphs items={schulung.after} />
          </div>
          <p className={`${serif} mt-10 max-w-3xl text-2xl leading-snug italic md:text-3xl`}>{schulung.closing}</p>
          <PathLinks moreHref="#sessel" moreLabel="SesselYoga in den Stunden" />
        </div>
      </section>

      <Bridge />

      <section id="shake" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm tracking-[0.16em] text-[#8f4f46] uppercase">Shake the Dust</p>
          <h2 className={`${serif} mt-4 text-4xl leading-[1.12] text-[#3a4150] md:text-5xl`}>
            {shake.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="mt-8 text-lg leading-8">{shake.invite}</p>
          <p className="mt-5 text-lg leading-8">{shake.music}</p>
          <p className="mt-5 text-lg leading-8">{shake.rhythm}</p>
          <p className={`${serif} mt-8 text-2xl leading-snug`}>{shake.room}</p>
          <div className="mt-10 rounded-[2rem] bg-[#e3eee4] p-7 md:p-9">
            <p className="text-sm tracking-[0.14em] text-[#8f4f46] uppercase">{shake.forYou}</p>
            <ul className="mt-4 space-y-3 text-lg leading-8">
              {shake.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8f4f46]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-lg leading-8">{shakeLove}</p>
          <SpotifyEmbed className="mt-10 w-full max-w-xl" />
          <PathLinks />
        </div>
      </section>

      <Bridge />

      <section id="mandala" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Mandala variant="fill" className="h-36 w-36 text-[#e7b2a6]" />
          <h2 className={`${sectionTitle} mt-8`}>Mandala</h2>
          <div className="mt-8">
            <Paragraphs items={mandalaCopy} className="mt-5 text-lg leading-8" />
          </div>
        </div>
      </section>

      <section id="ueber-mich" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
          <PhotoSlot
            caption="Porträt folgt. Hier kann später ein eigenes Foto stehen."
            className="flex min-h-[26rem] flex-col justify-between rounded-[2rem] border border-dashed border-[#c47b6b]/45 bg-[#f6ddd6]/90 px-8 py-10"
            captionClassName="text-[#8f4f46]"
          >
            <Mandala variant="fill" className="h-28 w-28 text-[#e7b2a6]" />
          </PhotoSlot>
          <div>
            <h2 className={sectionTitle}>Über mich</h2>
            <p className={`${serif} mt-6 text-3xl`}>{aboutLine}</p>
            <div className="mt-6 rounded-[1.5rem] border border-dashed border-[#c47b6b]/50 bg-white/75 p-6">
              <p className="text-xs tracking-[0.18em] text-[#8f4f46] uppercase">Platzhalter</p>
              <p className="mt-3 text-lg leading-8">
                Hier folgt der persönliche Text. Bitte durch eigene Sätze zu Werdegang, Ausbildung und dem, was dir in der Arbeit wichtig ist, ersetzen.
              </p>
            </div>
            <PathLinks moreHref="#yoga" moreLabel="Yoga" extras={[{ href: "#schulung", label: "Schulung" }]} />
          </div>
        </div>
      </section>

      <section id="termine" className="scroll-mt-28 px-5 py-16 md:px-10 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className={`${sectionTitle} text-center`}>Termine</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-lg leading-8">
            Platzhalter: Die Karten unten sind noch leer und warten auf echte Termine.
          </p>
          <div className="mt-12 grid items-stretch gap-5 md:grid-cols-2">
            {events.map((event, index) => (
              <article
                key={event.title}
                className={`flex flex-col rounded-[2rem] p-8 ${
                  ["bg-[#f6ddd6]", "bg-[#d7e6ee]", "bg-[#e3eee4]", "bg-[#f6edd9]"][index]
                }`}
              >
                <p className="text-xs tracking-[0.18em] text-[#8f4f46] uppercase">Platzhalter</p>
                <h3 className={`${serif} mt-3 text-3xl leading-none`}>
                  <a href={event.href} className="hover:text-[#8f4f46]">
                    {event.title}
                  </a>
                </h3>
                <p className="mt-4 leading-7">{event.detail}</p>
                <p className="mt-auto pt-6">
                  <a href="#kontakt" className={textLink}>
                    Kontakt
                  </a>
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="kontakt" className="scroll-mt-28 px-5 pt-4 pb-20 md:px-10">
        <div className="mx-auto max-w-3xl rounded-[2rem] bg-white/85 px-6 py-12 text-center shadow-[0_16px_50px_rgba(90,70,60,0.06)] md:px-12">
          <h2 className={sectionTitle}>Kontakt</h2>
          <p className="mt-4 text-lg leading-8">Platzhalter für die Kontaktdaten. Bitte durch echte Angaben ersetzen.</p>
          <dl className="mt-8 space-y-4 text-lg">
            {[
              ["E-Mail", "[E-Mail eintragen]"],
              ["Telefon", "[Telefon eintragen]"],
              ["Ort", "[Ort in Österreich eintragen]"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm tracking-[0.14em] text-[#8f4f46] uppercase">{label}</dt>
                <dd className="mt-1">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2">
            <a href="#angebote" className={textLink}>
              Angebote
            </a>
            <a href="#termine" className={textLink}>
              Termine
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
