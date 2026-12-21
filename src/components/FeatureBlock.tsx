import Link from "next/link";
import type { NavLink } from "@/content/types";
import { Icon } from "./Icon";

export type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  /** One key figure, e.g. "1 500 FCFA" + "par mois, tout compris". */
  figure?: { value: string; label: string };
  /** Short checklist under the text. */
  points?: string[];
  /** Small print under the button. */
  note?: string;
  cta?: NavLink;
  /** Decorative photo, landscape ~1400×1000. */
  image: string;
};

/**
 * Large photo with a white panel overlapping it (side alternates with `reverse`).
 * Every block on a page shares this one layout, so the page reads as a calm, even sequence.
 */
export function FeatureBlock({ feature: f, reverse = false }: { feature: Feature; reverse?: boolean }) {
  return (
    <section id={f.id} aria-labelledby={`${f.id}-titre`} className="container-sb py-8 sm:py-10 lg:py-12">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center lg:grid-cols-12">
        <div className={`row-start-1 overflow-hidden lg:col-span-8 ${reverse ? "lg:col-start-5" : "lg:col-start-1"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src={f.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover sm:aspect-[16/9] lg:aspect-[16/10]" />
        </div>
        <div
          className={`relative z-10 mx-4 -mt-12 bg-white p-7 shadow-lift sm:mx-10 sm:-mt-16 sm:p-10 lg:row-start-1 lg:mx-0 lg:mt-0 lg:col-span-5 ${
            reverse ? "lg:col-start-1" : "lg:col-start-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-[0.06em] text-gold-deep uppercase">{f.eyebrow}</p>
          <h2 id={`${f.id}-titre`} className="mt-3 h-sub">
            {f.title}
          </h2>
          <p className="mt-4 text-neutral-700">{f.text}</p>
          {f.figure ? (
            <p className="mt-6 border-t border-line pt-5">
              <span className="amount block text-2xl text-navy">{f.figure.value}</span>
              <span className="text-sm text-neutral-600">{f.figure.label}</span>
            </p>
          ) : null}
          {f.points ? (
            <ul className="mt-6 space-y-3 border-t border-line pt-5">
              {f.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-gold-deep" />
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
          {f.cta ? (
            <Link href={f.cta.href} className="btn-primary mt-7 text-center whitespace-normal">
              {f.cta.label}
            </Link>
          ) : null}
          {f.note ? <p className="mt-5 text-sm text-neutral-600">{f.note}</p> : null}
        </div>
      </div>
    </section>
  );
}
