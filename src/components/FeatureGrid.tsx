import type { Feature } from "@/content/types";
import { Icon } from "./Icon";

/** Icon + title + text, laid out flat: a hairline on top of each item, no boxes. */
export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-x-10 gap-y-2 sm:gap-y-8 ${cols}`}>
      {items.map((f) => (
        <li key={f.title} className="flex gap-4 border-t border-line pt-6 pb-4 sm:block sm:pb-0 [--icon-accent:var(--color-orange-deep)]">
          <Icon name={f.icon} className="size-8 shrink-0 text-navy" />
          <div>
            <h3 className="text-lg font-semibold sm:mt-4">{f.title}</h3>
            <p className="mt-1 text-neutral-700 sm:mt-2">{f.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
