import Link from "next/link";
import { HelpSection } from "@/components/HelpSection";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { OfferCard } from "@/components/OfferCard";
import { OnlineBankingButton } from "@/components/OnlineBankingButton";
import { BalanceChart } from "@/components/Visuals";
import { latestArticles } from "@/content/actualites";
import {
  newsSection,
  offers,
  offersSection,
  onlineSection,
} from "@/content/home";

export default function HomePage() {
  const [lead, ...rest] = latestArticles(3);
  return (
    <>
      <Hero />

      <section aria-labelledby="offres-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="offres-titre" className="h-section title-rule">
            {offersSection.title}
          </h2>
          <div>
            <p className="max-w-[52ch] text-lg text-neutral-700">{offersSection.text}</p>
            <Link href={offersSection.link.href} className="text-link mt-4 inline-block">
              {offersSection.link.label}
            </Link>
          </div>
        </div>
        <ul className="mt-10 -mx-5 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
          {offers.map((o) => (
            <li key={o.id} className="w-[82%] shrink-0 snap-start sm:w-auto">
              <OfferCard offer={o} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="enligne-titre" className="container-sb grid items-center gap-12 pb-12 sm:pb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:pb-20">
        <BalanceChart data={onlineSection.chart} />
        <div>
          <h2 id="enligne-titre" className="h-section title-rule">
            {onlineSection.title}
          </h2>
          {onlineSection.paragraphs.map((p) => (
            <p key={p} className="mt-5 max-w-[52ch] text-lg text-neutral-700">
              {p}
            </p>
          ))}
          <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <OnlineBankingButton />
            <Link href={onlineSection.question.href} className="text-link">
              {onlineSection.question.label}
            </Link>
          </div>
        </div>
      </section>

      <HelpSection />

      <section aria-labelledby="actus-titre" className="border-t border-line py-12 sm:py-16 lg:py-20">
        <div className="container-sb">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="actus-titre" className="h-sub title-rule">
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
    </>
  );
}
