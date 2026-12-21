/** Milestones in one row, a hairline above each: year, then a short sentence. */
export function Timeline({ items }: { items: { year: string; text: string }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((m) => (
        <li key={m.year} className="border-t border-line pt-5 pb-4">
          <p className="amount text-2xl text-navy">{m.year}</p>
          <p className="mt-2 text-neutral-700">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
