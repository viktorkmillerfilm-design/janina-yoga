import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { PastelPage } from "@/components/pastel-chrome";

export const metadata: Metadata = {
  title: { absolute: "Janina · Yoga, SesselYoga und Shake the Dust" },
  description:
    "Yoga, SesselYoga und Shake the Dust mit Janina. Hatha und Vinyasa seit 2013, und eine traumasensible SesselYoga-Schulung für den Sozialbereich.",
};

export default function Page() {
  return (
    <PastelPage>
      <HomePage />
    </PastelPage>
  );
}
