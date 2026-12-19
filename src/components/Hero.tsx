import { existsSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { demoBalance, hero } from "@/content/home";
import { Icon } from "./Icon";
import { STAR } from "./Logo";
import { HeroScene } from "./Visuals";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

/** Checked at build time (static export): drop a photo at public/images/hero.jpg to switch the hero to photo mode. */
const hasPhoto = existsSync(join(process.cwd(), "public", hero.image.src));

function PhotoBackground() {
  return (
    <>
      {/* Desktop: the photo sits on the right ~78 % and its left edge melts into bleu nuit, so the text keeps a calm field. */}
      {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
      <img
        src={hero.image.src}
        alt={hero.image.alt}
        className="absolute inset-y-0 right-0 -z-20 h-full w-full object-cover object-[55%_30%] lg:w-[78%]"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-night/65 lg:bg-transparent lg:bg-gradient-to-r lg:from-night lg:from-[24%] lg:via-night/60 lg:via-[40%] lg:to-transparent lg:to-[64%]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night/80 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-gradient-to-t from-night/95 to-transparent" />
    </>
  );
}

function IllustratedBackground() {
  return (
    <>
      <svg viewBox="5 5 22 21" fill="none" aria-hidden="true" className="absolute top-8 right-[-12rem] -z-10 hidden w-[48rem] sm:block lg:right-[-8rem]">
        <path d={STAR} className="stroke-white/[0.07]" strokeWidth="1.25" strokeLinejoin="round" {...crisp} />
      </svg>
      <div className="absolute right-[2%] bottom-24 -z-10 hidden w-[34rem] lg:block xl:right-[6%]">
        <HeroScene balance={demoBalance} />
      </div>
    </>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-titre" className="on-dark relative isolate -mt-16 overflow-hidden bg-night text-white lg:-mt-20">
      {hasPhoto ? <PhotoBackground /> : <IllustratedBackground />}

      <div className="container-sb flex min-h-[38rem] flex-col pt-16 sm:min-h-[42rem] lg:min-h-[46rem] lg:pt-20">
        <div className="flex flex-1 items-center py-14 lg:py-16">
          <div className="max-w-xl">
            <h1 id="hero-titre" className="text-[2.75rem] leading-[1.04] font-normal text-white sm:text-6xl lg:text-[4.5rem]">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/85">{hero.text}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={hero.primary.href} className="btn-accent min-h-11 px-5 text-sm tracking-[0.08em] uppercase">
                {hero.primary.label}
                <Icon name="chevron" className="size-4" />
              </Link>
              <Link href={hero.secondary.href} className="btn-outline-light min-h-11 px-5 text-sm tracking-[0.08em] uppercase">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-white/15 py-7 sm:grid-cols-2 lg:flex lg:items-center lg:justify-between lg:py-9">
          {hero.facts.map((f) => (
            <li key={f.text} className="flex items-center gap-3 text-base font-semibold text-white lg:text-lg">
              <Icon name={f.icon} className="size-6 shrink-0 text-white/70" />
              {f.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
