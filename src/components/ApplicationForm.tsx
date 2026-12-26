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
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
    >
      <label className="text-[0.82rem] font-semibold tracking-[0.08em] text-neutral-600 uppercase">
        Nom complet
        <input name="nom" required autoComplete="name" className="field-line" />
      </label>
      <label className="text-[0.82rem] font-semibold tracking-[0.08em] text-neutral-600 uppercase">
        E-mail
        <input name="email" type="email" required autoComplete="email" className="field-line" />
      </label>
      <label className="text-[0.82rem] font-semibold tracking-[0.08em] text-neutral-600 uppercase sm:col-span-2">
        Offre
        <select name="offre" required defaultValue="" className="field-line">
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
        <label className="text-[0.82rem] font-semibold tracking-[0.08em] text-neutral-600 uppercase">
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
            className={`mt-1 flex min-h-12 cursor-pointer items-center gap-4 border-b py-2 font-normal tracking-normal normal-case transition-colors hover:border-navy peer-focus-visible:border-solid peer-focus-visible:border-navy peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-orange-deep ${error ? "border-solid border-danger" : "border-dashed border-neutral-500"}`}
          >
            <span className="rounded-sm bg-navy px-4 py-2 text-sm font-semibold text-white">{f.file.button}</span>
            <span className={`min-w-0 truncate text-sm ${fileName ? "text-ink" : "text-neutral-600"}`}>{fileName || f.file.empty}</span>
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
      <button type="submit" className="btn-primary sm:col-span-2 sm:justify-self-start sm:px-10">
        {f.submit}
      </button>
      <div role="status" className="sm:col-span-2 empty:hidden">
        {notSent ? <NotSentNotice notice={f.notSent} /> : null}
      </div>
    </form>
  );
}
