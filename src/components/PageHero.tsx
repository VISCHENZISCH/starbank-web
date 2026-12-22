import Link from "next/link";
import type { ReactNode } from "react";
import type { NavLink } from "@/content/types";
import { Watermark } from "./Watermark";

/** `image`: optional banner photo (landscape ~2400×900, subject on the right; the left side darkens for the text). */
/** `seamless`: on mobile, no white card overlapping the banner, the page runs straight on from it. */
type Props = { eyebrow: string; title: string; text: string; image?: string; links?: NavLink[]; children?: ReactNode; seamless?: boolean };

export function PageHero({ eyebrow, title, text, image, links, children, seamless = false }: Props) {
  return (
    <section aria-labelledby="page-titre" className="on-dark relative isolate overflow-hidden bg-night text-white">
      {image ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
          <img src={image} alt="" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover object-[70%_35%]" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/70 lg:bg-transparent lg:bg-linear-to-r lg:from-night/95 lg:via-night/70 lg:via-45% lg:to-night/10" />
        </>
      ) : (
        <Watermark tone="dark" className="absolute top-1/2 right-[-4rem] -z-10 hidden w-[24rem] -translate-y-1/2 lg:block xl:right-[3%] xl:w-[27rem]" />
      )}
      <div className={`container-sb pt-12 sm:pt-16 lg:py-20 ${image ? (seamless ? "pb-12 sm:pb-14 lg:py-28" : "pb-10 sm:pb-12 lg:py-28") : "pb-12 sm:pb-16"}`}>
        <p className="font-semibold text-gold">{eyebrow}</p>
        <h1 id="page-titre" className="mt-3 max-w-[18ch] text-4xl leading-[1.1] font-semibold text-white sm:text-5xl lg:text-[3.384rem]">
          {title}
        </h1>
        <p className={`mt-5 max-w-[62ch] text-lg leading-relaxed ${image ? "text-white/90" : "text-mist"}`}>{text}</p>
        {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">{children}</div> : null}
        {links ? (
          <nav aria-label="Sur cette page" className="mt-10">
            <ul className="-mx-5 flex gap-x-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-x-9 sm:overflow-visible sm:px-0">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex min-h-11 items-center text-sm font-semibold whitespace-nowrap text-white transition-colors hover:text-gold"
                  >
                    {/* Thin dashed underline, gold on hover: a link, not a button. */}
                    <span className="border-b border-dashed border-white/55 pb-0.5 transition-colors group-hover:border-gold">{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
      {/* Mobile: the page content starts on a white card that overlaps the bottom of the banner. */}
      {image && !seamless ? <div aria-hidden="true" className="mx-4 h-8 bg-white sm:mx-6 lg:hidden" /> : null}
    </section>
  );
}
