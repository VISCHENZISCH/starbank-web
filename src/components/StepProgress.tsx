export function StepProgress({ value, max }: { value: number; max: number }) {
  return (
    <div aria-hidden="true" className="h-3.5 overflow-hidden rounded-xs bg-neutral-200">
      <div
        className="relative h-full overflow-hidden rounded-xs border border-orange-deep bg-orange transition-[width] duration-1000"
        style={{ width: `${(value / max) * 100}%` }}
      >
        <div className="stripes absolute inset-y-0 right-0 -left-5 animate-stripes motion-reduce:animate-none" />
      </div>
    </div>
  );
}
