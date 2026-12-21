import Link from "next/link";
import { FeatureBlock } from "@/components/FeatureBlock";
import { HelpSection } from "@/components/HelpSection";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { QuickLinks } from "@/components/QuickLinks";
import { CardFan } from "@/components/Visuals";
import { Watermark } from "@/components/Watermark";
import { bankCards } from "@/content/particuliers";
import { latestArticles } from "@/content/actualites";
import { homeFeatures, newsSection } from "@/content/home";

export default function HomePage() {
  const [lead, ...rest] = latestArticles(3);
  return (
    <>
      <Hero />

      {/* Light grey band, white panels: the same block for every offer, side alternating. */}
      <div className="bg-tint pt-3 pb-8 sm:pt-4 sm:pb-10 lg:pt-2 lg:pb-12">
        {homeFeatures.map((f, i) => (
          <FeatureBlock key={f.id} feature={f} reverse={i % 2 === 1} visual={f.id === "cartes" ? <CardFan cards={bankCards} /> : undefined} />
        ))}
      </div>

      {/* White part of the page: the StarBank star as a watermark, cut by the right then the left edge. */}
      <div className="relative isolate overflow-hidden">
        <Watermark className="absolute top-[4%] -right-28 -z-10 w-72 sm:-right-40 sm:w-[28rem] lg:top-[6%] lg:-right-56 lg:w-[38rem]" />
        <Watermark className="absolute bottom-[6%] -left-32 -z-10 w-80 sm:-left-44 sm:w-[30rem] lg:-left-60 lg:w-[40rem]" />

        <HelpSection />

        <QuickLinks />

        <section aria-labelledby="actus-titre" className="border-t border-line py-12 sm:py-16 lg:py-20">
          <div className="container-sb">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="actus-titre" className="h-sub">
                {newsSection.title}
              </h2>
              <Link href={newsSection.link.href} className="text-link">
                {newsSection.link.label}
              </Link>
            </div>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              {lead ? <NewsCard article={lead} featured /> : null}
              <ul className="flex flex-col gap-8 lg:justify-center">
                {rest.map((a) => (
                  <li key={a.slug}>
                    <NewsCard article={a} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
