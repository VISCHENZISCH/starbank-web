import type { Metadata } from "next";
import { AlertBanner } from "@/components/AlertBanner";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { phishingTips, reportSteps, securiteHero } from "@/content/securite";

export const metadata: Metadata = { title: "Sécurité", description: securiteHero.text };

export default function SecuritePage() {
  return (
    <>
      <PageHero {...securiteHero} />
      <section aria-labelledby="conseils-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="conseils-titre" title={phishingTips.title} text={phishingTips.text} />
        <div className="mt-10">
          <FeatureGrid items={phishingTips.items} />
        </div>
      </section>
      <AlertBanner />
      <section id="signalement" aria-labelledby="signalement-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <div className="on-dark -mx-5 rounded-none sm:mx-0 grid gap-10 bg-sb-900 px-5 py-10 text-white sm:rounded-3xl sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14">
          <div>
            <h2 id="signalement-titre" className="text-3xl leading-tight font-semibold text-white sm:text-4xl">
              {reportSteps.title}
            </h2>
            <p className="mt-4 text-lg">{reportSteps.text}</p>
            <ol className="mt-8 space-y-6">
              {reportSteps.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white font-display font-semibold text-sb-900">{i + 1}</span>
                  <span>
                    <span className="block font-display text-lg font-semibold">{s.title}</span>
                    <span className="block text-sb-300">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="space-y-4 self-center">
            {reportSteps.contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="flex items-center gap-4 rounded-2xl bg-white p-5 text-sb-900 transition-colors hover:bg-sb-50">
                  <span className="flex size-12 items-center justify-center rounded-full bg-sb-50">
                    <Icon name={c.icon} className="size-6" />
                  </span>
                  <span>
                    <span className="block text-sm text-neutral-700">{c.label}</span>
                    <span className="block font-display text-xl font-semibold">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
