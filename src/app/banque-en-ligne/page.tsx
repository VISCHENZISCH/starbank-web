import type { Metadata } from "next";
import { FeatureBlock } from "@/components/FeatureBlock";
import { FeatureGrid } from "@/components/FeatureGrid";
import { OnlineBankingButton } from "@/components/OnlineBankingButton";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { loginSecurity, mobileApp, onlineHero, onlineServices } from "@/content/banque-en-ligne";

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

      <div className="bg-tint py-6 sm:py-10">
        <FeatureBlock feature={mobileApp} reverse />
      </div>

      <section aria-labelledby="securite-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="securite-titre" title={loginSecurity.title} text={loginSecurity.text} />
        <div className="mt-10">
          <FeatureGrid items={loginSecurity.items} columns={4} />
        </div>
      </section>
    </>
  );
}
