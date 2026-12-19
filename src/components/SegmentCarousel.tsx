"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { demoBalance, segmentsSection } from "@/content/home";
import { LaptopMockup, TabletMockup } from "./DeviceMockups";
import { Icon } from "./Icon";
import { AccountPhone } from "./Visuals";

const DELAY = 7000;
const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(reducedQuery);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

type Visual = (typeof segmentsSection.slides)[number]["visual"];

function SlideVisual({ visual }: { visual: Visual }) {
  switch (visual) {
    case "phone":
      return <AccountPhone balance={demoBalance} className="scale-90 sm:scale-100" />;
    case "offer":
      return <TabletMockup />;
    case "terminal":
      return <LaptopMockup />;
  }
}

export function SegmentCarousel() {
  const { slides } = segmentsSection;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduced = useSyncExternalStore(subscribeReduced, () => window.matchMedia(reducedQuery).matches, () => false);
  const running = playing && !reduced;

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), DELAY);
    return () => window.clearTimeout(id);
  }, [running, active, slides.length]);

  return (
    <section aria-labelledby="segments-titre" className="container-sb py-12 sm:py-16 lg:py-24">
      <div
        aria-roledescription="carrousel"
        aria-label={segmentsSection.title}
        className="on-dark relative -mx-5 overflow-hidden bg-navy px-5 pt-10 pb-8 text-white sm:mx-0 sm:rounded-lg sm:px-10 sm:pt-12 lg:px-14"
      >
        <h2 id="segments-titre" className="h-sub text-white lg:absolute lg:top-12 lg:right-14 lg:text-right">
          {segmentsSection.title}
        </h2>

        <div className="mt-8 grid lg:mt-0">
          {slides.map((s, i) => {
            const current = i === active;
            return (
              <div
                key={s.title}
                role="group"
                aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${slides.length} : ${s.audience}`}
                aria-hidden={!current}
                inert={!current}
                className={`col-start-1 row-start-1 grid items-end gap-10 transition-opacity duration-500 lg:grid-cols-[1fr_1.1fr] lg:pt-24 ${current ? "opacity-100" : "invisible opacity-0"}`}
              >
                <div className="lg:pb-6">
                  <p className="font-semibold text-orange">{s.audience}</p>
                  <h3 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">{s.title}</h3>
                  <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-mist">{s.text}</p>
                  <Link href={s.cta.href} className="btn-outline-light mt-7">
                    {s.cta.label}
                  </Link>
                </div>
                <div aria-hidden="true" className="flex h-[18rem] items-end justify-center sm:h-[24rem] lg:h-[26rem]">
                  <div className="w-full max-w-[34rem] [&>*]:mx-auto">
                    <SlideVisual visual={s.visual} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-4 border-t border-white/10 pt-6">
          <ul className="flex items-center">
            {slides.map((s, i) => (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Afficher : ${s.audience}`}
                  aria-current={i === active ? "true" : undefined}
                  className="flex h-8 cursor-pointer items-center px-1.5"
                >
                  <span className={`block h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-7 bg-orange" : "w-1.5 bg-white/50 hover:bg-white"}`} />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={running ? "Mettre le carrousel en pause" : "Lancer le défilement du carrousel"}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full ring-1 ring-white/40 transition-colors hover:bg-white hover:text-navy"
          >
            <Icon name={running ? "pause" : "play"} className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
