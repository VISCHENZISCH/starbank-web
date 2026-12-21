"use client";

import Link from "next/link";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { applicationForm } from "@/content/carrieres";
import type { JobOffer } from "@/content/types";
import { Icon } from "./Icon";
import { NotSentNotice } from "./NotSentNotice";

function fileError(file: File | undefined) {
  const { errors, maxBytes } = applicationForm.file;
  if (!file) return "";
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) return errors.type;
  if (file.size > maxBytes) return errors.size;
  return "";
}

export function ApplicationForm({ offers }: { offers: JobOffer[] }) {
  const f = applicationForm;
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [notSent, setNotSent] = useState(false);

  function onFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    const message = fileError(file);
    e.target.setCustomValidity(message);
    setFileName(file?.name ?? "");
    setError(message);
    setNotSent(false);
  }

  // Online sending is not available yet (static site): say so instead of posting into the void.
  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotSent(true);
  }

  return (
    <form
      action={f.action}
      method="post"
      encType="multipart/form-data"
      onSubmit={onSubmit}
      className="-mx-5 grid gap-4 border-y border-line bg-white px-5 py-6 sm:mx-0 sm:grid-cols-2 sm:rounded-md sm:border-0 sm:p-8 sm:ring-1 sm:ring-line"
    >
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
      <div className="sm:col-span-2">
        <label className="text-sm font-semibold text-ink">
          {f.file.label}
          <input
            name="cv"
            type="file"
            required
            accept=".pdf,application/pdf"
            onChange={onFileChange}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "cv-erreur" : undefined}
            className="peer sr-only"
          />
          <span
            className={`mt-1.5 flex min-h-12 cursor-pointer items-center gap-4 rounded-sm bg-white p-2 font-normal ring-1 transition-shadow hover:ring-neutral-500 peer-focus-visible:ring-2 peer-focus-visible:ring-navy ${error ? "ring-2 ring-danger" : "ring-neutral-300"}`}
          >
            <span className="rounded-sm bg-navy px-4 py-2 text-sm font-semibold text-white">{f.file.button}</span>
            <span className={`min-w-0 truncate text-sm ${fileName ? "text-ink" : "text-neutral-500"}`}>{fileName || f.file.empty}</span>
          </span>
        </label>
        {error ? (
          <p id="cv-erreur" className="mt-2 flex items-start gap-2 text-sm text-danger">
            <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
            {error}
          </p>
        ) : null}
      </div>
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
      <div role="status" className="sm:col-span-2 empty:hidden">
        {notSent ? <NotSentNotice notice={f.notSent} /> : null}
      </div>
    </form>
  );
}
