import type { Feature } from "@/content/types";
import { Icon } from "./Icon";

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-5 ${cols}`}>
      {items.map((f) => (
        <li key={f.title} className="rounded-2xl bg-white p-6 ring-1 ring-sb-300">
          <Icon name={f.icon} className="size-10 text-sb-900" />
          <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
          <p className="mt-2 text-neutral-700">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}
