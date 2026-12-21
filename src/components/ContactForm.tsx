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
    <form action={form.action} method="post" onSubmit={onSubmit} onInput={() => setNotSent(false)} className="grid gap-4 text-white [--focus:var(--color-gold)] [--icon-accent:var(--color-gold)] sm:grid-cols-2 lg:rounded-sm lg:bg-white lg:p-8 lg:text-ink lg:[--focus:var(--color-gold-deep)]">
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
        <input type="checkbox" name="consentement" required className="mt-0.5 size-5 accent-gold lg:accent-navy" />
        <span>
          {form.consent.before}
          <Link href={form.consent.href} className="font-semibold underline decoration-gold decoration-2 underline-offset-4 hover:text-gold lg:text-navy lg:hover:text-gold-deep">
            {form.consent.label}
          </Link>
        </span>
      </label>
      <button type="submit" className="btn mt-1 border-[1.5px] border-white text-white hover:bg-white hover:text-navy sm:col-span-2 lg:border-0 lg:bg-navy lg:hover:bg-[#15304f] lg:hover:text-white">
        {form.submit}
      </button>
      <div role="status" className="sm:col-span-2 empty:hidden">
        {notSent ? <NotSentNotice notice={form.notSent} /> : null}
      </div>
    </form>
  );
}
