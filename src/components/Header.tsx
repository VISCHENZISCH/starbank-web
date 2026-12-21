import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { BeninFlag } from "./BeninFlag";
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
      {/* Mobile only: a thin first row with the account link and the country. */}
      <div className="container-sb flex h-10 items-center justify-between border-b border-white/15 text-[0.7rem] font-semibold tracking-[0.08em] uppercase lg:hidden">
        <Link href={openAccount.href} className="text-white/90 hover:text-white">
          {openAccount.label}
        </Link>
        <p className="flex items-center gap-2 text-white/85">
          <BeninFlag />
          Bénin
        </p>
      </div>
      <div className="container-sb relative flex h-16 items-center justify-between gap-3 lg:h-20 lg:gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} email={site.email} emailHref={site.emailHref} />
          <a href={onlineBankingUrl} rel="noopener noreferrer" className="btn-accent min-h-10 gap-1.5 px-3 text-[0.7rem] max-[379px]:px-2.5 lg:hidden">
            <Icon name="lock" className="-my-1 size-5 shrink-0" />
            {/* Very small phones: the padlock alone, the label stays for screen readers. */}
            <span className="max-[379px]:sr-only">Connexion</span>
          </a>
        </div>
        <div className="flex shrink-0 items-center gap-4 xl:gap-6">
          <p className="hidden items-center gap-2 text-xs font-semibold tracking-[0.06em] text-white/85 uppercase lg:flex">
            <BeninFlag />
            <span className="sr-only xl:not-sr-only">Bénin</span>
          </p>
          <Link href="/" aria-label="StarBank, accueil" className="rounded-sm">
            <Logo inverted />
          </Link>
        </div>
      </div>
    </HeaderBar>
  );
}
