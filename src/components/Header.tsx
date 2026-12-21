import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { BeninFlag } from "./BeninFlag";
import { HeaderBar } from "./HeaderBar";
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
      <div className="container-sb relative flex h-16 items-center justify-between gap-4 lg:h-20">
        <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} email={site.email} emailHref={site.emailHref} />
        <div className="flex shrink-0 items-center gap-4 xl:gap-6">
          <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-white/85 uppercase">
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
