"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { MainNavItem, NavLink } from "@/content/types";
import { Icon } from "./Icon";
import { Orbits } from "./Visuals";

type Props = {
  items: MainNavItem[];
  utility: NavLink[];
  openAccount: NavLink;
  onlineBankingUrl: string;
  phone: string;
  phoneHref: string;
};

const itemClass =
  "relative flex h-20 items-center px-3 text-[0.95rem] font-semibold text-ink transition-colors hover:text-sb-900 aria-[current=page]:text-sb-900 aria-expanded:text-sb-900 after:absolute after:inset-x-3 after:bottom-5 after:h-[3px] after:rounded-full after:scale-x-0 after:bg-sb-900 after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 aria-expanded:after:scale-x-100 xl:px-4";

export function MainNav({ items, utility, openAccount, onlineBankingUrl, phone, phoneHref }: Props) {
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
        <Link href={openAccount.href} className="btn-primary on-dark mr-2 min-h-11 px-5">
          <Icon name="user" className="size-5" />
          {openAccount.label}
        </Link>
        <ul className="flex items-center">
          <li>
            <Link href="/" aria-current={pathname === "/" ? "page" : undefined} className={itemClass}>
              <Icon name="home" className="size-5" />
              <span className="sr-only">Accueil</span>
            </Link>
          </li>
          {items.map((item) =>
            item.menu ? (
              <li key={item.href} onMouseEnter={() => setOpenMenu(item.label)} onMouseLeave={() => setOpenMenu(null)}>
                <button
                  type="button"
                  aria-expanded={openMenu === item.label}
                  aria-controls={`menu-${item.href.slice(1)}`}
                  onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                  className={`${itemClass} ${isActive(item.href) ? "text-sb-900" : ""}`}
                >
                  {item.label}
                </button>
                <div
                  id={`menu-${item.href.slice(1)}`}
                  hidden={openMenu !== item.label}
                  className="absolute inset-x-4 top-[calc(100%+0.5rem)] grid grid-cols-[1fr_19rem] rounded-3xl bg-white shadow-lift ring-1 ring-sb-50 before:absolute before:inset-x-0 before:-top-3 before:h-3 sm:inset-x-6 lg:inset-x-8"
                >
                  <div className="p-8">
                    <Link
                      href={item.href}
                      onClick={close}
                      className="text-link font-display text-lg"
                    >
                      Tout l&apos;espace {item.label}
                    </Link>
                    <ul className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1">
                      {item.menu.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} onClick={close} className="group/l flex items-start gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-sb-50">
                            <Icon name="star" className="mt-1 size-3.5 shrink-0 opacity-0 transition-opacity group-hover/l:opacity-100" />
                            <span>
                              <span className="block font-semibold text-ink">{l.label}</span>
                              {l.description ? <span className="mt-0.5 block text-sm text-neutral-600">{l.description}</span> : null}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="on-dark relative m-2 flex flex-col justify-end overflow-hidden rounded-[1.25rem] bg-sb-900 p-7 text-white">
                    <Orbits className="pointer-events-none absolute -top-40 -right-40 size-96" />
                    <p className="relative font-display text-2xl font-semibold tracking-tight">{item.menu.promo.title}</p>
                    <p className="relative mt-2 text-sm leading-relaxed">{item.menu.promo.text}</p>
                    <Link href={item.menu.promo.cta.href} onClick={close} className="btn-light relative mt-6 self-start">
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
        className="inline-flex size-11 items-center justify-center rounded-full text-sb-900 hover:bg-sb-50 lg:hidden"
        aria-expanded={mobileOpen}
        aria-controls="menu-mobile"
        onClick={() => setMobileOpen((v) => !v)}
      >
        <Icon name={mobileOpen ? "close" : "menu"} className="size-6" />
        <span className="sr-only">{mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
      </button>

      <div id="menu-mobile" hidden={!mobileOpen} className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto border-t border-neutral-200 bg-white lg:hidden">
        <nav aria-label="Navigation mobile" className="container-sb flex flex-col gap-6 py-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <a href={onlineBankingUrl} rel="noopener noreferrer" className="btn-primary">
              <Icon name="lock" className="size-4" />
              Ma banque en ligne
            </a>
            <Link href={openAccount.href} onClick={close} className="btn-outline">
              {openAccount.label}
            </Link>
          </div>
          <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
            {items.map((item) => (
              <li key={item.href}>
                {item.menu ? (
                  <details className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      {item.label}
                      <Icon name="chevron" className="size-5 rotate-90 text-sb-900 transition-transform group-open:-rotate-90" />
                    </summary>
                    <ul className="mb-4 rounded-2xl bg-sb-50 py-1">
                      <li>
                        <Link href={item.href} onClick={close} className="block px-4 py-3 text-sm font-bold text-sb-900">
                          Tout l&apos;espace {item.label}
                        </Link>
                      </li>
                      {item.menu.links.map((l) => (
                        <li key={l.label}>
                          <Link href={l.href} onClick={close} className="block px-4 py-3 text-sm text-ink">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={item.href} onClick={close} className="flex items-center justify-between py-4 text-lg font-semibold text-ink">
                    {item.label}
                    <Icon name="chevron" className="size-5 text-sb-900" />
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
            {utility.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={close} className="text-neutral-700 underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <a href={phoneHref} className="flex items-center gap-2 font-bold text-sb-900">
            <Icon name="phone" className="size-4" />
            {phone}
          </a>
        </nav>
      </div>
    </>
  );
}
