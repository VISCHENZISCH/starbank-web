import Link from "next/link";
import type { ReactNode } from "react";
import { contactSection } from "@/content/contact";
import { Icon } from "./Icon";

// Actions sit on the ring around the photo, on its right half, from -64° to +64°.
const angles = [-64, -32, 0, 32, 64];

// btn/shift: the round button and the offset that centres it on the ring (half its width).
// ring: how far the ring sits outside the photo, half a button plus a light gap, so the buttons
// rest on the ring beside the photo instead of over it.
const sizes = {
  md: {
    box: "size-28 min-[380px]:size-44 sm:size-60",
    ring: "-inset-8 min-[380px]:-inset-[2.125rem] sm:-inset-10",
    btn: "size-11 min-[380px]:size-12 sm:size-14",
    shift: "-translate-x-[1.375rem] min-[380px]:-translate-x-6 sm:-translate-x-7",
    icon: "size-5 min-[380px]:size-6 sm:size-7",
    label: "text-xs sm:text-sm",
    pad: "pl-8 pr-32 min-[380px]:pl-9 min-[380px]:pr-36 sm:pl-10 sm:pr-48",
  },
  lg: {
    box: "size-36 min-[380px]:size-44 sm:size-64 lg:size-72",
    ring: "-inset-8 min-[380px]:-inset-[2.125rem] sm:-inset-10",
    btn: "size-11 min-[380px]:size-12 sm:size-14",
    shift: "-translate-x-[1.375rem] min-[380px]:-translate-x-6 sm:-translate-x-7",
    icon: "size-5 min-[380px]:size-6 sm:size-7",
    label: "text-xs sm:text-sm",
    pad: "pl-8 pr-32 min-[380px]:pl-9 min-[380px]:pr-36 sm:pl-10 sm:pr-48",
  },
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
    <div className={`flex ${s.pad} ${className}`}>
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
                  <span className={`flex ${s.btn} shrink-0 items-center justify-center rounded-full bg-navy ring-1 ring-white/30 transition-colors group-hover:bg-gold group-hover:text-night group-hover:[--icon-accent:var(--color-night)]`}>
                    <Icon name={a.icon} className={s.icon} />
                  </span>
                  <span className={`${s.label} font-semibold tracking-[0.1em] whitespace-nowrap text-white uppercase group-hover:text-gold`}>{a.label}</span>
                </SmartLink>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
