type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className={`section-title ${light ? "text-white" : "text-navy"}`}>{title}</h2>
      {description && (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${light ? "text-white/70" : "text-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
