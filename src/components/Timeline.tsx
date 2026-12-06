export function Timeline({ items }: { items: { year: string; text: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl bg-sb-300 ring-1 ring-sb-300 sm:grid-cols-2 lg:grid-cols-5">
      {items.map((m) => (
        <li key={m.year} className="bg-white p-6">
          <p className="font-display text-2xl font-semibold text-sb-900">{m.year}</p>
          <p className="mt-2 text-neutral-700">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
