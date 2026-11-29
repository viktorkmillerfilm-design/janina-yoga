import { PastelPage } from "@/components/pastel-chrome";
import { HomePage } from "@/components/home-page";

export const metadata = { title: "Yoga" };

export default function Page() {
  return <PastelPage><HomePage topic="yoga" /></PastelPage>;
}
