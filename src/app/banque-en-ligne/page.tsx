import type { Metadata } from "next";
import { FeatureGrid } from "@/components/FeatureGrid";
import { Icon } from "@/components/Icon";
import { OnlineBankingButton } from "@/components/OnlineBankingButton";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { AccountPhone, LoginPhone } from "@/components/Visuals";
import { loginSecurity, mobileApp, onlineHero, onlineServices } from "@/content/banque-en-ligne";
import { demoBalance } from "@/content/home";

export const metadata: Metadata = { title: "Banque en ligne", description: onlineHero.text };

export default function BanqueEnLignePage() {
  return (
    <>
      <PageHero {...onlineHero}>
        <OnlineBankingButton />
      </PageHero>

      <section aria-labelledby="services-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="services-titre" title={onlineServices.title} text={onlineServices.text} />
        <div className="mt-10">
          <FeatureGrid items={onlineServices.items} />
        </div>
      </section>

      <section aria-labelledby="appli-titre" className="bg-sb-50">
        <div className="container-sb grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-20">
          <div>
            <SectionHeading id="appli-titre" title={mobileApp.title} text={mobileApp.text} />
            <ul className="mt-8 space-y-4">
              {mobileApp.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-lg text-ink">
                  <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sb-900 text-white">
                    <Icon name="check" className="size-4" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-neutral-600">{mobileApp.note}</p>
          </div>
          <div className="flex justify-center gap-6">
            <LoginPhone className="hidden sm:block" />
            <AccountPhone balance={demoBalance} />
          </div>
        </div>
      </section>

      <section aria-labelledby="securite-titre" className="container-sb py-12 sm:py-16 lg:py-20">
        <SectionHeading id="securite-titre" title={loginSecurity.title} text={loginSecurity.text} />
        <div className="mt-10">
          <FeatureGrid items={loginSecurity.items} columns={4} />
        </div>
      </section>
    </>
  );
}
