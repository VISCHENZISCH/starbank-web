import { helpSection } from "@/content/home";
import { ContactForm } from "./ContactForm";
import { ContactRing } from "./ContactRing";

/** `ring={false}` where the page already shows the contact ring and details (Contact). */
export function HelpSection({ ring = true }: { ring?: boolean }) {
  return (
    <section aria-labelledby="aide-titre" className="container-sb py-12 sm:py-16 lg:py-24">
      {/* Mobile: title, form, then the contact ring. From lg: title and ring left, form right. */}
      <div className="on-dark -mx-5 grid gap-12 overflow-hidden bg-night px-5 py-12 text-white sm:mx-0 sm:rounded-lg sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0 lg:p-14">
        <div>
          <h2 id="aide-titre" className="h-section text-white">
            {helpSection.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-mist">{helpSection.text}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>

        {ring ? (
          <div className="lg:pt-14">
            <ContactRing size="md" faqHref="/contact#faq" className="justify-center lg:justify-start lg:pl-6" />
            <p className="mt-12 text-center text-sm text-mist lg:text-left">{helpSection.hours}</p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
