import type { Metadata } from "next";
import Link from "next/link";
import { PastelPage, pastelSerif } from "@/components/pastel-chrome";

export const metadata: Metadata = {
  title: "Impressum",
};

const fields = [
  ["Medieninhaberin", "Janina [Nachname]"],
  ["Anschrift", "[Straße und Hausnummer], [Postleitzahl und Ort], Österreich"],
  ["E-Mail", "[E-Mail eintragen]"],
  ["Telefon", "[Telefon eintragen]"],
  ["Unternehmensgegenstand", "[falls zutreffend]"],
  ["UID-Nummer", "[falls vorhanden]"],
  ["Firmenbuch", "[falls vorhanden]"],
  ["Aufsichtsbehörde / Kammer", "[falls zutreffend]"],
  ["Berufsbezeichnung", "[falls zutreffend]"],
] as const;

export default function ImpressumPage() {
  return (
    <PastelPage>
      <article className="mx-auto max-w-3xl px-5 py-16 md:py-24">
        <p className="text-xs tracking-[0.18em] text-[var(--clay-deep)] uppercase">Platzhalter</p>
        <h1 className={`${pastelSerif} mt-3 text-5xl`}>Impressum</h1>
        <p className="mt-6 text-lg leading-8">
          Platzhalter für die Angaben nach § 5 ECG und § 25 MedienG. Bitte ersetzen, bevor die Seite öffentlich geht. Das ist keine Rechtsberatung.
        </p>
        <dl className="mt-10 space-y-6">
          {fields.map(([label, value]) => (
            <div key={label} className="border-t border-[var(--clay)]/25 pt-4">
              <dt className="text-sm tracking-[0.12em] text-[var(--clay-deep)] uppercase">{label}</dt>
              <dd className="mt-2 text-lg leading-7">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-10">
          <Link href="/datenschutz" className="text-[var(--clay-deep)] underline underline-offset-4">
            Datenschutz
          </Link>
        </p>
      </article>
    </PastelPage>
  );
}
