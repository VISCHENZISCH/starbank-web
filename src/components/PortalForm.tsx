"use client";

import { useEffect, useId, useState, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./Icon";
import { Logo } from "./Logo";
import { SectionStar } from "./SectionStar";

type FieldProps = ComponentProps<"input"> & { label: string; hint?: string; error?: string };

export function Field({ label, hint, error, type, className = "", ...input }: FieldProps) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const secret = type === "password";
  const note = error || hint;
  return (
    <div className={className}>
      <div className="flex items-end justify-between gap-4">
        <label htmlFor={id} className="font-semibold text-navy">
          {label}
        </label>
        {secret ? (
          <button type="button" aria-pressed={visible} onClick={() => setVisible((v) => !v)} className="text-link cursor-pointer text-sm">
            {visible ? "Masquer" : "Afficher"}
          </button>
        ) : null}
      </div>
      <input
        {...input}
        id={id}
        type={secret && visible ? "text" : type}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? `${id}-note` : undefined}
        className={`field text-[1rem] ${error ? "ring-2 ring-danger" : ""}`}
      />
      {note ? (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? "text-danger" : "text-neutral-600"}`}>
          {note}
        </p>
      ) : null}
    </div>
  );
}

export function CodeField(props: Omit<FieldProps, "type">) {
  return <Field {...props} inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]{6,7}" maxLength={7} required />;
}

export function FormError({ children }: { children: ReactNode }) {
  return (
    <div role="alert" className="empty:hidden">
      {children ? (
        <p className="flex items-start gap-3 rounded-sm bg-[#fdeeec] p-4 text-danger">
          <Icon name="alert" className="mt-0.5 size-5 shrink-0" />
          <span>{children}</span>
        </p>
      ) : null}
    </div>
  );
}

/** Chaque nouvel écran s'affiche depuis le haut, même si le précédent était défilé (mobile). */
export function useScrollTop() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);
}

type ScreenProps = { title: string; text: string; logo?: boolean; aside?: ReactNode; children: ReactNode };

/** Écran du portail : le propos à gauche, la saisie à droite sur fond blanc. */
export function PortalScreen({ title, text, logo = false, aside, children }: ScreenProps) {
  useScrollTop();
  return (
    <div className="relative isolate flex-1 overflow-hidden">
      <SectionStar />
      <div className="container-sb grid gap-x-16 gap-y-8 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-20">
        <div>
          {logo ? <Logo size="form" className="mb-8 lg:mb-10" /> : null}
          <h1 className="h-section">{title}</h1>
          <p className="mt-4 max-w-[46ch] text-lg text-neutral-700">{text}</p>
          {aside ? <div className="mt-8 hidden lg:block">{aside}</div> : null}
        </div>
        <div className="rounded-sm bg-white p-5 ring-1 ring-line sm:p-8">{children}</div>
        {aside ? <div className="lg:hidden">{aside}</div> : null}
      </div>
    </div>
  );
}
