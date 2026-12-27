import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { site } from "@/lib/site";
import "./globals.css";

/* Deux polices variables (sous-ensemble latin, licence OFL), auto-hébergées via next/font :
   Inter Tight pour les titres, Inter pour le texte. Aucun appel à Google Fonts, ni au build ni chez le visiteur. */
const interTight = localFont({
  src: "./fonts/inter-tight-latin.woff2",
  weight: "100 900",
  variable: "--font-inter-tight",
  display: "swap",
});
const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Création de site et référencement local à ${site.ville} · ${site.name}`,
    template: `%s · ${site.name}`,
  },
  description:
    "Je conçois des sites pour artisans, commerçants et indépendants, puis je m'occupe de votre place sur Google, chaque mois. Basé à Angers, à distance partout en France.",
  openGraph: {
    locale: "fr_FR",
    type: "website",
    siteName: site.name,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${interTight.variable} ${inter.variable}`}>
      <body className="min-h-dvh flex flex-col">
        {/* Sans JavaScript, rien ne reste masqué en attente d'une apparition. */}
        <noscript>
          <style>{".apparait,.apparait.echelonne>*{opacity:1;transform:none}"}</style>
        </noscript>
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
