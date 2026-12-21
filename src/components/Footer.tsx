import Link from "next/link";
import { footerColumns, legalLinks, site } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { OnlineBankingButton } from "./OnlineBankingButton";

export function Footer() {
  return (
    <footer className="on-dark text-white">
      <div className="bg-gold text-night">
        <div className="container-sb flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 font-semibold">
            <Icon name="alert" className="size-5 shrink-0 [--icon-accent:var(--color-night)]" />
            Carte perdue ou volée ? Bloquez-la dans l&apos;application, puis appelez le service client.
          </p>
          <a href={site.phoneHref} className="amount text-lg whitespace-nowrap underline decoration-night/50 decoration-dashed decoration-1 underline-offset-4 hover:decoration-night [--focus:var(--color-night)]">
            {site.phone}
          </a>
        </div>
      </div>
      <div className="bg-night">
      <div className="container-sb grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-4 lg:grid-cols-5 lg:py-16">
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-lg font-semibold text-ivory">{col.title}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-mist hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div className="col-span-2 md:col-span-4 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-x-6 md:border-t md:border-white/15 md:pt-10 lg:col-span-1 lg:block lg:border-0 lg:pt-0">
          <div>
            <h2 className="font-display text-lg font-semibold text-ivory">Restons en contact</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium hover:underline">
                  <Icon name="phone" className="size-4 text-mist" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.emailHref} className="inline-flex items-center gap-2 font-medium break-all hover:underline">
                  <Icon name="mail" className="size-4 shrink-0 text-mist" />
                  {site.email}
                </a>
              </li>
              <li className="flex items-start gap-2 text-mist">
                <Icon name="clock" className="mt-0.5 size-4 shrink-0" />
                {site.hours}
              </li>
            </ul>
          </div>
          <OnlineBankingButton tone="light" className="mt-6 md:mt-0 lg:mt-6 lg:w-full lg:px-3 lg:text-center lg:whitespace-normal xl:w-auto xl:px-6" />
        </div>
      </div>
      <div className="container-sb">
        <div className="border-y border-white/15 py-6 text-center text-sm">
          <p className="font-medium">{site.fictionNotice}.</p>
          <p className="mt-1 text-mist">{site.approvalNotice}</p>
        </div>
        <div className="flex flex-col items-center gap-5 py-8 text-xs text-mist md:flex-row md:justify-between">
          <p>© {site.copyrightYear} StarBank. Tous droits réservés.</p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Logo inverted />
        </div>
      </div>
      </div>
    </footer>
  );
}
