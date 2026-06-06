import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getSymposiumBySlug, getSymposiums } from "@/lib/sanity/fetchers";

type SymposiumPageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export async function generateStaticParams() {
  const symposiums = await getSymposiums("az");

  return symposiums.flatMap((symposium) => [
    { locale: "az", slug: symposium.slug },
    { locale: "en", slug: symposium.slug },
  ]);
}

export default async function SymposiumPage({ params }: SymposiumPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("symposium");
  const symposium = await getSymposiumBySlug(slug, locale);

  if (!symposium) notFound();

  const date = new Intl.DateTimeFormat(locale === "az" ? "az-Latn-AZ" : "en-US", {
    dateStyle: "medium",
  }).format(new Date(symposium.date));
  const image = symposium.coverImage || "/images/symposium-gobustan.svg";

  const artists = symposium.artists ?? [];

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={symposium.title} />
      <section className="mt-14 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative aspect-[4/3] overflow-hidden border border-line bg-line">
          <Image
            alt={symposium.title}
            className="object-cover"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            src={image}
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted">{date}</p>
          <p className="mt-4 text-sm text-accent">{symposium.location}</p>
          <p className="mt-8 leading-8 text-muted">{symposium.description}</p>
          {artists.length > 0 ? (
            <div className="mt-12 border-t border-line pt-8">
              <h2 className="text-sm uppercase tracking-[0.28em] text-accent">
                {t("artists")}
              </h2>
              <ul className="mt-5 space-y-3">
                {artists.map((artist) => (
                  <li key={artist.slug}>
                    <Link
                      className="font-serif text-2xl text-foreground transition hover:text-accent"
                      href={`/artists/${artist.slug}`}
                    >
                      {artist.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </Container>
  );
}
