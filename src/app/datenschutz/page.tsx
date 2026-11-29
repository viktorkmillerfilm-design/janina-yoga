import type { Metadata } from "next";
import { PrivacyArticle } from "@/components/legal-copy";
import { PastelPage } from "@/components/pastel-chrome";

export const metadata: Metadata = {
  title: "Datenschutz",
};

export default function DatenschutzPage() {
  return (
    <PastelPage>
      <PrivacyArticle />
    </PastelPage>
  );
}
