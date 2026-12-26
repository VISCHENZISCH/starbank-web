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

export function Hero() {
  const { slides } = hero;
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const running = !held && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), DELAY);
    return () => window.clearTimeout(id);
  }, [running, active, slides.length]);

  return (
    <>
      {/* La marge négative reprend la hauteur de l'en-tête, plus 1 px pour les écrans mis à l'échelle. */}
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

        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/45 lg:bg-transparent lg:bg-linear-to-r lg:from-night/75 lg:via-night/40 lg:via-45% lg:to-transparent lg:to-75%" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-night/70 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-night/75 via-night/40 to-transparent lg:h-40 lg:via-transparent lg:from-night/60" />

        <div className="container-sb flex min-h-[36rem] flex-col pt-26 sm:min-h-[37rem] sm:pt-[1.875rem] lg:min-h-[42rem] lg:pt-[6.625rem]">
          <div className="grid flex-1 pt-24 pb-20 sm:pt-0 sm:pb-24">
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
                  className={`col-start-1 row-start-1 flex max-w-2xl flex-col items-start transition-[opacity,translate] duration-700 ease-out ${
                    current ? "translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                  }`}
                >
                  <span aria-hidden="true" className="hidden min-h-[5.5rem] flex-1 sm:block lg:min-h-10" />
                  <Title className="text-[2.256rem] leading-[1.08] font-bold text-white sm:text-5xl lg:text-[3.384rem]">{s.title}</Title>
                  <p className="mt-9 max-w-[46ch] text-lg leading-relaxed text-pretty text-white/90 max-sm:mb-8 max-sm:text-[1.19rem] sm:mt-5 lg:text-xl">{s.text}</p>
                  <span aria-hidden="true" className="hidden min-h-[5.5rem] flex-1 sm:block lg:min-h-10" />
                  <Link href={s.cta.href} className="btn-accent max-sm:mt-auto max-sm:self-center">
                    {s.cta.href === openAccount.href ? <Icon name="lock" className="size-5 shrink-0" /> : null}
                    {s.cta.label}
                    {s.cta.href === openAccount.href ? null : <Icon name="chevron" className="size-4" />}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-5 flex justify-center sm:bottom-7">
          {slides.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Afficher la diapositive ${i + 1} sur ${slides.length}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => setActive(i)}
              className="group grid size-8 cursor-pointer place-items-center rounded-full"
            >
              <span className={`size-2.5 rounded-full transition-colors ${i === active ? "bg-white" : "bg-white/35 group-hover:bg-white/70"}`} />
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
