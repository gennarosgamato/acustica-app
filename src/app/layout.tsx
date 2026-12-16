import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyBar from "@/components/StickyBar";
import CookieBanner from "@/components/CookieBanner";
import JsonLd from "@/components/JsonLd";
import { orgJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/data";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#2f4029",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  appleWebApp: { capable: true, title: "Acustica", statusBarStyle: "default" },
  title: { default: `${SITE.name} — Comfort acustico per ristoranti, bar, uffici e hotel`, template: `%s | ${SITE.name}` },
  description:
    "Miglioriamo il comfort acustico di ristoranti, bar, uffici e hotel: rilievo fonometrico a 100 €, pannelli fonoassorbenti su misura, posa senza chiudere il locale.",
  openGraph: {
    title: `${SITE.name} — Comfort acustico per ristoranti, bar, uffici e hotel`,
    description: "Sale più silenziose, clienti che restano. Rilievo fonometrico a 100 €, scalati dal preventivo.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "it_IT",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className={`${fraunces.variable} ${inter.variable}`}>
        <a href="#contenuto" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-salvia-700 focus:px-4 focus:py-2 focus:text-white">
          Salta al contenuto
        </a>
        <JsonLd data={orgJsonLd} />
        <Header />
        <main id="contenuto" className="mx-auto min-h-[60vh] max-w-6xl px-4 pb-24 pt-8 md:pb-12">
          {children}
        </main>
        <Footer />
        <StickyBar />
        <CookieBanner />
      </body>
    </html>
  );
}
