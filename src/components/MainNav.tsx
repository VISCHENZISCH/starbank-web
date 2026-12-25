"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MainNavItem, NavLink } from "@/content/types";
import { Icon } from "./Icon";

type Props = {
  items: MainNavItem[];
  utility: NavLink[];
  openAccount: NavLink;
  onlineBankingUrl: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
};

const itemClass =
  "relative flex h-20 cursor-pointer items-center px-2 font-display text-[0.752rem] whitespace-nowrap font-semibold tracking-[0.04em] uppercase text-white/85 transition-colors hover:text-white aria-[current=page]:text-white aria-expanded:text-white after:absolute after:inset-x-2 after:bottom-5 after:h-[2px] after:scale-x-0 after:bg-orange after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 aria-expanded:after:scale-x-100 xl:px-4 xl:text-[0.823rem] xl:tracking-[0.05em] xl:after:inset-x-4";

// Mobile menu rows: full width, hairline separated, plain text (the active page is orange-marked).
const mobileRow =
  "flex min-h-14 items-center justify-between gap-4 px-5 py-3.5 text-[1.06rem] font-medium text-neutral-700 transition-colors hover:bg-tint aria-[current=page]:font-semibold aria-[current=page]:text-orange-deep sm:px-6";

export function MainNav({ items, utility, openAccount, onlineBankingUrl, phone, phoneHref, email, emailHref }: Props) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const isActive = (href: string) => href !== "/" && (pathname === href || pathname.startsWith(href + "/"));

  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenMenu(null);
      setMobileOpen(false);
    };
    const onDown = (e: MouseEvent) => {
      if (openMenu && navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    if (mobileOpen) document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
      document.body.style.overflow = "";
    };
  }, [openMenu, mobileOpen]);

  const close = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <>
      <nav ref={navRef} aria-label="Navigation principale" className="hidden items-center lg:flex">
        <Link href={openAccount.href} className="btn-accent mr-2 min-h-11 gap-1.5 px-3.5 text-sm xl:mr-5 xl:px-5 xl:text-base">
          <Icon name="lock" className="size-5 shrink-0" />
          {openAccount.label}
        </Link>
        <Link href="/" aria-label="Accueil" aria-current={pathname === "/" ? "page" : undefined} className={`${itemClass} px-2.5`}>
          <Icon name="home" className="size-5" />
        </Link>
        <ul className="flex items-center">
          {items.map((item) =>
            item.menu ? (
              <li key={item.href} onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  aria-controls={`menu-${item.href.slice(1)}`}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  className={`${itemClass} ${isActive(item.href) ? "text-white after:scale-x-100" : ""}`}
                >
                  {item.label}
                </button>
                <div
                  id={`menu-${item.href.slice(1)}`}
                  hidden={openMenu !== item.label}
                  className="absolute inset-x-5 top-full grid max-h-[calc(100dvh-8.5rem)] animate-menu grid-cols-[minmax(0,1fr)_19rem] gap-6 overflow-y-auto overscroll-contain rounded-b-sm bg-white p-5 font-[family-name:var(--font-menu)] text-neutral-700 shadow-lift ring-1 ring-neutral-200 [--focus:var(--color-orange-deep)] [--font-display:var(--font-menu)] sm:inset-x-6 lg:inset-x-8 xl:grid-cols-[minmax(0,1fr)_21rem] xl:gap-8 xl:p-6"
                >
                  <div className="flex flex-col">
                    <ul className="grid grid-cols-2 gap-x-2 gap-y-1">
                      {item.menu.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} onClick={close} className="group/l flex h-full items-center gap-4 rounded-sm p-3 hover:bg-tint">
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-tint text-neutral-600 transition-colors group-hover/l:bg-white group-hover/l:text-orange-deep">
                              <Icon name={l.icon} className="size-6" />
                            </span>
                            <span>
                              <span className="block text-[1.05rem] leading-snug font-semibold transition-colors group-hover/l:text-orange-deep">{l.label}</span>
                              {l.description ? <span className="mt-0.5 block text-[0.92rem] leading-snug text-neutral-600">{l.description}</span> : null}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="mx-3 mt-auto border-t border-line pt-4">
                      <Link href={item.href} onClick={close} className="inline-flex items-center gap-2 text-[0.98rem] font-semibold hover:text-orange-deep">
                        Tout l&apos;espace {item.label}
                        <Icon name="chevron" className="size-4 shrink-0" />
                      </Link>
                    </div>
                  </div>
                  <div className="on-dark relative isolate flex min-h-[15rem] flex-col justify-end overflow-hidden rounded-sm bg-night p-6 text-white">
                    {item.menu.promo.image ? (
                      // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                      <img src={item.menu.promo.image} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
                    ) : null}
                    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/60 to-night/0" />
                    <p className="font-display text-2xl font-semibold">{item.menu.promo.title}</p>
                    <p className="mt-1.5 max-w-[38ch] text-base leading-normal text-white/90">{item.menu.promo.text}</p>
                    <Link href={item.menu.promo.cta.href} onClick={close} className="btn-accent mt-4 min-h-11 self-start px-4">
                      {item.menu.promo.cta.label}
                    </Link>
                  </div>
                </div>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined} className={itemClass}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>

      <button
        type="button"
        className="-ml-2 inline-flex size-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="menu-mobile"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <Icon name={mobileOpen ? "close" : "menu"} className="size-6" />
        <span className="sr-only">{mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
      </button>

      <div id="menu-mobile" data-lenis-prevent hidden={!mobileOpen} className="fixed inset-x-0 top-26 bottom-0 z-40 overflow-y-auto bg-white font-[family-name:var(--font-menu)] text-neutral-700 [--font-display:var(--font-menu)] [--focus:var(--color-orange-deep)] lg:hidden">
        <nav aria-label="Navigation mobile">
          <ul className="divide-y divide-neutral-200 border-b border-neutral-200">
            <li>
              <Link href="/" onClick={close} aria-current={pathname === "/" ? "page" : undefined} className={mobileRow}>
                Accueil
              </Link>
            </li>
            {items.map((item) => (
              <li key={item.href}>
                {item.menu ? (
                  <details className="group">
                    <summary className={`${mobileRow} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                      {item.label}
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0 text-neutral-600">
                        <path d="M5 12h14" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" />
                        <path d="M12 5v14" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" className="origin-center transition-transform group-open:scale-y-0" />
                      </svg>
                    </summary>
                    <ul className="bg-tint py-2">
                      <li>
                        <Link href={item.href} onClick={close} className="block px-5 py-3 font-semibold sm:px-6">
                          Tout l&apos;espace {item.label}
                        </Link>
                      </li>
                      {item.menu.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} onClick={close} className="flex min-h-12 items-center gap-3.5 px-5 py-2.5 hover:text-orange-deep sm:px-6">
                            <Icon name={l.icon} className="size-5 shrink-0 text-neutral-600" />
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={close} aria-current={isActive(item.href) ? "page" : undefined} className={mobileRow}>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <div className="container-sb flex flex-col gap-6 py-7">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3">
              {utility.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="text-neutral-700 underline-offset-4 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t border-neutral-200 pt-6">
              <a href={phoneHref} className="flex items-center gap-2 font-semibold">
                <Icon name="phone" className="size-5 shrink-0" />
                {phone}
              </a>
              <a href={emailHref} className="flex items-center gap-2 font-semibold break-all">
                <Icon name="mail" className="size-5 shrink-0" />
                {email}
              </a>
            </div>
            <a href={onlineBankingUrl} rel="noopener noreferrer" className="btn-primary">
              <Icon name="lock" className="size-5 shrink-0" />
              Ma banque en ligne
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
