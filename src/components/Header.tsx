import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { CountrySelect } from "./CountrySelect";
import { HeaderBar } from "./HeaderBar";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <HeaderBar>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        Aller au contenu
      </a>
      <div className="container-sb flex h-10 items-center justify-between border-b border-white/15 text-[0.8rem] font-semibold tracking-[0.04em] uppercase lg:hidden">
        <Link href={openAccount.href} className="flex min-h-10 items-center gap-1.5 text-white/90 hover:text-white">
          <Icon name="lock" className="size-4 shrink-0" />
          {openAccount.label}
        </Link>
        <CountrySelect />
      </div>
      <div className="container-sb relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 lg:gap-x-6 xl:gap-x-14">
        <div className="col-start-1 row-start-1 hidden h-11 items-center justify-between gap-6 border-b border-white/15 lg:flex">
          <nav aria-label="Liens utiles">
            <ul className="flex items-center gap-6 font-display text-xs font-semibold tracking-[0.06em] text-white/75 uppercase xl:gap-8">
              {utilityLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-6 xl:gap-8">
            <a
              href={onlineBankingUrl}
              rel="noopener noreferrer"
              className="flex min-h-10 items-center gap-1.5 font-display text-xs font-semibold tracking-[0.06em] whitespace-nowrap text-white/75 uppercase transition-colors hover:text-white"
            >
              <Icon name="lock" className="size-4 shrink-0" />
              Se connecter
            </a>
            <CountrySelect />
          </div>
        </div>
        <div className="col-start-1 row-start-1 flex h-16 items-center gap-2 sm:gap-3 lg:row-start-2 lg:h-20">
          <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} email={site.email} emailHref={site.emailHref} />
          <a href={onlineBankingUrl} rel="noopener noreferrer" className="btn-accent min-h-10 gap-1.5 px-3 text-sm max-[379px]:px-2.5 lg:hidden">
            <Icon name="lock" className="size-5 shrink-0" />
            <span className="max-[379px]:sr-only">Connexion</span>
          </a>
        </div>
        {/* Deux fois la hauteur de la première ligne (h-11) : le logo est centré sur le trait. */}
        <Link href="/" aria-label="StarBank, accueil" className="col-start-2 row-start-1 justify-self-end rounded-sm py-2.5 lg:row-span-2 lg:flex lg:h-22 lg:items-center lg:self-start lg:py-0">
          <Logo inverted size="header" />
        </Link>
      </div>
    </HeaderBar>
  );
}
