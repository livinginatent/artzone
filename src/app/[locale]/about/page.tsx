import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getAboutPage } from "@/lib/sanity/fetchers";

export const revalidate = 3600;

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
  const page = await getAboutPage(locale);

  if (!page?.title) notFound();

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading eyebrow={page.eyebrow} title={page.title} />

      {page.lead ? (
        <p className="mt-10 max-w-4xl font-serif text-2xl leading-[1.35] text-foreground md:text-[2.1rem]">
          {page.lead}
        </p>
      ) : null}

      <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-8">
        {page.facts.length > 0 ? (
          <aside className="lg:sticky lg:top-10 lg:col-span-4 lg:self-start lg:pr-6">
            {page.factsLabel ? (
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">
                {page.factsLabel}
              </p>
            ) : null}
            <dl className="mt-6 border-t border-foreground">
              {page.facts.map((fact, index) => (
                <div className="border-b border-line py-5" key={index}>
                  <dt className="text-xs uppercase tracking-[0.2em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-2 font-serif text-xl leading-snug text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        ) : null}
        <RichText
          className={`max-w-2xl text-lg leading-8 text-muted lg:col-span-8 ${page.facts.length > 0 ? "" : "lg:col-start-5"}`}
          value={page.body}
        />
      </div>

      {page.closing ? (
        <blockquote className="mt-20 border-t border-foreground pt-10 md:mt-28">
          <p className="max-w-3xl font-serif text-3xl leading-[1.2] text-foreground md:text-5xl">
            {page.closing}
          </p>
          {page.signature ? (
            <footer className="mt-6 text-xs font-medium uppercase tracking-[0.32em] text-accent">
              {page.signature}
            </footer>
          ) : null}
        </blockquote>
      ) : null}
    </Container>
  );
}
