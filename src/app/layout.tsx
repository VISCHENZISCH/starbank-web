import type { Metadata, Viewport } from "next";
import { Commissioner, Encode_Sans, Roboto } from "next/font/google";
import { ChatButton } from "@/components/ChatButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal, revealBootScript } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import "@/styles/globals.css";

const heading = Encode_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Roboto({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const menu = Commissioner({
  variable: "--font-menu",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.tagline.toLowerCase()}`, template: `%s | ${site.name}` },
  description: "StarBank, banque fictive au Bénin : comptes, cartes, crédits, banque en ligne et agences. Plateforme conçue pour le laboratoire Star Lab.",
  // Aperçu des liens partagés : le titre et la description viennent de chaque page, l'image de opengraph-image.png.
  openGraph: { type: "website", siteName: site.name, locale: "fr_FR" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#07182B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${heading.variable} ${body.variable} ${menu.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="contenu" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <ChatButton />
        <SmoothScroll />
        <Reveal />
      </body>
    </html>
  );
}
