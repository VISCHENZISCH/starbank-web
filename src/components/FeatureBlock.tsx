import Link from "next/link";
import type { ReactNode } from "react";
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
  /** Decorative photo, landscape ~1400×1000. Not needed when the block is given a `visual`. */
  image?: string;
};

/**
 * Large photo with a white panel overlapping it (side alternates with `reverse`).
 * Below lg the blocks run edge to edge on one night background: each photo fades in from the night
 * above and back into it under the text, so the page reads as one flow of sections, not a pile of cards.
 * Every block on a page shares this one layout, so the page reads as a calm, even sequence.
 */
export function FeatureBlock({ feature: f, reverse = false, visual }: { feature: Feature; reverse?: boolean; visual?: ReactNode }) {
  if (visual) return <VisualBlock feature={f} reverse={reverse} visual={visual} />;
  return (
    <section id={f.id} aria-labelledby={`${f.id}-titre`} className="mx-auto w-full lg:max-w-7xl lg:px-8 lg:py-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center lg:grid-cols-12">
        <div className={`relative col-start-1 row-start-1 self-stretch overflow-hidden lg:col-span-8 lg:self-auto ${reverse ? "lg:col-start-5" : "lg:col-start-1"}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src={f.image} alt="" loading="lazy" className="size-full object-cover lg:aspect-[16/10] lg:h-auto" />
          {/* Mobile: the photo rises out of the night above it, so one section flows into the next. */}
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-night to-transparent lg:hidden" />
        </div>
        <div
          className={`on-dark relative z-10 col-start-1 row-start-1 flex min-h-[34rem] flex-col justify-end bg-linear-to-t from-night via-night/85 via-55% to-night/0 px-6 pt-32 pb-12 text-white sm:min-h-[36rem] sm:px-10 sm:pb-14 lg:block lg:min-h-0 lg:bg-none lg:bg-white lg:p-10 lg:text-ink lg:shadow-lift lg:[--focus:var(--color-orange-deep)] lg:col-span-5 ${
            reverse ? "lg:col-start-1" : "lg:col-start-8"
          }`}
        >
          <p className="text-sm font-semibold tracking-[0.06em] text-orange uppercase lg:text-orange-deep">{f.eyebrow}</p>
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
                  <Icon name="check" className="mt-1 size-4 shrink-0 text-orange-deep" />
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
          {f.cta ? (
            <>
              <Link href={f.cta.href} className="mt-6 inline-flex items-center gap-2 self-start text-sm font-semibold tracking-[0.08em] text-white uppercase underline decoration-orange decoration-dashed decoration-1 underline-offset-4 hover:text-orange lg:hidden">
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

/**
 * Same block with a drawn visual (the cards) on a night stage in place of the photo. Below lg the
 * stage and the text stack instead of overlapping, so the drawing is never hidden by the text.
 */
function VisualBlock({ feature: f, reverse, visual }: { feature: Feature; reverse: boolean; visual: ReactNode }) {
  return (
    <section id={f.id} aria-labelledby={`${f.id}-titre`} className="mx-auto w-full lg:max-w-7xl lg:px-8 lg:py-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center bg-night lg:grid-cols-12 lg:bg-transparent">
        <div
          className={`relative flex items-center justify-center overflow-hidden bg-night bg-[radial-gradient(closest-side,rgb(22_58_99/0.85),transparent)] lg:bg-[radial-gradient(60%_70%_at_50%_45%,rgb(22_58_99/0.9),transparent)] px-10 pt-14 pb-4 sm:px-20 sm:pt-16 lg:col-span-8 lg:row-start-1 lg:aspect-[16/10] lg:py-0 ${
            reverse ? "lg:col-start-5 lg:pl-[22%] lg:pr-10" : "lg:col-start-1 lg:pr-[22%] lg:pl-10"
          }`}
        >
          <div className="w-full max-w-md">{visual}</div>
        </div>
        <div
          className={`relative z-10 px-6 pt-8 pb-12 text-white sm:px-10 sm:pb-14 lg:row-start-1 lg:p-10 lg:bg-white lg:text-ink lg:shadow-lift lg:col-span-5 ${reverse ? "lg:col-start-1" : "lg:col-start-8"}`}
        >
          <p className="text-sm font-semibold tracking-[0.06em] text-orange uppercase lg:text-orange-deep">{f.eyebrow}</p>
          <h2 id={`${f.id}-titre`} className="mt-3 h-sub text-white lg:text-navy">
            {f.title}
          </h2>
          <p className="mt-4 text-white/90 lg:text-neutral-700">{f.text}</p>
          {f.figure ? (
            <p className="mt-6 border-t border-white/15 pt-5 lg:border-line">
              <span className="amount block text-2xl text-white lg:text-navy">{f.figure.value}</span>
              <span className="text-sm text-mist lg:text-neutral-600">{f.figure.label}</span>
            </p>
          ) : null}
          {f.cta ? (
            <>
              <Link href={f.cta.href} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold tracking-[0.08em] text-white uppercase underline decoration-orange decoration-dashed decoration-1 underline-offset-4 hover:text-orange lg:hidden">
                {f.cta.label}
              </Link>
              <Link href={f.cta.href} className="btn-primary mt-7 hidden text-center whitespace-normal lg:inline-flex">
                {f.cta.label}
              </Link>
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
