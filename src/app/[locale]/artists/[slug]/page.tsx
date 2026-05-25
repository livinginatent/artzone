import { PortableText } from "@portabletext/react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getArtistBySlug, getArtists } from "@/lib/sanity/fetchers";

type ArtistPageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export async function generateStaticParams() {
  const artists = await getArtists("az");

  return artists.flatMap((artist) => [
    { locale: "az", slug: artist.slug },
    { locale: "en", slug: artist.slug },
  ]);
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("artist");
  const artist = await getArtistBySlug(slug, locale);

  if (!artist) notFound();

  const artworks = artist.artworks ?? [];

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={artist.name} />
      <section className="mt-14 grid gap-12 md:grid-cols-[0.8fr_1fr]">
        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.28em] text-accent">
            {t("bio")}
          </h2>
          <div className="prose prose-neutral max-w-none leading-8 text-muted">
            {typeof artist.bio === "string" ? (
              <p>{artist.bio}</p>
            ) : (
              <PortableText value={artist.bio} />
            )}
          </div>
        </div>
        <div>
          <h2 className="mb-4 text-sm uppercase tracking-[0.28em] text-accent">
            {t("works")}
          </h2>
          <div className="grid gap-5">
            {artworks.length > 0 ? (
              artworks.map((artwork) => (
                <article className="border-t border-line pt-5" key={artwork.title}>
                  <h3 className="font-serif text-3xl font-medium">
                    {artwork.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {artwork.medium}, {artwork.year}
                  </p>
                </article>
              ))
            ) : (
              <p className="border-t border-line pt-5 text-muted">
                {t("noWorks")}
              </p>
            )}
          </div>
        </div>
      </section>
    </Container>
  );
}
