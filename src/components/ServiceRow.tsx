import Link from "next/link";
import type { ReactNode } from "react";
import type { NavLink } from "@/content/types";

export type Service = {
  id: string;
  lead: string;
  leadLink: NavLink;
  title: string;
  text: string;
  figure?: { value: string; label: string };
  cta: NavLink;
  image?: string;
  /** Point de la photo à garder visible (object-position). */
  focus?: string;
};

/** Une photo avec une phrase et un lien, puis une carte blanche séparée, de même hauteur. */
export function ServiceRow({ service: s, visual }: { service: Service; visual?: ReactNode }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-titre`} className="grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-7">
      <div className="on-dark relative isolate flex min-h-[19rem] flex-col justify-end overflow-hidden bg-night p-6 text-white sm:min-h-[22rem] sm:p-8">
        {visual ?? <img src={s.image} alt="" loading="lazy" style={{ objectPosition: s.focus }} className="absolute inset-0 -z-20 size-full object-cover" />}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/60 via-50% to-night/10" />
        <p className="max-w-[30ch] font-display text-[1.41rem] leading-snug font-semibold text-balance sm:text-[1.7rem]">{s.lead}</p>
        <Link
          href={s.leadLink.href}
          className="group mt-4 block text-sm font-semibold tracking-[0.06em] uppercase hover:text-orange"
        >
          <span className="flex min-h-11 items-center">{s.leadLink.label}</span>
          <span aria-hidden="true" className="long-dashes block text-white/70 transition-colors group-hover:text-orange" />
        </Link>
      </div>
      <div className="flex flex-col items-start justify-center bg-white p-6 sm:p-8 lg:px-9">
        <h2 id={`${s.id}-titre`} className="h-sub text-orange-deep">
          {s.title}
        </h2>
        <p className="mt-3 text-neutral-700">{s.text}</p>
        <span aria-hidden="true" className="long-dashes mt-5 block w-full text-neutral-500" />
        {s.figure ? (
          <p className="mt-4">
            <span className="amount block text-2xl text-navy">{s.figure.value}</span>
            <span className="text-sm text-neutral-600">{s.figure.label}</span>
          </p>
        ) : null}
        <Link href={s.cta.href} className="btn-primary mt-6 text-center whitespace-normal">
          {s.cta.label}
        </Link>
      </div>
    </section>
  );
}
