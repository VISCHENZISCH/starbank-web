type Props = { id: string; title: string; text?: string; className?: string };

export function SectionHeading({ id, title, text, className = "" }: Props) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <h2 id={id} className="text-3xl leading-tight font-semibold sm:text-4xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-lg text-neutral-700">{text}</p> : null}
    </div>
  );
}
