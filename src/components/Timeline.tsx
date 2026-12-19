export function Timeline({ items }: { items: { year: string; text: string }[] }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-sm bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-5">
      {items.map((m) => (
        <li key={m.year} className="bg-white p-6">
          <p className="font-display text-3xl font-semibold text-navy">{m.year}</p>
          <span aria-hidden="true" className="mt-3 block h-[3px] w-8 bg-orange" />
          <p className="mt-3 text-neutral-700">{m.text}</p>
        </li>
      ))}
    </ol>
  );
}
