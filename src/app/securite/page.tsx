import type { Metadata } from "next";
import { AlertBanner } from "@/components/AlertBanner";
import { CardAnatomy } from "@/components/CardAnatomy";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { cardSecrets, phishingTips, reportSteps, securiteHero } from "@/content/securite";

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
      <section id={cardSecrets.id} aria-labelledby="carte-titre">
        <div className="container-sb py-12 sm:py-16 lg:py-20">
          <SectionHeading id="carte-titre" title={cardSecrets.title} text={cardSecrets.text} />
          <div className="mt-10">
            <CardAnatomy card={cardSecrets.card} items={cardSecrets.items} />
          </div>
        </div>
      </section>
      <section id="signalement" aria-labelledby="signalement-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <div className="on-dark -mx-5 rounded-none sm:mx-0 grid gap-10 bg-night px-5 py-10 text-white sm:rounded-lg sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14 [&>*]:min-w-0">
          <div>
            <h2 id="signalement-titre" className="h-sub text-white">
              {reportSteps.title}
            </h2>
            <p className="mt-4 text-lg text-mist">{reportSteps.text}</p>
            <ol className="mt-8 space-y-6">
              {reportSteps.steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gold font-semibold text-night">{i + 1}</span>
                  <span>
                    <span className="block font-display text-lg font-semibold">{s.title}</span>
                    <span className="block text-mist">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="space-y-4 self-center">
            {reportSteps.contacts.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="flex items-center gap-3 rounded-sm bg-white p-4 text-navy sm:gap-4 sm:p-5 transition-colors hover:bg-ivory [--focus:var(--color-gold)] [--icon-accent:var(--color-gold)]">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tint">
                    <Icon name={c.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-neutral-700">{c.label}</span>
                    <span className={`amount block text-lg sm:text-xl ${c.icon === "mail" ? "[overflow-wrap:anywhere]" : "whitespace-nowrap"}`}>
                      {/* On narrow screens the address wraps before the @, not in the middle of a word. */}
                      {c.icon === "mail" ? (
                        <>
                          {c.value.split("@")[0]}
                          <wbr />@{c.value.split("@")[1]}
                        </>
                      ) : (
                        c.value
                      )}
                    </span>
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
