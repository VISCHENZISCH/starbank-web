"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { hero } from "@/content/home";
import { openAccount } from "@/content/site";
import { Icon } from "./Icon";

const DELAY = 7000;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * Full-width photo carousel under the transparent header (home page only).
 * Slides cross-fade every 7 s; autoplay stops on pause, on hover/focus and under prefers-reduced-motion.
 */
export function Hero() {
  const { slides } = hero;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const running = playing && !held && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), DELAY);
    return () => window.clearTimeout(id);
  }, [running, active, slides.length]);

  return (
    <>
      {/* The negative margin is the header's height, its 1px border included, plus 1px against rounding when
          the display is scaled: otherwise a white line shows above the photo. */}
      <section
        aria-roledescription="carrousel"
        aria-label="À la une"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="on-dark relative isolate -mt-[calc(6.5rem+2px)] overflow-hidden bg-night text-white lg:-mt-[calc(7.75rem+2px)]"
      >
        {slides.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
          <img
            key={s.image}
            src={s.image}
            alt=""
            fetchPriority={i === 0 ? "high" : "low"}
            loading={i === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 -z-20 size-full object-cover object-[62%_30%] transition-[opacity,scale] duration-[1200ms] ease-out ${
              i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/60 lg:bg-transparent lg:bg-linear-to-r lg:from-night/95 lg:via-night/55 lg:via-45% lg:to-transparent lg:to-75%" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-night/85 to-transparent" />
        {/* Mobile: the photo fades fully into the night, so the hero flows into the first offer below. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-night via-night/70 to-transparent lg:h-40 lg:via-transparent lg:from-night/80" />

        {/*
          From sm the content starts at the bottom edge of the header's "Ouvrir un compte" button (in the top
          row below lg, in the navigation row from lg), then the title and text sit between two equal flexible
          gaps: as far from that button as from the hero's own button below them. Phones keep the centred block.
        */}
        <div className="container-sb flex min-h-[36rem] flex-col pt-26 sm:min-h-[37rem] sm:pt-[1.875rem] lg:min-h-[42rem] lg:pt-[6.625rem]">
          <div className="grid flex-1 items-center py-14 sm:items-stretch sm:py-0">
            {slides.map((s, i) => {
              const current = i === active;
              const Title = i === 0 ? "h1" : "h2";
              return (
                <div
                  key={s.title}
                  role="group"
                  aria-roledescription="diapositive"
                  aria-label={`${i + 1} sur ${slides.length}`}
                  aria-hidden={!current}
                  inert={!current}
                  className={`col-start-1 row-start-1 flex max-w-2xl flex-col items-start sm:pb-10 transition-[opacity,translate] duration-700 ease-out ${
                    current ? "translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                  }`}
                >
                  <span aria-hidden="true" className="hidden min-h-[5.5rem] flex-1 sm:block lg:min-h-10" />
                  <Title className="text-[2.256rem] leading-[1.08] font-bold text-white sm:text-5xl lg:text-[3.384rem]">{s.title}</Title>
                  <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/90 lg:text-xl">{s.text}</p>
                  <span aria-hidden="true" className="hidden min-h-[5.5rem] flex-1 sm:block lg:min-h-10" />
                  <Link href={s.cta.href} className="btn-accent mt-8 max-sm:w-full sm:mt-0">
                    {/* The account-opening button carries the padlock, like everywhere else. */}
                    {s.cta.href === openAccount.href ? <Icon name="lock" className="size-5 shrink-0" /> : null}
                    {s.cta.label}
                    {s.cta.href === openAccount.href ? null : <Icon name="chevron" className="size-4" />}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="-mr-2.5 flex justify-end pb-4 sm:pb-6">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Mettre le carrousel en pause" : "Lancer le défilement du carrousel"}
              className="flex size-11 motion-reduce:hidden cursor-pointer items-center justify-center rounded-sm text-white transition-colors hover:text-orange"
            >
              <Icon name={playing ? "pause" : "play"} className="size-6 drop-shadow-[0_1px_3px_rgb(7_24_43/0.8)]" />
            </button>
          </div>
        </div>
      </section>

    </>
  );
}
