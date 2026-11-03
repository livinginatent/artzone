import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import type { Symposium } from "@/types/content";

type HomeSymposiumsProps = {
  intro: string;
  latestLabel: string;
  linkLabel: string;
  symposiums: Symposium[];
  title: string;
};

function year(symposium: Symposium) {
  return new Date(symposium.date).getUTCFullYear();
}

export function HomeSymposiums({
  intro,
  latestLabel,
  linkLabel,
  symposiums,
  title,
}: HomeSymposiumsProps) {
  const [latest, ...earlier] = symposiums;

  if (!latest) return null;

  return (
    <section className="bg-foreground py-20 text-surface md:py-28">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-serif text-5xl font-medium leading-none md:text-7xl">
              {title}
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#e7d8c2]/85">{intro}</p>
          </div>
          <Link
            className="inline-flex shrink-0 items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#e7d8c2] transition hover:text-surface"
            href="/symposiums"
          >
            {linkLabel}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <Link className="group block" href={`/symposiums/${latest.slug}`}>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#2b251f]">
              {latest.coverImage ? (
                <Image
                  alt=""
                  className="object-cover opacity-90 transition duration-[1.2s] ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  src={latest.coverImage}
                />
              ) : null}
              <span className="absolute left-5 top-5 bg-surface px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.26em] text-foreground">
                {latestLabel}
              </span>
            </div>
            <p className="mt-6 text-xs uppercase tracking-[0.26em] text-[#c9a68b]">
              {year(latest)} · {latest.location}
            </p>
            <h3 className="mt-3 font-serif text-4xl font-medium leading-none md:text-5xl">
              {latest.title}
            </h3>
            <p className="mt-4 line-clamp-3 leading-7 text-surface/70">
              {latest.description}
            </p>
          </Link>

          {earlier.length > 0 ? (
            <ul className="border-b border-surface/15">
              {earlier.map((symposium) => (
                <li key={symposium.slug}>
                  <Link
                    className="group grid grid-cols-[4.5rem_1fr_auto] items-baseline gap-4 border-t border-surface/15 py-6 transition hover:bg-surface/[0.03] md:grid-cols-[5.5rem_1fr_auto]"
                    href={`/symposiums/${symposium.slug}`}
                  >
                    <span className="font-serif text-2xl italic text-[#c9a68b] md:text-3xl">
                      {year(symposium)}
                    </span>
                    <span>
                      <span className="block font-serif text-2xl font-medium leading-tight md:text-3xl">
                        {symposium.title}
                      </span>
                      <span className="mt-1 block text-sm text-surface/60">
                        {symposium.location}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-surface/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-surface"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
