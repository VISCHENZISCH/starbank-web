import { useId } from "react";

const ARROW = "M38 22H50a2 2 0 0 1 2 2V42H58.2a1.6 1.6 0 0 1 1.2 2.7L45.2 60.2a1.6 1.6 0 0 1-2.4 0L28.6 44.7A1.6 1.6 0 0 1 29.8 42H36V24a2 2 0 0 1 2-2Z";

export function DepositIcon({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
        <path d="M0 0h64v64H0z" fill="#fff" />
        <path d={ARROW} stroke="#000" strokeWidth="5" />
      </mask>
      <g mask={`url(#${id})`} className="fill-white">
        <path d="M4 9a15 5.5 0 0 1 30 0v10a15 5.5 0 0 1-30 0Z" />
        {[22.5, 32, 41.5].map((y) => (
          <path key={y} d={`M4 ${y}a15 5.5 0 0 0 30 0v6a15 5.5 0 0 1-30 0Z`} />
        ))}
      </g>
      <path d={ARROW} className="fill-orange" />
      <path d="M41.5 45V30H48M41.5 37.4H46.8" fill="none" className="stroke-night" strokeWidth="3.2" />
    </svg>
  );
}

export function WithdrawIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path d="M12 6H52a6 6 0 0 1 6 6V24a6 6 0 0 1-6 6H50V20a2 2 0 0 0 0-4H14a2 2 0 0 0 0 4V30H12a6 6 0 0 1-6-6V12a6 6 0 0 1 6-6Z" className="fill-white" />
      <path d="M18 20H46V52a6 6 0 0 1-6 6H24a6 6 0 0 1-6-6Z" className="fill-orange" />
      <path d="M32 30V45M25.5 39 32 45.5 38.5 39" fill="none" className="stroke-night" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
