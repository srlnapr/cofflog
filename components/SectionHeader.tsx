interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  id?: string;
}

export function SectionHeader({ number, title, subtitle, id }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <p className="font-mono text-xs tracking-[0.12em] uppercase text-accent mb-3">
        {number}
      </p>
      <h2
        id={id}
        className="font-serif text-[32px] sm:text-[40px] leading-[1.12] tracking-[-0.02em] text-text"
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-[17px] leading-[1.65] text-text-muted">
          {subtitle}
        </p>
      )}
    </div>
  );
}
