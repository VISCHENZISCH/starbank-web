"use client";

import Link from "next/link";
import { useState, type SubmitEvent } from "react";
import { helpSection } from "@/content/home";
import { NotSentNotice } from "./NotSentNotice";

export function ContactForm() {
  const { form } = helpSection;
  const [notSent, setNotSent] = useState(false);

  // Online sending is not available yet (static site): say so instead of posting into the void.
  function onSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setNotSent(true);
  }

  return (
    <form action={form.action} method="post" onSubmit={onSubmit} onInput={() => setNotSent(false)} className="grid gap-x-8 gap-y-7 text-white [--focus:var(--color-gold)] [--icon-accent:var(--color-gold)] sm:grid-cols-2">
      <label className="text-xs font-semibold tracking-[0.1em] text-mist uppercase">
        Nom complet
        <input name="nom" required autoComplete="name" className="field-dark" />
      </label>
      <label className="text-xs font-semibold tracking-[0.1em] text-mist uppercase">
        E-mail
        <input name="email" type="email" required autoComplete="email" className="field-dark" />
      </label>
      <label className="text-xs font-semibold tracking-[0.1em] text-mist uppercase sm:col-span-2">
        Sujet
        <select name="sujet" required defaultValue="" className="field-dark">
          <option value="" disabled className="text-ink">
            Choisissez un sujet
          </option>
          {form.subjects.map((s) => (
            <option key={s} className="text-ink">
              {s}
            </option>
          ))}
        </select>
      </label>
      <label className="text-xs font-semibold tracking-[0.1em] text-mist uppercase sm:col-span-2">
        Message
        <textarea name="message" required rows={4} className="field-dark resize-y py-3" />
      </label>
      <div aria-hidden="true" className="hidden">
        <input name="site_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex items-start gap-3 text-sm sm:col-span-2">
        <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-gold" />
        <span>
          {form.consent.before}
          <Link href={form.consent.href} className="font-semibold text-white underline decoration-gold decoration-dashed decoration-1 underline-offset-4 hover:text-gold">
            {form.consent.label}
          </Link>
        </span>
      </label>
      <button type="submit" className="btn-accent sm:col-span-2 sm:justify-self-start sm:px-10">
        {form.submit}
      </button>
      <div role="status" className="sm:col-span-2 empty:hidden">
        {notSent ? <NotSentNotice notice={form.notSent} /> : null}
      </div>
    </form>
  );
}
