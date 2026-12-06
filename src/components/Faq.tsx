import type { FaqItem } from "@/content/types";
import { Icon } from "./Icon";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <ul className="divide-y divide-sb-300 border-y border-sb-300">
      {items.map((item) => (
        <li key={item.question}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-sb-900 [&::-webkit-details-marker]:hidden">
              {item.question}
              <Icon name="chevron" className="size-5 shrink-0 rotate-90 transition-transform group-open:-rotate-90" />
            </summary>
            <p className="max-w-[70ch] pb-6 text-neutral-700">{item.answer}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
