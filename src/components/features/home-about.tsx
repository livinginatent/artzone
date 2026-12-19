import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import type { AboutPage, HomePage } from "@/types/content";

type HomeAboutProps = {
  eyebrow: string;
  figures: HomePage["aboutFigures"];
  figuresLabel?: string;
  highlights: AboutPage["homeHighlights"];
  linkLabel: string;
  summary: string;
};

/** One framed sheet: the summary, a solid band with the founding figures, then the highlights. */
export function HomeAbout({
  eyebrow,
  figures,
  figuresLabel,
  highlights,
  linkLabel,
  summary,
}: HomeAboutProps) {
  return (
    <section aria-labelledby="home-about-title">
      <Container className="py-20 md:py-28">
        <div className="border border-line bg-surface">
          <div className="flex flex-col items-center px-5 py-12 text-center sm:px-10 md:py-20">
            <h2 className="text-xs font-medium eyebrow text-accent" id="home-about-title">
              {eyebrow}
            </h2>
            <p className="mt-6 max-w-4xl text-balance font-serif text-3xl leading-tight md:text-5xl">
              {summary}
            </p>
            <Link
              className="mt-8 inline-flex min-h-11 items-center gap-2 bg-foreground px-6 py-3 text-sm text-surface transition-colors duration-150 hover:bg-accent active:bg-ink-raised md:mt-10"
              href="/about"
            >
              {linkLabel}
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          {figures.length > 0 ? (
            <div className="bg-accent py-10 text-center text-surface md:py-14">
              {figuresLabel ? (
                <h3 className="px-5 font-serif text-xl italic text-sand md:text-3xl">
                  {figuresLabel}
                </h3>
              ) : null}
              <dl className="mt-6 flex divide-x divide-surface/25 md:mt-8">
                {figures.map((figure, index) => (
                  <div className="flex flex-1 flex-col-reverse gap-2 px-2" key={index}>
                    <dt className="text-sm text-sand md:text-lg">{figure.label}</dt>
                    <dd className="font-serif text-8xl font-medium leading-none lining-nums md:text-[11rem]">
                      {figure.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {highlights.length > 0 ? (
            <div
              className={`grid divide-y divide-line md:divide-x md:divide-y-0 ${highlights.length > 1 ? "md:grid-cols-2" : ""}`}
            >
              {highlights.map((highlight, index) => (
                <p className="px-5 py-8 leading-8 text-muted sm:px-10 md:py-12" key={index}>
                  {highlight.text}
                </p>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
