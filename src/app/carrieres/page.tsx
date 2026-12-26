import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionStar } from "@/components/SectionStar";
import { SectionWaves } from "@/components/Wave";
import { applicationForm, careersHero, jobOffers } from "@/content/carrieres";

export const metadata: Metadata = { title: "Carrières", description: careersHero.text };

export default function CarrieresPage() {
  return (
    <>
      <PageHero {...careersHero} />
      <section aria-labelledby="offres-emploi-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="offres-emploi-titre" title="Nos offres d'emploi" />
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {jobOffers.map((o) => (
            <li key={o.slug} id={o.slug} className="grid gap-4 py-7 lg:grid-cols-[1fr_1.2fr] lg:gap-0 lg:py-0">
              <div className="lg:py-7 lg:pr-10">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-neutral-600">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="pin" className="size-4" />
                    {o.city}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="briefcase" className="size-4" />
                    {o.contract}
                  </span>
                </p>
                <h3 className="mt-2 text-xl font-semibold">{o.title}</h3>
                <p className="mt-2 text-neutral-700">{o.summary}</p>
                <a href="#candidature" className="text-link mt-1 inline-flex min-h-11 items-center text-[0.94rem] sm:mt-2 sm:text-sm">
                  Postuler à cette offre
                </a>
              </div>
              <ul className="space-y-2 lg:border-l lg:border-line lg:py-14 lg:pl-10">
                {o.missions.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-ink">
                    <Icon name="check" className="mt-1 size-4 shrink-0 text-navy" />
                    {m}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <section id="candidature" aria-labelledby="candidature-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionStar />
        <SectionWaves />
        <div className="container-sb grid gap-10 pt-20 pb-16 sm:pt-24 lg:grid-cols-[1fr_1.4fr] lg:pt-32 lg:pb-20">
          <SectionHeading id="candidature-titre" title={applicationForm.title} text={applicationForm.text} />
          <ApplicationForm offers={jobOffers} />
        </div>
      </section>
    </>
  );
}
