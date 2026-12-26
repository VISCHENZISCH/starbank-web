"use client";

import { useEffect, useId, useState, type ComponentProps, type ReactNode } from "react";
import { Icon } from "./Icon";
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
        <p id={`${id}-note`} className={`mt-2 text-lg ${error ? "text-danger" : "text-neutral-600"}`}>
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

type ScreenProps = { title: string; text: string; image: string; wide?: boolean; aside?: ReactNode; children: ReactNode };

/** Écran du portail : le propos sur une photo à gauche, la saisie à droite sur fond blanc. */
export function PortalScreen({ title, text, image, wide = false, aside, children }: ScreenProps) {
  useScrollTop();
  return (
    <div className="grid flex-1 lg:grid-cols-2">
      {/* La photo descend jusque sous la vague du pied de page (espace réservé : globals.css). */}
      <div className="on-dark relative isolate flex flex-col justify-end overflow-hidden bg-night text-white lg:-mb-12">
        <img src={image} alt="" className="absolute inset-0 -z-20 size-full object-cover object-[56%_0%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-night from-25% via-night/85 via-60% to-night/45" />
        <div className={`w-full px-5 pb-8 sm:px-6 lg:pt-20 ${wide ? "pt-36 lg:px-12 lg:pb-18" : "pt-28 lg:ml-auto lg:max-w-[40rem] lg:px-8 lg:pb-28"}`}>
          <h1 className={wide ? "text-[2.4rem] leading-[1.08] font-semibold text-white sm:text-5xl xl:text-6xl" : "h-section text-white"}>{title}</h1>
          <p className={`text-white/90 ${wide ? "mt-4 text-lg leading-relaxed text-pretty xl:text-xl xl:leading-relaxed" : "mt-3 max-w-[42ch] text-lg"}`}>{text}</p>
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
