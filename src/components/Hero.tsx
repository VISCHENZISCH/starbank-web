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
      <section
        aria-roledescription="carrousel"
        aria-label="À la une"
        onMouseEnter={() => setHeld(true)}
        onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
        className="on-dark relative isolate -mt-26 overflow-hidden bg-night text-white lg:-mt-31"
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

        <div className="container-sb flex min-h-[36rem] flex-col pt-26 sm:min-h-[40rem] lg:min-h-[46rem] lg:pt-31">
          <div className="grid flex-1 items-center py-14">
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
                  className={`col-start-1 row-start-1 max-w-2xl transition-[opacity,translate] duration-700 ease-out ${
                    current ? "translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                  }`}
                >
                  <Title className="text-[2.4rem] leading-[1.08] font-bold text-white sm:text-5xl lg:text-[3.6rem]">{s.title}</Title>
                  <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-white/90 lg:text-xl">{s.text}</p>
                  <Link href={s.cta.href} className="btn-accent mt-8">
                    {/* The account-opening button carries the security badge, like everywhere else. */}
                    {s.cta.href === openAccount.href ? <Icon name="shield" className="-my-1.5 size-6 shrink-0" /> : null}
                    {s.cta.label}
                    {s.cta.href === openAccount.href ? null : <Icon name="chevron" className="size-4" />}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-4 pb-8">
            <ul className="flex items-center">
              {slides.map((s, i) => (
                <li key={s.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-label={`Afficher la diapositive ${i + 1}`}
                    aria-current={i === active ? "true" : undefined}
                    className="flex h-8 cursor-pointer items-center px-1.5"
                  >
                    <span className={`block h-1 transition-all duration-300 ${i === active ? "w-8 bg-gold" : "w-4 bg-white/55 hover:bg-white"}`} />
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Mettre le carrousel en pause" : "Lancer le défilement du carrousel"}
              className="flex size-9 cursor-pointer items-center justify-center rounded-full ring-1 ring-white/50 transition-colors hover:bg-white hover:text-navy"
            >
              <Icon name={playing ? "pause" : "play"} className="size-4" />
            </button>
          </div>
        </div>
      </section>

    </>
  );
}
