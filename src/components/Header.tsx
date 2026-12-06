import Link from "next/link";
import { onlineBankingUrl } from "@/lib/env";
import { mainNav, openAccount, site, utilityLinks } from "@/content/site";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white">
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sb-900"
      >
        Aller au contenu
      </a>
      <div className="container-sb relative flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label="StarBank, accueil" className="shrink-0 rounded-lg">
          <Logo />
        </Link>
        <MainNav items={mainNav} utility={utilityLinks} openAccount={openAccount} onlineBankingUrl={onlineBankingUrl} phone={site.phone} phoneHref={site.phoneHref} />
      </div>
    </header>
  );
}
