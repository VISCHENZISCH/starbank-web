const stripes = "repeating-linear-gradient(120deg, transparent 0 9px, rgb(255 255 255 / 0.45) 9px 15px)";

export function StepProgress({ value, max }: { value: number; max: number }) {
  return (
    <div aria-hidden="true" className="h-3.5 overflow-hidden rounded-xs bg-neutral-200">
      <div
        className="h-full rounded-xs bg-orange ring-1 ring-orange-deep transition-[width] duration-1000 ring-inset"
        style={{ width: `${(value / max) * 100}%`, backgroundImage: stripes }}
      />
    </div>
  );
}
