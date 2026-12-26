/**
 * One long, low wave, filled below its curve with the current colour (text-…). The box stretches to the
 * full width; its height comes from `className`.
 */
export function Wave({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 52" preserveAspectRatio="none" aria-hidden="true" className={`pointer-events-none absolute inset-x-0 w-full ${className}`}>
      <path d="M0 32C95 10 195 0 295 0C575 0 800 50 1160 50C1290 50 1380 36 1440 17V52H0Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Wavy top and bottom edges for a grey section standing between white ones; kept for sections without any
 * picture. The section must be `relative isolate overflow-hidden`. When it is the last of the page, only the
 * top edge shows: the footer brings its own wave.
 */
export function SectionWaves({ className = "" }: { className?: string }) {
  const edge = `-z-10 h-8 text-white sm:h-10 lg:h-14 ${className}`;
  return (
    <>
      <Wave className={`-top-px rotate-180 ${edge}`} />
      <Wave className={`-bottom-px in-[main>:last-child]:hidden ${edge}`} />
    </>
  );
}
