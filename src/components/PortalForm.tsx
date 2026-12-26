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
        <label htmlFor={id} className="field-label text-neutral-600">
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
        className={`field-line ${error ? "border-solid border-danger" : ""}`}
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
          <Icon name="alert" className="size-6 shrink-0" />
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

type ScreenProps = { title: string; text: string; image: string; logo?: boolean; aside?: ReactNode; children: ReactNode };

/** Écran du portail : le propos sur une photo à gauche, la saisie à droite sur fond blanc. */
export function PortalScreen({ title, text, image, logo = false, aside, children }: ScreenProps) {
  useScrollTop();
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      {/* La photo descend jusque sous la vague du pied de page (espace réservé : globals.css). */}
      <div className="on-dark relative isolate flex flex-col justify-end overflow-hidden bg-night text-white lg:-mb-12">
        <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[50%_0%] lg:object-[50%_25%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/75 to-night/25" />
        <div className={`w-full px-5 ${logo ? "pt-44" : "pt-28"} pb-8 sm:px-6 lg:ml-auto lg:max-w-[40rem] lg:px-8 lg:pt-20 lg:pb-28`}>
          {logo ? <Logo inverted size="form" className="mb-6 lg:mb-8" /> : null}
          <h1 className="h-section text-white">{title}</h1>
          <p className="mt-3 max-w-[42ch] text-lg text-white/90">{text}</p>
          {aside ? <div className="mt-6 max-w-[46ch] text-white/90">{aside}</div> : null}
        </div>
      </div>
      <div className="relative isolate overflow-hidden">
        <SectionStar className="max-sm:w-20" />
        <div className="w-full max-w-[40rem] px-5 pt-16 pb-10 sm:px-6 lg:min-h-[42rem] lg:px-16 lg:py-20">{children}</div>
      </div>
    </div>
  );
}
