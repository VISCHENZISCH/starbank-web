import type { Feature } from "@/content/types";
import { Icon } from "./Icon";

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  const cols = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[columns];
  return (
    <div className="ruled">
      <ul className={cols}>
        {items.map((f) => (
          <li key={f.title} className={`flex gap-4 py-6 sm:block sm:py-7 ${columns === 3 ? "sm:max-lg:last:odd:col-span-2" : ""}`}>
            <Icon name={f.icon} className="size-8 shrink-0 text-navy" />
            <div>
              <h3 className="text-lg font-semibold sm:mt-4">{f.title}</h3>
              {f.soon ? <p className="text-sm font-semibold text-orange-deep">Bientôt disponible</p> : null}
              <p className="mt-1 text-neutral-700 sm:mt-2">{f.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
