import type { TextSection } from "@/content/types";

export function TextSections({ sections }: { sections: TextSection[] }) {
  return (
    <div className="max-w-3xl space-y-12">
      {sections.map((s) => (
        <section key={s.title} id={s.id} aria-labelledby={s.id ? `${s.id}-titre` : undefined}>
          <h2 id={s.id ? `${s.id}-titre` : undefined} className="text-2xl font-semibold sm:text-3xl">
            {s.title}
          </h2>
          <div className="mt-4 space-y-3 text-lg leading-relaxed text-neutral-700">
            {s.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
