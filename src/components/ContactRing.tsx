import Link from "next/link";
import type { ReactNode } from "react";
import { contactSection } from "@/content/contact";
import { Icon } from "./Icon";

// Actions sit on the ring around the photo, on its right half, from -64° to +64°.
const angles = [-64, -32, 0, 32, 64];

// The ring layout shows from sm (below, see the quick-action row). btn/shift: the round button and the
// offset that centres it on the ring (half its width). ring: how far the ring sits outside the photo,
// half a button plus a light gap, so the buttons rest on the ring beside the photo, not over it.
const ringParts = { ring: "-inset-10", btn: "size-14", shift: "-translate-x-7", icon: "size-7", label: "text-sm", pad: "pl-10 pr-48" };
const sizes = {
  md: { ...ringParts, box: "size-60" },
  lg: { ...ringParts, box: "size-64 lg:size-72" },
};

/** Internal routes go through next/link, tel:, mailto: and #anchors stay plain links. */
export function SmartLink({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

/** Round photo in a thin ring, with the contact actions placed on the ring (labels on the right). For dark surfaces. */
export function ContactRing({ size = "lg", faqHref = "#faq", className = "" }: { size?: keyof typeof sizes; faqHref?: string; className?: string }) {
  const s = sizes[size];
  return (
    <>
      {/* Mobile: the photo full width, then the actions as quick actions (one row of five, 3 + 2 when narrow). */}
      <div className={`sm:hidden ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
        <img src={contactSection.image} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
        <ul aria-label="Nous joindre" className="flex flex-wrap justify-center border-b border-white/15 min-[380px]:grid min-[380px]:grid-cols-5">
          {contactSection.actions.map((a) => (
            <li key={a.label} className="basis-1/3 min-[380px]:min-w-0">
              <SmartLink
                href={a.href === "#faq" ? faqHref : a.href}
                className="flex min-h-20 flex-col items-center justify-center gap-2 px-1 text-white transition-colors active:text-orange [--icon-accent:var(--color-orange)] hover:text-orange"
              >
                <Icon name={a.icon} className="size-7" />
                <span className="text-[0.6875rem] font-semibold tracking-[0.02em] whitespace-nowrap uppercase">{a.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </div>

      <div className={`hidden sm:flex ${s.pad} ${className}`}>
      <div className={`relative ${s.box}`}>
        <div aria-hidden="true" className={`absolute rounded-full ring-1 ring-white/25 ${s.ring}`} />
        {/* eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer */}
        <img src={contactSection.image} alt="" loading="lazy" className="size-full rounded-full object-cover shadow-[0_24px_60px_-20px_rgb(0_0_0/0.7)]" />
        <ul aria-label="Nous joindre" className={`absolute ${s.ring}`}>
          {contactSection.actions.map((a, i) => {
            const rad = (angles[i] * Math.PI) / 180;
            const href = a.href === "#faq" ? faqHref : a.href;
            return (
              <li
                key={a.label}
                className={`absolute -translate-y-1/2 ${s.shift}`}
                style={{ left: `${50 + 50 * Math.cos(rad)}%`, top: `${50 + 50 * Math.sin(rad)}%` }}
              >
                <SmartLink href={href} className="group flex items-center gap-3">
                  <span className={`flex ${s.btn} shrink-0 items-center justify-center rounded-full bg-navy ring-1 ring-white/30 transition-colors group-hover:bg-orange group-hover:text-night group-hover:[--icon-accent:var(--color-night)]`}>
                    <Icon name={a.icon} className={s.icon} />
                  </span>
                  <span className={`${s.label} font-semibold tracking-[0.1em] whitespace-nowrap text-white uppercase group-hover:text-orange`}>{a.label}</span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
    </>
  );
}
