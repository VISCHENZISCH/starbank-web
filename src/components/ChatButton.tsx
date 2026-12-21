import Link from "next/link";
import { Icon } from "./Icon";

/** Floating shortcut to the contact page, bottom right on every page. */
export function ChatButton() {
  return (
    <Link
      href="/contact"
      aria-label="Nous écrire"
      title="Nous écrire"
      className="fixed right-5 bottom-5 z-30 flex size-14 items-center justify-center rounded-full bg-gold text-night shadow-float ring-4 ring-white/80 transition-[background-color,translate] duration-200 [--icon-accent:var(--color-night)] hover:-translate-y-0.5 hover:bg-gold-bright sm:right-8 sm:bottom-8"
    >
      <Icon name="chat" className="size-7" />
    </Link>
  );
}
