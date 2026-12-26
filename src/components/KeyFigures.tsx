/** Key figures in one row, separated by hairlines: large tabular number, short label under it. */
export function KeyFigures({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <div className="ruled">
      <dl className="sm:grid-cols-2 lg:grid-cols-4">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col py-6 lg:py-8">
            <dt className="mt-1 text-neutral-700">{f.label}</dt>
            <dd className="amount order-first text-3xl text-navy">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
