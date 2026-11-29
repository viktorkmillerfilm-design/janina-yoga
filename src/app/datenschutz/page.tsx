import type { Metadata } from "next";
import Link from "next/link";
import { PastelPage, pastelSerif } from "@/components/pastel-chrome";

export const metadata: Metadata = {
  title: "Datenschutz",
};

export default function DatenschutzPage() {
  return (
    <PastelPage>
      <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">Platzhalter</p>
        <h1 className={`${pastelSerif} mt-3 text-5xl`}>Datenschutz</h1>
        <p className="mt-6 text-lg leading-8">
          Platzhalter. Hier folgt die Datenschutzerklärung für diese Website in Österreich. Bitte durch einen vollständigen Text ersetzen, bevor die Seite öffentlich geht. Das ist keine Rechtsberatung.
        </p>
        <dl className="mt-10 space-y-6">
          {[
            ["Verantwortliche", "Janina [Nachname]"],
            ["Kontakt", "[E-Mail eintragen]"],
            ["Hosting und Zugriffsdaten", "[Anbieter und Zweck eintragen]"],
            ["Eingebettete Inhalte", "Auf der Seite ist ein Spotify-Player eingebunden. [Hinweis zum Anbieter ergänzen]"],
            ["Rechte der betroffenen Personen", "[Auskunft, Berichtigung, Löschung und weitere Rechte ergänzen]"],
          ].map(([label, value]) => (
            <div key={label} className="border-t border-[var(--clay)]/25 pt-4">
              <dt className="text-sm tracking-[0.12em] text-[var(--clay-deep)] uppercase">{label}</dt>
              <dd className="mt-2 text-lg leading-7">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10">
          <Link href="/impressum" className="text-[var(--clay-deep)] underline underline-offset-4">
            Impressum
          </Link>
        </p>
      </article>
    </PastelPage>
  );
}
