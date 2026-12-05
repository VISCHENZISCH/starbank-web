import Link from "next/link";
import { demoBalance, hero } from "@/content/home";
import { OnlineBankingButton } from "./OnlineBankingButton";
import { HeroScene, HeroStar } from "./Visuals";

const sparkles = [
  { c: "top-[12%] left-[46%] size-4 hidden lg:block" },
  { c: "top-[8%] right-[6%] size-5 hidden sm:block" },
];

export function Hero() {
  return (
    <section aria-labelledby="hero-titre" className="on-dark relative isolate overflow-hidden bg-sb-900 text-white">
      <HeroStar className="absolute top-1/2 -right-40 -z-10 hidden w-[52rem] -translate-y-1/2 lg:block" />
      <HeroStar className="absolute -right-24 bottom-0 -z-10 w-[34rem] lg:hidden" />
      {sparkles.map((sp) => (
        <svg key={sp.c} viewBox="0 0 12 12" aria-hidden="true" className={`absolute -z-10 fill-sb-300 ${sp.c}`}>
          <path d="M6 0Q6 6 12 6Q6 6 6 12Q6 6 0 6Q6 6 6 0Z" />
        </svg>
      ))}
      <div className="container-sb grid items-center gap-12 pt-12 pb-14 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:py-16">
        <div>
          <h1 id="hero-titre" className="max-w-[13ch] text-[2.6rem] leading-[1.04] font-semibold text-white sm:text-6xl lg:text-[4.4rem]">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white">{hero.text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.primary.href} className="btn-light">
              {hero.primary.label}
            </Link>
            <OnlineBankingButton tone="outline-light" />
          </div>
          <ul className="mt-10 grid max-w-xl grid-cols-1 gap-3 border-t border-sb-500 pt-6 text-sm text-sb-300 sm:grid-cols-3">
            {hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <svg viewBox="0 0 12 12" aria-hidden="true" className="size-3 shrink-0 fill-sb-300">
                  <path d="M6 0Q6 6 12 6Q6 6 6 12Q6 6 0 6Q6 6 6 0Z" />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <HeroScene balance={demoBalance} />
      </div>
    </section>
  );
}
