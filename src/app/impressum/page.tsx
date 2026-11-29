import type { Metadata } from "next";
import { ImpressumArticle } from "@/components/legal-copy";
import { PastelPage } from "@/components/pastel-chrome";

export const metadata: Metadata = {
  title: "Impressum",
};

export default function ImpressumPage() {
  return (
    <PastelPage>
      <ImpressumArticle />
    </PastelPage>
  );
}
