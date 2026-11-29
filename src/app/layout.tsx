import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Janina · Yoga, SesselYoga und Shake the Dust",
    template: "%s · Janina",
  },
  description:
    "Yoga, SesselYoga und Shake the Dust mit Janina. Hatha und Vinyasa seit 2013, und eine traumasensible SesselYoga-Schulung für den Sozialbereich.",
  openGraph: {
    locale: "de_AT",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
