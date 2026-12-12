import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ArtistArtworkGrid } from "@/components/features/artist-artwork-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getArtistBySlug, getArtists } from "@/lib/sanity/fetchers";

// Re-fetch from Sanity at most once a minute so Studio edits show up without a redeploy.
export const revalidate = 60;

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

      <section className="mt-14 overflow-hidden border border-line bg-surface shadow-[0_24px_60px_-40px_rgba(31,27,22,0.35)]">
        <div className="border-b border-line/70 bg-[linear-gradient(135deg,#fffaf2,#f3eadc)] px-6 py-4 md:px-8">
          <h2 className="text-sm uppercase tracking-[0.28em] text-accent">
            {t("bio")}
          </h2>
        </div>

        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-10 md:p-8 lg:grid-cols-[minmax(0,18rem)_1fr] lg:p-10">
          <div className="relative aspect-[4/5] overflow-hidden border border-line/80 bg-line">
            {artist.profileImage ? (
              <Image
                alt={artist.name}
                className="object-cover"
                fill
                priority
                sizes="(min-width: 768px) 18rem, 100vw"
                src={artist.profileImage}
              />
            ) : (
              <div className="h-full w-full bg-[linear-gradient(135deg,#efe4d2,#caa77f_48%,#7f351e)]" />
            )}
          </div>

          <div className="prose prose-neutral max-w-none leading-8 text-muted">
            {typeof artist.bio === "string" ? (
              <p>{artist.bio}</p>
            ) : (
              <PortableText value={artist.bio} />
            )}
          </div>
        </div>
      </section>

      <ArtistArtworkGrid
        artworks={artworks}
        closeLabel={t("closeLightbox")}
        emptyMessage={t("noWorks")}
        heading={t("works")}
        nextLabel={t("nextArtwork")}
        previousLabel={t("previousArtwork")}
        viewLabel={t("viewArtwork")}
        worksLabel={t("worksCount", { count: artworks.length })}
      />
    </Container>
  );
}
