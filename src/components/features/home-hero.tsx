import { Link } from "@/i18n/navigation";

type HomeHeroProps = {
  eyebrow: string;
  title: string;
  intro: string;
  primary: string;
  secondary: string;
};

export function HomeHero({
  eyebrow,
  title,
  intro,
  primary,
  secondary,
}: HomeHeroProps) {
  return (
    <section
      className="surface-dark relative overflow-hidden bg-cover bg-center py-24 text-surface md:py-32"
      style={{
        backgroundImage:
          "linear-gradient(90deg, rgba(31, 27, 22, 0.82), rgba(31, 27, 22, 0.34)), url('/images/__M_4767.jpg')",
      }}
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-medium eyebrow text-sand">
            {eyebrow}
          </p>
          <h1 className="font-serif text-6xl font-medium leading-none tracking-tight md:text-8xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-linen">
            {intro}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              className="bg-surface px-5 py-3 text-sm text-foreground transition-colors duration-150 hover:bg-sand active:bg-line"
              href="/symposiums"
            >
              {primary}
            </Link>
            <Link
              className="border border-surface px-5 py-3 text-sm transition-colors duration-150 hover:bg-surface hover:text-foreground active:bg-sand"
              href="/artists"
            >
              {secondary}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
