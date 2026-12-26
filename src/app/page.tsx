import Link from "next/link";
import { FeatureBlock } from "@/components/FeatureBlock";
import { HelpSection } from "@/components/HelpSection";
import { Hero } from "@/components/Hero";
import { NewsGrid } from "@/components/NewsCard";
import { QuickLinks } from "@/components/QuickLinks";
import { CardFan } from "@/components/Visuals";
import { SectionStar } from "@/components/SectionStar";
import { bankCards } from "@/content/particuliers";
import { latestArticles } from "@/content/actualites";
import { homeFeatures, newsSection } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Mobile: one night background, sections edge to edge. From lg: light grey band, white panels. */}
      <div className="bg-night lg:bg-tint lg:pt-2 lg:pb-12">
        {homeFeatures.map((f, i) => (
          <FeatureBlock key={f.id} feature={f} reverse={i % 2 === 1} visual={f.id === "cartes" ? <CardFan cards={bankCards} /> : undefined} />
        ))}
      </div>

      <HelpSection />

      <QuickLinks />

      <section aria-labelledby="actus-titre" className="relative isolate overflow-hidden border-t border-line py-12 sm:py-16 lg:py-20">
        <SectionStar className="max-sm:hidden sm:right-[40%]" />
        <div className="container-sb">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="actus-titre" className="h-sub">
              {newsSection.title}
            </h2>
            <Link href={newsSection.link.href} className="text-link inline-flex min-h-11 items-center">
              {newsSection.link.label}
            </Link>
          </div>
          <div className="mt-8 lg:mt-10">
            <NewsGrid articles={latestArticles(4)} />
          </div>
        </div>
      </section>
    </>
  );
}
