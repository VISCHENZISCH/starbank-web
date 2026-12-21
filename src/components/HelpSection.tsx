import { helpSection } from "@/content/home";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";

export function HelpSection() {
  return (
    <section aria-labelledby="aide-titre" className="container-sb py-12 sm:py-16 lg:py-24">
      <div className="on-dark -mx-5 rounded-none sm:mx-0 grid gap-10 overflow-hidden bg-navy px-5 py-10 text-white sm:rounded-lg sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:p-14">
        <div className="flex flex-col">
          <h2 id="aide-titre" className="h-section title-rule text-white">
            {helpSection.title}
          </h2>
          <p className="mt-5 max-w-md text-lg text-mist">{helpSection.text}</p>
          <ul className="mt-10 space-y-4 lg:mt-auto">
            {helpSection.channels.map((c) => (
              <li key={c.label}>
                <a href={c.href} className="group flex items-center gap-4">
                  <span className="flex size-12 items-center justify-center rounded-full bg-white text-navy">
                    <Icon name={c.icon} className="size-6" />
                  </span>
                  <span>
                    <span className="block text-sm text-mist">{c.label}</span>
                    <span className="amount block text-lg group-hover:underline">{c.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-mist">{helpSection.hours}</p>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
