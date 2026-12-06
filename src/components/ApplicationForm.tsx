import Link from "next/link";
import { applicationForm } from "@/content/carrieres";
import type { JobOffer } from "@/content/types";

const field =
  "mt-1.5 h-12 w-full rounded-lg bg-white px-4 text-ink ring-1 ring-neutral-300 placeholder:text-neutral-500 focus:ring-2 focus:ring-sb-500 focus:outline-none";

export function ApplicationForm({ offers }: { offers: JobOffer[] }) {
  const f = applicationForm;
  return (
    <form action={f.action} method="post" encType="multipart/form-data" className="-mx-5 grid gap-4 border-y border-sb-300 bg-white px-5 py-6 sm:mx-0 sm:grid-cols-2 sm:rounded-2xl sm:border-0 sm:p-8 sm:ring-1 sm:ring-sb-300">
      <label className="text-sm font-semibold text-ink">
        Nom complet
        <input name="nom" required autoComplete="name" className={field} />
      </label>
      <label className="text-sm font-semibold text-ink">
        E-mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <label className="text-sm font-semibold text-ink sm:col-span-2">
        Offre
        <select name="offre" required defaultValue="" className={field}>
          <option value="" disabled>
            Choisissez une offre
          </option>
          {offers.map((o) => (
            <option key={o.slug} value={o.slug}>
              {o.title}, {o.city}
            </option>
          ))}
          <option value="spontanee">{f.spontaneous}</option>
        </select>
      </label>
      <label className="text-sm font-semibold text-ink sm:col-span-2">
        CV au format PDF, 2 Mo maximum
        <input
          name="cv"
          type="file"
          required
          accept=".pdf,application/pdf"
          className="mt-1.5 block w-full rounded-lg bg-white p-2 text-sm text-neutral-700 ring-1 ring-neutral-300 file:mr-4 file:rounded-md file:border-0 file:bg-sb-900 file:px-4 file:py-2 file:font-semibold file:text-white focus:ring-2 focus:ring-sb-500 focus:outline-none"
        />
      </label>
      <div aria-hidden="true" className="hidden">
        <input name="site_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm text-ink sm:col-span-2">
        <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-sb-900" />
        <span>
          {f.consent.before}
          <Link href={f.consent.href} className="text-link font-normal">
            {f.consent.label}
          </Link>
        </span>
      </label>
      <button type="submit" className="btn-primary sm:col-span-2">
        {f.submit}
      </button>
    </form>
  );
}
