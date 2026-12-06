import Link from "next/link";
import type { ReactNode } from "react";
import type { NavLink } from "@/content/types";
import { Watermark } from "./Watermark";

type Props = { eyebrow: string; title: string; text: string; links?: NavLink[]; children?: ReactNode };

export function PageHero({ eyebrow, title, text, links, children }: Props) {
  return (
    <section aria-labelledby="page-titre" className="relative overflow-hidden border-b border-neutral-200 bg-sb-50">
      <Watermark tone="tinted" className="absolute top-1/2 right-[-4rem] hidden w-[24rem] -translate-y-1/2 lg:block xl:right-[3%] xl:w-[28rem]" />
      <div className="container-sb relative py-12 sm:py-12 sm:py-16 lg:py-20">
        <p className="text-sm font-semibold tracking-[0.12em] text-sb-900 uppercase">{eyebrow}</p>
        <h1 id="page-titre" className="mt-3 max-w-[18ch] text-4xl leading-tight font-semibold sm:text-5xl lg:text-[3.5rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-[62ch] text-lg leading-relaxed text-neutral-700">{text}</p>
        {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div> : null}
        {links ? (
          <nav aria-label="Sur cette page" className="mt-10">
            <ul className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-11 items-center rounded-lg whitespace-nowrap bg-white px-4 text-sm font-semibold text-sb-900 ring-1 ring-sb-300 transition-colors hover:bg-sb-900 hover:text-white hover:ring-sb-900"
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
