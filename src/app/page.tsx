import Link from "next/link";
import { HelpSection } from "@/components/HelpSection";
import { Hero } from "@/components/Hero";
import { NewsList } from "@/components/NewsList";
import { QuickLinks } from "@/components/QuickLinks";
import { ServiceRow } from "@/components/ServiceRow";
import { CardFan } from "@/components/Visuals";
import { SectionStar } from "@/components/SectionStar";
import { bankCards } from "@/content/particuliers";
import { latestArticles } from "@/content/actualites";
import { homeServices, newsSection } from "@/content/home";

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="bg-tint py-8 sm:py-10 lg:py-14">
        <div className="container-sb space-y-8 lg:space-y-7">
          {homeServices.map((s) => (
            <ServiceRow
              key={s.id}
              service={s}
              visual={
                s.id === "cartes" ? (
                  <div className="absolute top-5 right-4 -z-20 w-[44%] sm:right-6">
                    <CardFan cards={bankCards} />
                  </div>
                ) : undefined
              }
            />
          ))}
        </div>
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
            <NewsList articles={latestArticles(4)} />
          </div>
        </div>
      </section>
    </>
  );
}
