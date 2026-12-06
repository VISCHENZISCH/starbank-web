import type { Feature } from "@/content/types";
import { Icon } from "./Icon";

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <ul className={`grid gap-3 sm:gap-5 ${cols}`}>
      {items.map((f) => (
        <li key={f.title} className="flex gap-4 rounded-2xl bg-white p-5 ring-1 ring-sb-300 sm:block sm:p-6">
          <Icon name={f.icon} className="size-8 shrink-0 text-sb-900 sm:size-10" />
          <div>
          <h3 className="text-lg font-semibold sm:mt-5">{f.title}</h3>
          <p className="mt-1 text-neutral-700 sm:mt-2">{f.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
