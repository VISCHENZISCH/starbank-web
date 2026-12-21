import { helpSection } from "@/content/home";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";

export function HelpSection() {
  return (
    <section aria-labelledby="aide-titre" className="container-sb py-12 sm:py-16 lg:py-24">
      {/* Mobile: title, form, then the channels. From lg: title and channels left, form right. */}
      <div className="on-dark -mx-5 grid gap-10 overflow-hidden bg-navy px-5 py-10 text-white sm:mx-0 sm:rounded-lg sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-0 lg:p-14">
        <div>
          <h2 id="aide-titre" className="h-section text-white">
            {helpSection.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-mist">{helpSection.text}</p>
        </div>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>

        <div className="flex flex-col lg:pt-10">
          <ul className="space-y-4 lg:mt-auto">
            {helpSection.channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="group flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-navy">
                    <Icon name={c.icon} className="size-6" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm text-mist">{c.label}</span>
                    <span className="amount block text-lg break-all group-hover:underline">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mist">{helpSection.hours}</p>
        </div>
      </div>
    </section>
  );
}
