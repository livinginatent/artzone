import type { Metadata } from "next";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AboutSection } from "@/components/features/about-section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { splitSections } from "@/lib/rich-text";
import { linkFact } from "@/lib/places";
import { getAboutPage, getGalleries, getSymposiums } from "@/lib/sanity/fetchers";

export const revalidate = 60;

type AboutPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const page = await getAboutPage(locale);

  return { title: page?.title, description: page?.lead };
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const [t, page, symposiums, galleries] = await Promise.all([
    getTranslations("home"),
    getAboutPage(locale),
    getSymposiums(locale),
    getGalleries(locale),
  ]);

  if (!page?.title) notFound();

  const sections = splitSections(page.body);

  return (
    <>
      <Container className="py-20 md:py-28">
        <SectionHeading eyebrow={page.eyebrow} title={page.title} />
        {page.lead ? (
          <p className="mt-8 max-w-4xl font-serif text-2xl leading-[1.35] text-foreground md:mt-10 md:text-3xl">
            {page.lead}
          </p>
        ) : null}

        {page.facts.length > 0 ? (
          <div className="mt-14 md:mt-20">
            {page.factsLabel ? (
              <h2 className="text-xs font-medium eyebrow text-accent">{page.factsLabel}</h2>
            ) : null}
            <dl className="mt-5 grid gap-px border border-line bg-line md:grid-cols-2">
              {page.facts.map((fact, index) => (
                <div className="bg-surface p-6 sm:p-8" key={index}>
                  <dt className="text-xs eyebrow text-muted">{fact.label}</dt>
                  <dd className="mt-3 font-serif text-xl leading-relaxed text-foreground md:text-2xl md:leading-relaxed">
                    {linkFact(fact.value ?? "", symposiums, galleries).map((part, i) => (
                      <Fragment key={part.text}>
                        {i > 0 ? ", " : null}
                        {part.href ? (
                          <Link
                            className="py-1 underline decoration-accent/50 decoration-1 underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                            href={part.href}
                          >
                            {part.text}
                          </Link>
                        ) : (
                          part.text
                        )}
                      </Fragment>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </Container>

      {sections.map((section, index) => (
        <AboutSection index={index} key={section.key} section={section} />
      ))}

      <section className="surface-dark -mb-24 bg-accent py-20 text-center text-surface md:py-28">
        <Container>
          {page.closing ? (
            <blockquote>
              <p className="mx-auto max-w-4xl text-balance font-serif text-4xl leading-tight md:text-6xl">
                {page.closing}
              </p>
              {page.signature ? (
                <footer className="mt-6 text-xs font-medium eyebrow text-sand">
                  {page.signature}
                </footer>
              ) : null}
            </blockquote>
          ) : null}
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              className="inline-flex min-h-11 items-center justify-center bg-surface px-6 py-3 text-sm text-foreground transition-colors duration-150 hover:bg-sand active:bg-line"
              href="/symposiums"
            >
              {t("symposiumsLink")}
            </Link>
            <Link
              className="inline-flex min-h-11 items-center justify-center border border-surface px-6 py-3 text-sm transition-colors duration-150 hover:bg-surface hover:text-foreground active:bg-sand"
              href="/galleries"
            >
              {t("galleriesLink")}
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
