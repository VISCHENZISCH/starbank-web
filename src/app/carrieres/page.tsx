import type { Metadata } from "next";
import { ApplicationForm } from "@/components/ApplicationForm";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { applicationForm, careersHero, jobOffers } from "@/content/carrieres";

export const metadata: Metadata = { title: "Carrières", description: careersHero.text };

export default function CarrieresPage() {
  return (
    <>
      <PageHero {...careersHero} />
      <section aria-labelledby="offres-emploi-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="offres-emploi-titre" title="Nos offres d'emploi" />
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {jobOffers.map((o) => (
            <li key={o.slug} id={o.slug} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-sb-300 sm:p-7">
              <p className="flex flex-wrap gap-2 text-sm font-semibold text-sb-900">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-sb-50 px-2.5 py-1">
                  <Icon name="pin" className="size-4" />
                  {o.city}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-sb-50 px-2.5 py-1">
                  <Icon name="briefcase" className="size-4" />
                  {o.contract}
                </span>
              </p>
              <h3 className="mt-4 text-xl font-semibold">{o.title}</h3>
              <p className="mt-2 text-neutral-700">{o.summary}</p>
              <ul className="mt-4 space-y-2">
                {o.missions.map((m) => (
                  <li key={m} className="flex items-start gap-2 text-ink">
                    <Icon name="check" className="mt-1 size-4 shrink-0 text-sb-900" />
                    {m}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
      <section id="candidature" aria-labelledby="candidature-titre" className="bg-sb-50">
        <div className="container-sb grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr] lg:py-20">
          <SectionHeading id="candidature-titre" title={applicationForm.title} text={applicationForm.text} />
          <ApplicationForm offers={jobOffers} />
        </div>
      </section>
    </>
  );
}
