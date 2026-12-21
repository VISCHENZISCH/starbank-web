import type { Metadata, Viewport } from "next";
import { Figtree, Sora, Unbounded } from "next/font/google";
import { ChatButton } from "@/components/ChatButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal, revealBootScript } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/content/site";
import "@/styles/globals.css";

/* Unbounded: the StarBank wordmark only. Sora: headings. Figtree: body text, interface and amounts (tabular figures). */
const logo = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Figtree({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.tagline.toLowerCase()}`, template: `%s | ${site.name}` },
  description: "StarBank, banque fictive au Bénin : comptes, cartes, crédits, banque en ligne et agences. Plateforme conçue pour le laboratoire Star Lab.",
};

export const viewport: Viewport = {
  themeColor: "#07182B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${logo.variable} ${heading.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint so revealed sections never flash (see components/Reveal.tsx). */}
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
