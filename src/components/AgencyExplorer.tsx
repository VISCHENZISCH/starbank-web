"use client";

import { useState } from "react";
import { agencyList } from "@/content/agences";
import type { Agency } from "@/content/types";
import { AgencyList } from "./AgencyList";
import { BeninMap } from "./BeninMap";
import { SectionHeading } from "./SectionHeading";

/** Map and list of the agencies, linked both ways: the agency pointed at in one is highlighted in the other. */
export function AgencyExplorer({ agencies }: { agencies: Agency[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section aria-labelledby="liste-titre" className="container-sb py-12 sm:py-16 lg:py-20">
      <SectionHeading id="liste-titre" title={agencyList.title} text={agencyList.text} />
      <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12">
        <div className="-mx-5 self-start sm:mx-0">
          <BeninMap agencies={agencies} active={active} onActive={setActive} />
        </div>
        <div>
          <AgencyList agencies={agencies} active={active} onActive={setActive} />
          <p className="mt-5 text-neutral-700">{agencyList.phoneNote}</p>
        </div>
      </div>
    </section>
  );
}
