import Link from "next/link";
import type { NavLink } from "@/content/types";
import { Icon } from "./Icon";

export type Feature = {
  id: string;
  eyebrow: string;
  title: string;
  text: string;
  figure?: { value: string; label: string };
  points?: string[];
  note?: string;
  cta?: NavLink;
  image?: string;
};

export function FeatureBlock({ feature: f, reverse = false }: { feature: Feature; reverse?: boolean }) {
  return (
    <section id={f.id} aria-labelledby={`${f.id}-titre`} className="mx-auto w-full lg:max-w-7xl lg:px-8 lg:py-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center lg:grid-cols-12">
        <div className={`relative col-start-1 row-start-1 self-stretch overflow-hidden lg:col-span-8 lg:self-auto ${reverse ? "lg:col-start-5" : "lg:col-start-1"}`}>
          <img src={f.image} alt="" loading="lazy" className="size-full object-cover lg:aspect-[16/10] lg:h-auto" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-night to-transparent lg:hidden" />
        </div>
        <div
          className={`on-dark relative z-10 col-start-1 row-start-1 flex min-h-[29rem] flex-col justify-end bg-linear-to-t from-night via-night/85 via-55% to-night/0 px-6 pt-32 pb-12 text-white sm:min-h-[36rem] sm:px-10 sm:pb-14 lg:block lg:min-h-0 lg:bg-none lg:bg-white lg:p-10 lg:text-ink lg:shadow-lift lg:[--focus:var(--color-orange-deep)] lg:col-span-5 ${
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
                  <Icon name="check" className="size-6 shrink-0 text-orange-deep" />
                  {p}
                </li>
              ))}
            </ul>
          ) : null}
          {f.cta ? (
            <>
              <Link href={f.cta.href} className="btn-on-dark mt-6 self-start text-center whitespace-normal lg:hidden">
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
