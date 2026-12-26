"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { helpSection } from "@/content/home";
import { useHydrated } from "@/lib/useHydrated";
import { NotSentNotice } from "./NotSentNotice";

export function ContactForm() {
  const { form } = helpSection;
  const [notSent, setNotSent] = useState(false);
  const ready = useHydrated();

  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotSent(true);
  }

  return (
    <form onSubmit={onSubmit} onInput={() => setNotSent(false)} className="grid gap-x-8 gap-y-7 text-white [--focus:var(--color-orange)] sm:grid-cols-2">
      <label className="field-label text-mist">
        Nom complet
        <input name="nom" required autoComplete="name" className="field-dark" />
      </label>
      <label className="field-label text-mist">
        E-mail
        <input name="email" type="email" required autoComplete="email" className="field-dark" />
      </label>
      <label className="field-label text-mist sm:col-span-2">
        Sujet
        <select name="sujet" required defaultValue="" className="field-dark">
          <option value="" disabled>
            Choisissez un sujet
          </option>
          {form.subjects.map((s) => (
            <option key={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="field-label text-mist sm:col-span-2">
        Message
        <textarea name="message" required rows={4} className="field-dark resize-y py-3" />
      </label>
      <div aria-hidden="true" className="hidden">
        <input name="site_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-orange" />
        <span>
          {form.consent.before}
          <Link href={form.consent.href} className="font-semibold text-white underline decoration-orange decoration-dashed decoration-1 underline-offset-4 hover:text-orange">
            {form.consent.label}
          </Link>
        </span>
      </label>
      <button type="submit" disabled={!ready} className="btn-accent justify-self-start sm:col-span-2">
        {form.submit}
      </button>
      <div role="status" className="sm:col-span-2 empty:hidden">
        {notSent ? <NotSentNotice notice={form.notSent} /> : null}
      </div>
    </form>
  );
}
