import Link from "next/link";
import { helpSection } from "@/content/home";
import { Icon } from "./Icon";

export function HelpSection() {
  const { form } = helpSection;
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

        <form action={form.action} method="post" className="grid gap-4 rounded-sm bg-white p-5 text-ink [--focus:var(--color-orange-deep)] [--icon-accent:var(--color-orange)] sm:grid-cols-2 sm:p-8">
          <label className="text-sm font-semibold">
            Nom complet
            <input name="nom" required autoComplete="name" className="field" />
          </label>
          <label className="text-sm font-semibold">
            E-mail
            <input name="email" type="email" required autoComplete="email" className="field" />
          </label>
          <label className="text-sm font-semibold sm:col-span-2">
            Sujet
            <select name="sujet" required defaultValue="" className="field">
              <option value="" disabled>
                Choisissez un sujet
              </option>
              {form.subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold sm:col-span-2">
            Message
            <textarea name="message" required rows={4} className="field py-3" />
          </label>
          <div aria-hidden="true" className="hidden">
            <input name="site_web" tabIndex={-1} autoComplete="off" />
          </div>
          <label className="flex items-start gap-3 text-sm sm:col-span-2">
            <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-navy" />
            <span>
              {form.consent.before}
              <Link href={form.consent.href} className="text-link font-normal">
                {form.consent.label}
              </Link>
            </span>
          </label>
          <button type="submit" className="btn-primary sm:col-span-2">
            {form.submit}
          </button>
        </form>
      </div>
    </section>
  );
}
