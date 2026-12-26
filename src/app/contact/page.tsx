import type { Metadata } from "next";
import { ContactOrbit } from "@/components/ContactOrbit";
import { Faq } from "@/components/Faq";
import { HelpSection } from "@/components/HelpSection";
import { SectionHeading } from "@/components/SectionHeading";
import { SectionStar } from "@/components/SectionStar";
import { contactHero, faq } from "@/content/contact";

export const metadata: Metadata = { title: "Contact", description: contactHero.text };

export default function ContactPage() {
  return (
    <>
      <ContactOrbit />
      <HelpSection ring={false} />
      <section id={faq.id} aria-labelledby="faq-titre" className="relative isolate overflow-hidden">
        <SectionStar place="side" />
        <div className="container-sb py-16 lg:py-24">
          <SectionHeading id="faq-titre" title={faq.title} />
          <div className="mt-8 max-w-4xl">
            <Faq items={faq.items} />
          </div>
        </div>
      </section>
    </>
  );
}
