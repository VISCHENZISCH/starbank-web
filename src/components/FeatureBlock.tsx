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
 * Below lg the panel sits on the photo itself: dark gradient, white text, a text link.
 * Every block on a page shares this one layout, so the page reads as a calm, even sequence.
 */
export function FeatureBlock({ feature: f, reverse = false }: { feature: Feature; reverse?: boolean }) {
  return (
    <section id={f.id} aria-labelledby={`${f.id}-titre`} className="container-sb py-2.5 sm:py-4 lg:py-12">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center lg:grid-cols-12">
        <div className={`col-start-1 row-start-1 self-stretch overflow-hidden lg:col-span-8 lg:self-auto ${reverse ? "lg:col-start-5" : "lg:col-start-1"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src={f.image} alt="" loading="lazy" className="size-full object-cover lg:aspect-[16/10] lg:h-auto" />
        </div>
        <div
          className={`on-dark relative z-10 col-start-1 row-start-1 flex min-h-[25rem] flex-col justify-end bg-linear-to-t from-night via-night/85 via-60% to-night/15 p-7 text-white sm:min-h-[28rem] sm:p-10 lg:block lg:min-h-0 lg:bg-none lg:bg-white lg:text-ink lg:shadow-lift lg:[--focus:var(--color-gold-deep)] lg:col-span-5 ${
            reverse ? "lg:col-start-1" : "lg:col-start-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-[0.06em] text-gold uppercase lg:text-gold-deep">{f.eyebrow}</p>
          <h2 id={`${f.id}-titre`} className="mt-3 h-sub text-white lg:text-navy">
            {f.title}
          </h2>
          <p className="mt-4 text-white/90 lg:text-neutral-700">{f.text}</p>
          {f.figure ? (
            <p className="mt-6 hidden border-t border-line pt-5 lg:block">
              <span className="amount block text-2xl text-navy">{f.figure.value}</span>
              <span className="text-sm text-neutral-600">{f.figure.label}</span>
            </p>
          ) : null}
          {f.points ? (
            <ul className="mt-6 hidden space-y-3 border-t border-line pt-5 lg:block">
              {f.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-ink">
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-gold-deep" />
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
          {f.cta ? (
            <>
              <Link href={f.cta.href} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold tracking-[0.08em] text-white uppercase underline decoration-gold decoration-dashed decoration-1 underline-offset-4 hover:text-gold lg:hidden">
                {f.cta.label}
              </Link>
              <Link href={f.cta.href} className="btn-primary mt-7 hidden text-center whitespace-normal lg:inline-flex">
                {f.cta.label}
              </Link>
            </>
          ) : null}
          {f.note ? <p className="mt-5 hidden text-sm text-neutral-600 lg:block">{f.note}</p> : null}
        </div>
      </div>
    </section>
  );
}
