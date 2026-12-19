import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className="on-dark sticky top-0 z-40 border-b border-white/10 bg-night text-white">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:text-navy"
      >
        Aller au contenu
      </a>
      <div className="container-sb relative flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="StarBank, accueil" className="shrink-0 rounded-sm">
          <Logo inverted />
        </Link>
        <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} />
      </div>
    </header>
  );
}
