import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

const themeBoot = `try{var s=localStorage.getItem("janina-theme");var dark=window.matchMedia("(prefers-color-scheme: dark)").matches;var t=s==="day"||s==="evening"?s:(dark?"evening":"day");document.documentElement.dataset.theme=t;if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("motion-ok");}}catch(e){}`;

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
      <body className="min-h-full">
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBoot}
        </Script>
        {children}
      </body>
    </html>
  );
}
