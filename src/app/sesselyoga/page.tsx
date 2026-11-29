import { PastelPage } from "@/components/pastel-chrome";
import { HomePage } from "@/components/home-page";

export const metadata = { title: "SesselYoga im Sozialbereich" };

export default function Page() {
  return <PastelPage><HomePage topic="sesselyoga" /></PastelPage>;
}
