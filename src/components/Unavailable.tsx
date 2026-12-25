import Link from "next/link";
import type { UnavailableService } from "@/content/types";
import { servicesOpenAt } from "@/lib/env";
import { Countdown } from "./Countdown";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SectionStar } from "./SectionStar";

export function Unavailable({ service }: { service: UnavailableService }) {
  return (
    <section aria-labelledby="indispo-titre" className="relative isolate overflow-hidden flex flex-1 items-center bg-tint">
      <SectionStar />
      <div className="container-sb flex flex-col items-center py-16 text-center sm:py-24 lg:py-28">
        <Logo size="xl" />
        <p className="mt-12 inline-flex items-center gap-2 rounded-sm bg-white px-4 py-2 text-sm font-semibold text-navy ring-1 ring-line [--icon-accent:var(--color-orange)]">
          <Icon name="clock" className="size-5" />
          {service.title}
        </p>
        <h1 id="indispo-titre" className="mt-6 text-4xl leading-tight font-semibold sm:text-5xl lg:text-6xl">
          {service.heading ?? "Service non disponible"}
        </h1>
        <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-neutral-700">{service.text}</p>
        <Countdown to={servicesOpenAt} label="Disponible dans" />
        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          {service.actions.map((a, i) => (
            <Link key={a.href} href={a.href} className={i === 0 ? "btn-accent" : "btn-secondary"}>
              {a.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
