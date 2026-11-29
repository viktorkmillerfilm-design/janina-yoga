import { PastelPage } from "@/components/pastel-chrome";
import { HomePage } from "@/components/home-page";

export const metadata = { title: "Mandala" };

export default function Page() {
  return <PastelPage><HomePage topic="mandala" /></PastelPage>;
}
