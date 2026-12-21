import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import { ChatButton } from "@/components/ChatButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { site } from "@/content/site";
import "@/styles/globals.css";

/* Sora: logo and headings. Inter: body text, interface and amounts (tabular figures). Both are variable fonts. */
const heading = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${site.name}, ${site.tagline.toLowerCase()}`, template: `%s | ${site.name}` },
  description: "StarBank, banque fictive au Bénin : comptes, cartes, crédits, banque en ligne et agences. Site de démonstration du labo Star Lab.",
};

export const viewport: Viewport = {
  themeColor: "#07182B",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${heading.variable} ${body.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <Header />
        <main id="contenu" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <ChatButton />
      </body>
    </html>
  );
}
