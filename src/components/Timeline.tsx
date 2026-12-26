/** Milestones in one row, hairlines between them: year, then a short sentence. */
export function Timeline({ items }: { items: { year: string; text: string }[] }) {
  return (
    <div className="ruled">
      <ol className="sm:grid-cols-2 lg:grid-cols-5">
        {items.map((m) => (
          <li key={m.year} className="py-6 sm:max-lg:last:odd:col-span-2">
            <p className="amount text-2xl text-navy">{m.year}</p>
            <p className="mt-2 text-neutral-700">{m.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
