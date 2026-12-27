interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl';
  return (
    <div className={alignClass}>
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
      <h2
        className={`mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-ivory' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-ivory/80' : 'text-navy/75'}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
