export function KeyFigures({ figures }: { figures: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-px overflow-hidden rounded-sm bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-4">
      {figures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse border-t-[3px] border-orange bg-white p-6">
          <dt className="mt-1 text-neutral-700">{f.label}</dt>
          <dd className="amount text-3xl text-navy">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}
