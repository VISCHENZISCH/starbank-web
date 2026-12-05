import Link from "next/link";
import { AlertBanner } from "@/components/AlertBanner";
import { CardPicker } from "@/components/CardPicker";
import { HelpSection } from "@/components/HelpSection";
import { Hero } from "@/components/Hero";
import { NewsCard } from "@/components/NewsCard";
import { OfferCard } from "@/components/OfferCard";
import { OnlineBankingButton } from "@/components/OnlineBankingButton";
import { BalanceChart, Constellation } from "@/components/Visuals";
import { latestArticles } from "@/content/actualites";
import { agencies } from "@/content/agences";
import {
  agenciesSection,
  bankCards,
  cardsSection,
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
      <AlertBanner />

      <section aria-labelledby="offres-titre" className="container-sb py-16 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="offres-titre" className="text-4xl leading-tight font-semibold sm:text-5xl">
            {offersSection.title}
          </h2>
          <div>
            <p className="max-w-[52ch] text-lg text-neutral-700">{offersSection.text}</p>
            <Link href={offersSection.link.href} className="text-link mt-4 inline-block">
              {offersSection.link.label}
            </Link>
          </div>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:items-stretch">
          {offers.map((o) => (
            <li key={o.id} className={o.featured ? "sm:col-span-2 lg:col-span-1" : ""}>
              <OfferCard offer={o} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cartes-titre" className="bg-sb-50 py-16 lg:py-24">
        <div className="container-sb">
          <div className="max-w-2xl">
            <h2 id="cartes-titre" className="text-4xl leading-tight font-semibold sm:text-5xl">
              {cardsSection.title}
            </h2>
            <p className="mt-5 text-lg text-neutral-700">{cardsSection.text}</p>
          </div>
          <div className="mt-14">
            <CardPicker cards={bankCards} cta={cardsSection.cta} />
          </div>
        </div>
      </section>

      <section aria-labelledby="enligne-titre" className="container-sb grid items-center gap-12 py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20 lg:py-24">
        <BalanceChart data={onlineSection.chart} />
        <div>
          <h2 id="enligne-titre" className="text-4xl leading-tight font-semibold sm:text-5xl">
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

      <section aria-labelledby="agences-titre" className="container-sb">
        <div className="grid gap-10 rounded-[2.5rem] bg-sb-50 p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14">
          <div>
            <h2 id="agences-titre" className="text-4xl leading-tight font-semibold sm:text-5xl">
              {agenciesSection.title}
            </h2>
            <p className="mt-5 max-w-[48ch] text-lg text-neutral-700">{agenciesSection.text}</p>
            <ul className="mt-10 divide-y divide-sb-300 border-y border-sb-300">
              {agencies.map((a) => (
                <li key={a.slug} className="grid gap-1 py-4 sm:grid-cols-[9.5rem_1fr_auto] sm:items-center sm:gap-6">
                  <p className="font-display text-lg font-semibold text-sb-900">{a.city}</p>
                  <p className="text-neutral-700">
                    {a.address}
                    <span className="block text-sm text-neutral-600">{a.hours}</span>
                  </p>
                  <p className="text-sm font-semibold text-sb-900">{a.atms} DAB</p>
                </li>
              ))}
            </ul>
            <Link href={agenciesSection.link.href} className="text-link mt-8 inline-block">
              {agenciesSection.link.label}
            </Link>
          </div>
          <div className="mx-auto w-full max-w-sm self-center">
            <Constellation agencies={agencies} />
          </div>
        </div>
      </section>

      <HelpSection />

      <section aria-labelledby="actus-titre" className="border-t border-neutral-200 py-16 lg:py-24">
        <div className="container-sb">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="actus-titre" className="text-4xl font-semibold sm:text-5xl">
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
