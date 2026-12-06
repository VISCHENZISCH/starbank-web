"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { heroSlides } from "@/content/home";
import { Icon } from "./Icon";
import { STAR } from "./Logo";
import { OnlineBankingButton } from "./OnlineBankingButton";
import { DesktopMockup, LaptopMockup, SecurityPhoneMockup, TabletMockup } from "./DeviceMockups";

const DELAY = 7000;
const crisp = { vectorEffect: "non-scaling-stroke" } as const;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function CornerStars() {
  const stars = [
    { x: 430, y: 4, k: 7.2 },
    { x: 292, y: 78, k: 3.8 },
    { x: 574, y: 132, k: 2.6 },
    { x: 170, y: 16, k: 2.4 },
    { x: 84, y: 120, k: 1.6 },
  ];
  return (
    <svg viewBox="0 0 640 240" fill="none" aria-hidden="true" className="absolute top-0 right-0 -z-10 hidden w-[36rem] sm:block lg:w-[46rem]">
      {stars.map((s) => (
        <path
          key={s.x}
          d={STAR}
          transform={`translate(${s.x} ${s.y}) scale(${s.k})`}
          className="stroke-white/25"
          strokeWidth="1.25"
          strokeLinejoin="round"
          {...crisp}
        />
      ))}
      <path d="M262 40Q262 64 286 64Q262 64 262 88Q262 64 238 64Q262 64 262 40Z" className="fill-sb-500" />
      <path d="M150 150Q150 164 164 164Q150 164 150 178Q150 164 136 164Q150 164 150 150Z" className="fill-sb-300/70" />
      <path d="M612 54Q612 68 626 68Q612 68 612 82Q612 68 598 68Q612 68 612 54Z" className="fill-sb-300/70" />
    </svg>
  );
}

function SlideVisual({ visual }: { visual: (typeof heroSlides)[number]["visual"] }) {
  switch (visual) {
    case "account":
      return <DesktopMockup />;
    case "offer":
      return <TabletMockup />;
    case "terminal":
      return <LaptopMockup />;
    case "security":
      return (
        <div className="h-full sm:h-auto sm:w-[17rem]">
          <SecurityPhoneMockup className="h-full w-auto sm:h-auto sm:w-full" />
        </div>
      );
  }
}

export function Hero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const running = playing && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % heroSlides.length), DELAY);
    return () => window.clearTimeout(id);
  }, [running, active]);

  return (
    <section aria-roledescription="carrousel" aria-label="À la une" className="on-dark relative isolate overflow-hidden bg-sb-900 text-white">
      <CornerStars />
      <svg viewBox="5 5 22 21" fill="none" aria-hidden="true" className="absolute -bottom-40 -left-28 -z-10 w-[20rem] sm:-bottom-44 sm:w-[28rem]">
        <path d={STAR} className="stroke-white/20" strokeWidth="1.25" strokeLinejoin="round" {...crisp} />
      </svg>

      <div className="container-sb grid items-center gap-8 pt-12 pb-14 sm:pt-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 lg:pt-28 lg:pb-20">
        <div>
          <div className="grid">
            {heroSlides.map((s, i) => {
              const current = i === active;
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div
                  key={s.title}
                  role="group"
                  aria-roledescription="diapositive"
                  aria-label={`${i + 1} sur ${heroSlides.length}`}
                  aria-hidden={!current}
                  inert={!current}
                  className={`col-start-1 row-start-1 transition-opacity duration-500 ${current ? "opacity-100" : "invisible opacity-0"}`}
                >
                  <p className="text-xs font-semibold tracking-[0.2em] text-sb-300 uppercase sm:text-sm">{s.eyebrow}</p>
                  <Title className="mt-4 max-w-[15ch] font-sans text-[2.5rem] leading-[1.02] font-bold tracking-[-0.01em] text-white sm:text-6xl lg:text-[3.5rem] xl:text-[3.9rem]">{s.title}</Title>
                  <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white sm:mt-6">{s.text}</p>
                  <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
                    <Link href={s.primary.href} className="btn-light tracking-wide uppercase">
                      {s.primary.label}
                    </Link>
                    <OnlineBankingButton tone="outline-light" className="tracking-wide uppercase" />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center gap-4 sm:mt-10">
            <ul className="flex items-center">
              {heroSlides.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Afficher la diapositive ${i + 1}`}
                    aria-current={i === active ? "true" : undefined}
                    className="flex h-8 items-center px-1.5"
                  >
                    <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-white" : "w-1.5 bg-white/50 hover:bg-white"}`} />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={running ? "Mettre le carrousel en pause" : "Lancer le défilement du carrousel"}
              className="flex size-10 items-center justify-center rounded-full ring-1 ring-white/40 transition-colors hover:bg-white hover:text-sb-900"
            >
              <Icon name={running ? "pause" : "play"} className="size-4" />
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="-mx-2 grid h-[16.5rem] place-items-center sm:mx-auto sm:h-auto sm:w-full sm:max-w-[40rem]">
          {heroSlides.map((s, i) => (
            <div
              key={s.visual}
              className={`col-start-1 row-start-1 flex h-full w-full items-center justify-center sm:h-auto transition-opacity duration-500 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
            >
              <SlideVisual visual={s.visual} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
