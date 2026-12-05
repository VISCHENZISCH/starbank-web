import Link from "next/link";
import { footerColumns, legalLinks, site } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { OnlineBankingButton } from "./OnlineBankingButton";

export function Footer() {
  return (
    <footer className="on-dark bg-sb-900 text-white">
      <div aria-hidden="true" className="pagne-band h-2.5" />
      <div className="container-sb grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:py-16">
        {footerColumns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-display text-lg font-semibold text-white">{col.title}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sb-300 hover:text-white hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
        <div>
          <h2 className="font-display text-lg font-semibold text-white">Restons en contact</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="inline-flex items-center gap-2 font-medium hover:underline">
                <Icon name="phone" className="size-4 text-sb-300" />
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2 text-sb-300">
              <Icon name="clock" className="mt-0.5 size-4 shrink-0" />
              {site.hours}
            </li>
            <li className="flex items-start gap-2 text-sb-300">
              <Icon name="alert" className="mt-0.5 size-4 shrink-0" />
              Opposition 7 j/7 : {site.fraudPhone}
            </li>
          </ul>
          <OnlineBankingButton tone="light" className="mt-6" />
        </div>
      </div>
      <div className="container-sb">
        <div className="border-y border-sb-500 py-6 text-center text-sm">
          <p className="font-medium">{site.fictionNotice}.</p>
          <p className="mt-1 text-sb-300">{site.approvalNotice}</p>
        </div>
        <div className="flex flex-col items-center gap-5 py-8 text-xs text-sb-300 md:flex-row md:justify-between">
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
    </footer>
  );
}
