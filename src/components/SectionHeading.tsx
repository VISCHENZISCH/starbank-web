type Props = { id: string; title: string; text?: string; className?: string };

export function SectionHeading({ id, title, text, className = "" }: Props) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 id={id} className="h-sub title-rule">
        {title}
      </h2>
      {text ? <p className="mt-4 text-lg text-neutral-700">{text}</p> : null}
    </div>
  );
}
