import Link from "next/link";
import type { ReactNode } from "react";
import type { NavLink } from "@/content/types";
import { Watermark } from "./Watermark";

type Props = { eyebrow: string; title: string; text: string; links?: NavLink[]; children?: ReactNode };

export function PageHero({ eyebrow, title, text, links, children }: Props) {
  return (
    <section aria-labelledby="page-titre" className="on-dark relative isolate overflow-hidden bg-night text-white">
      <Watermark tone="dark" className="absolute top-1/2 right-[-4rem] -z-10 hidden w-[24rem] -translate-y-1/2 lg:block xl:right-[3%] xl:w-[27rem]" />
      <div className="container-sb py-12 sm:py-16 lg:py-20">
        <p className="font-semibold text-orange">{eyebrow}</p>
        <h1 id="page-titre" className="mt-3 max-w-[18ch] text-4xl leading-[1.1] font-semibold text-white sm:text-5xl lg:text-[3.6rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-mist">{text}</p>
        {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div> : null}
        {links ? (
          <nav aria-label="Sur cette page" className="mt-10">
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center rounded-sm px-4 text-sm font-semibold whitespace-nowrap text-white ring-1 ring-white/25 transition-colors hover:bg-white hover:text-navy hover:ring-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
