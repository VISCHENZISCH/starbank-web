import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white shadow-card">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sb-900"
      >
        Aller au contenu
      </a>
      <div className="container-sb relative flex items-stretch gap-10">
        <div className="min-w-0 flex-1">
          <div className="hidden h-11 items-center justify-between border-b border-neutral-200 text-[0.85rem] text-neutral-700 lg:flex">
            <nav aria-label="Liens utiles">
              <ul className="flex items-center gap-5">
                {utilityLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-sb-900 hover:underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-5">
              <a href={site.phoneHref} className="flex items-center gap-1.5 hover:text-sb-900">
                <Icon name="phone" className="size-4" />
                {site.phone}
              </a>
              <a href={onlineBankingUrl} rel="noopener noreferrer" className="flex items-center gap-1.5 font-semibold text-sb-900 hover:underline">
                <Icon name="lock" className="size-4" />
                Ma banque en ligne
              </a>
            </div>
          </div>
          <div className="flex h-16 items-center justify-between lg:h-20">
            <Link href="/" aria-label="StarBank, accueil" className="rounded-full lg:hidden">
              <Logo />
            </Link>
            <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} />
          </div>
        </div>
        <Link href="/" aria-label="StarBank, accueil" className="hidden shrink-0 items-center rounded-full lg:flex">
          <Logo className="origin-right scale-110" />
        </Link>
      </div>
    </header>
  );
}
