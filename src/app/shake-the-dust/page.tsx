import { PastelPage } from "@/components/pastel-chrome";
import { HomePage } from "@/components/home-page";

export const metadata = { title: "Shake the Dust" };

export default function Page() {
  return <PastelPage><HomePage topic="shake-the-dust" /></PastelPage>;
}
