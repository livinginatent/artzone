type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
};

export function SectionHeading({ eyebrow, title, intro }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.32em] text-accent">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-serif text-5xl font-medium leading-none tracking-tight text-foreground md:text-7xl">
        {title}
      </h1>
      {intro ? (
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{intro}</p>
      ) : null}
    </div>
  );
}
