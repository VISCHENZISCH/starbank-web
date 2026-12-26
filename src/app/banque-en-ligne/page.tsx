import type { Metadata } from "next";
import { CardControls } from "@/components/CardControls";
import { FeatureBlock } from "@/components/FeatureBlock";
import { FeatureGrid } from "@/components/FeatureGrid";
import { OnlineBankingButton } from "@/components/OnlineBankingButton";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionStar } from "@/components/SectionStar";
import { SectionWaves } from "@/components/Wave";
import { cardManagement, loginSecurity, mobileApp, onlineHero, onlineServices } from "@/content/banque-en-ligne";

export const metadata: Metadata = { title: "Banque en ligne", description: onlineHero.text };

export default function BanqueEnLignePage() {
  return (
    <>
      <PageHero {...onlineHero}>
        <OnlineBankingButton tone="accent" />
      </PageHero>

      <section aria-labelledby="services-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="services-titre" title={onlineServices.title} text={onlineServices.text} />
        <div className="mt-10">
          <FeatureGrid items={onlineServices.items} />
        </div>
      </section>

      <section id={cardManagement.id} aria-labelledby="carte-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionWaves />
        <div className="container-sb py-20 sm:py-24 lg:py-32">
          <SectionHeading id="carte-titre" title={cardManagement.title} text={cardManagement.text} />
          <div className="mt-10">
            <CardControls card={cardManagement.card} settings={cardManagement.settings} note={cardManagement.note} />
          </div>
        </div>
      </section>

      <div className="py-6 sm:py-10">
        <FeatureBlock feature={mobileApp} reverse />
      </div>

      <section aria-labelledby="securite-titre" className="relative isolate overflow-hidden bg-tint">
        <SectionStar />
        <SectionWaves />
        <div className="container-sb pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-32 lg:pb-20">
          <SectionHeading id="securite-titre" title={loginSecurity.title} text={loginSecurity.text} />
          <div className="mt-10">
            <FeatureGrid items={loginSecurity.items} columns={4} />
          </div>
        </div>
      </section>
    </>
  );
}
