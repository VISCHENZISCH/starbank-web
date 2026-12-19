import Link from "next/link";
import { hero } from "@/content/home";
import { DesktopMockup } from "./DeviceMockups";
import { Icon } from "./Icon";
import { STAR } from "./Logo";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

export function Hero() {
  return (
    <section aria-labelledby="hero-titre" className="on-dark relative isolate overflow-hidden bg-night text-white">
      <svg viewBox="5 5 22 21" fill="none" aria-hidden="true" className="absolute -top-24 right-[-10rem] -z-10 hidden w-[44rem] sm:block lg:right-[-6rem]">
        <path d={STAR} className="stroke-white/[0.07]" strokeWidth="1.25" strokeLinejoin="round" {...crisp} />
      </svg>

      <div className="container-sb grid items-center gap-12 pt-14 pb-12 sm:pt-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pt-24 lg:pb-20">
        <div>
          <h1 id="hero-titre" className="h-hero max-w-[13ch] text-white">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-mist">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.primary.href} className="btn-accent">
              {hero.primary.label}
              <Icon name="chevron" className="size-4" />
            </Link>
            <Link href={hero.secondary.href} className="btn-outline-light">
              {hero.secondary.label}
            </Link>
          </div>
        </div>

        <div aria-hidden="true" className="mx-auto w-full max-w-[40rem]">
          <DesktopMockup />
        </div>
      </div>

      <div className="border-t border-white/10">
        <ul className="container-sb grid grid-cols-1 gap-x-8 gap-y-4 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:py-8">
          {hero.facts.map((f) => (
            <li key={f.text} className="flex items-center gap-3 font-semibold text-ivory">
              <Icon name={f.icon} className="size-6 shrink-0 text-mist" />
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
