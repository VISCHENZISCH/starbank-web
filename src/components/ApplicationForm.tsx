import Link from "next/link";
import { applicationForm } from "@/content/carrieres";
import type { JobOffer } from "@/content/types";

export function ApplicationForm({ offers }: { offers: JobOffer[] }) {
  const f = applicationForm;
  return (
    <form action={f.action} method="post" encType="multipart/form-data" className="-mx-5 grid gap-4 border-y border-line bg-white px-5 py-6 sm:mx-0 sm:grid-cols-2 sm:rounded-md sm:border-0 sm:p-8 sm:ring-1 sm:ring-line">
      <label className="text-sm font-semibold text-ink">
        Nom complet
        <input name="nom" required autoComplete="name" className="field" />
      </label>
      <label className="text-sm font-semibold text-ink">
        E-mail
        <input name="email" type="email" required autoComplete="email" className="field" />
      </label>
      <label className="text-sm font-semibold text-ink sm:col-span-2">
        Offre
        <select name="offre" required defaultValue="" className="field">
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
          className="mt-1.5 block w-full rounded-sm bg-white p-2 text-sm text-neutral-700 ring-1 ring-neutral-300 file:mr-4 file:rounded-md file:border-0 file:bg-navy file:px-4 file:py-2 file:font-semibold file:text-white focus:ring-2 focus:ring-navy focus:outline-none user-invalid:ring-2 user-invalid:ring-danger"
        />
      </label>
      <div aria-hidden="true" className="hidden">
        <input name="site_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm text-ink sm:col-span-2">
        <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-navy" />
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
