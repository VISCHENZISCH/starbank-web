import Link from "next/link";
import type { NavLink } from "@/content/types";
import { Icon } from "./Icon";

export type NotSent = { title: string; text: string; action: NavLink };

/**
 * Shown after a form is submitted: online sending is not available on this static site,
 * so we say plainly that nothing was sent and where to go instead.
 * Render it inside an always-present role="status" container so screen readers announce it.
 */
export function NotSentNotice({ notice }: { notice: NotSent }) {
  return (
    <div className="rounded-sm bg-tint p-5 text-left ring-1 ring-line [--icon-accent:var(--color-orange-deep)]">
      <p className="flex items-center gap-2 font-semibold text-navy">
        <Icon name="clock" className="size-5 shrink-0" />
        {notice.title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-neutral-700">{notice.text}</p>
      <Link href={notice.action.href} className="text-link mt-3 inline-block text-sm">
        {notice.action.label}
      </Link>
    </div>
  );
}
