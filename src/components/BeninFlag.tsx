/** Flag of Benin (3:2): green band at the hoist (2/5), yellow over red. Decorative: label it next to it. */
export function BeninFlag({ className = "h-4 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 15 10" aria-hidden="true" className={`shrink-0 rounded-[2px] ring-1 ring-white/30 ${className}`}>
      <rect width="15" height="10" fill="#e8112d" />
      <rect width="15" height="5" fill="#fcd116" />
      <rect width="6" height="10" fill="#008751" />
    </svg>
  );
}
