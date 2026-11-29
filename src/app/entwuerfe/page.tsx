import type { Metadata } from "next";
import Link from "next/link";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { Mandala } from "@/components/mandala";
import { directions } from "@/lib/content";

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
  title: { absolute: "Entwürfe · Janina" },
};

export default function Home() {
  return (
    <div className={`${sans.className} min-h-screen bg-[#efeae2] text-[#241e1a]`}>
      <main className="mx-auto max-w-3xl px-6 py-16 md:py-24">
        <Mandala className="mb-8 h-14 w-14 text-[#8c5840]" />
        <p className="text-sm tracking-[0.18em] uppercase text-[#6b5c50]">
          Frühere Entwürfe
        </p>
        <h1 className={`${serif.className} mt-4 text-5xl leading-none md:text-6xl`}>
          Fünf Richtungen
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-[#4e433b]">
          Richtung 5 ist die Startseite. Die anderen Entwürfe bleiben hier,
          falls du noch einmal vergleichen möchtest.
        </p>
        <p className="mt-4">
          <Link href="/" className="text-[#8c5840] underline underline-offset-4">
            Zur Seite
          </Link>
        </p>
        <div className="mt-14">
          {directions.map((direction) => (
            <Link
              key={direction.href}
              href={direction.href}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-x-6 gap-y-1 border-t border-[#241e1a]/15 py-7 md:grid-cols-[auto_1fr_auto]"
            >
              <span className="text-sm tracking-[0.14em] text-[#8c5840]">
                {direction.number}
              </span>
              <span>
                <span className={`${serif.className} block text-3xl leading-none md:text-4xl`}>
                  {direction.title}
                </span>
                <span className="mt-2 block max-w-md text-base leading-6 text-[#5c5148]">
                  {direction.text}
                </span>
              </span>
              <span className="col-start-2 text-sm underline decoration-[#8c5840]/40 underline-offset-4 group-hover:decoration-[#8c5840] md:col-start-auto">
                Ansehen
              </span>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
