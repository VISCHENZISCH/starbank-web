export function KeyFigures({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-2xl bg-sb-300 ring-1 ring-sb-300 sm:grid-cols-2 lg:grid-cols-4">
      {figures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse bg-white p-6">
          <dt className="mt-1 text-neutral-700">{f.label}</dt>
          <dd className="font-display text-3xl font-semibold tracking-tight text-sb-900">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
