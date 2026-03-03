export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  centered = true,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "text-center" : ""}>
      {eyebrow && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary-500">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-3xl font-bold text-warm-800 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-lg text-warm-500 mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
