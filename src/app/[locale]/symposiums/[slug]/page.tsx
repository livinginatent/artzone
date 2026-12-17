import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { GalleryCollection } from "@/components/features/gallery-collection";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import type { Locale } from "@/i18n/routing";
import { formatDateRange } from "@/lib/dates";
import { getSymposiumBySlug, getSymposiums } from "@/lib/sanity/fetchers";

export const revalidate = 60;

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

export async function generateMetadata({
  params,
}: SymposiumPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const symposium = await getSymposiumBySlug(slug, locale);

  if (!symposium) return {};

  return {
    title: symposium.title,
    description: symposium.description,
    openGraph: symposium.coverImage ? { images: [symposium.coverImage] } : undefined,
  };
}

export default async function SymposiumPage({ params }: SymposiumPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const [t, tLists, tArtist, tGallery, symposium] = await Promise.all([
    getTranslations("symposium"),
    getTranslations("lists"),
    getTranslations("artist"),
    getTranslations("gallery"),
    getSymposiumBySlug(slug, locale),
  ]);

  if (!symposium) notFound();

  const dates = formatDateRange(symposium.date, symposium.endDate, locale);
  const profiles = new Map(symposium.artists.map((artist) => [artist.nameAz, artist]));
  // Participant names first (in poster order), then any linked profile not already named.
  const participants = [
    ...symposium.participants.map((name) => ({ name, slug: profiles.get(name)?.slug })),
    ...symposium.artists
      .filter((artist) => !symposium.participants.includes(artist.nameAz))
      .map((artist) => ({ name: artist.name, slug: artist.slug })),
  ].filter(
    (participant, index, all) =>
      all.findIndex((other) => other.name === participant.name) === index,
  );

  return (
    <Container className="py-16 md:py-24">
      <Link
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-muted transition hover:text-accent"
        href="/symposiums"
      >
        <span aria-hidden="true">←</span>
        {tLists("symposiums")}
      </Link>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <aside className="lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
          {symposium.coverImage ? (
            <div className="overflow-hidden border border-line bg-line shadow-[0_32px_60px_-36px_rgba(31,27,22,0.6)]">
              <Image
                alt={symposium.title}
                blurDataURL={symposium.coverLqip}
                className="h-auto w-full"
                height={symposium.coverHeight ?? 1333}
                placeholder={symposium.coverLqip ? "blur" : "empty"}
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                src={symposium.coverImage}
                width={symposium.coverWidth ?? 1000}
              />
            </div>
          ) : null}

          {participants.length > 0 ? (
            <div className={symposium.coverImage ? "mt-10" : ""}>
              <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
                {t("artists")}
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-6 border-t border-line sm:grid-cols-2">
                {participants.map((participant) => (
                  <li className="border-b border-line py-2.5" key={participant.name}>
                    {participant.slug ? (
                      <Link
                        className="text-foreground underline decoration-line underline-offset-4 transition hover:text-accent"
                        href={`/artists/${participant.slug}`}
                      >
                        {participant.name}
                      </Link>
                    ) : (
                      <span className="text-foreground/85">{participant.name}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>

        <article className="lg:col-span-7">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
            {dates}
          </p>
          <h1 className="mt-5 font-serif text-4xl font-medium leading-[1.05] text-foreground md:text-6xl">
            {symposium.title}
          </h1>
          {symposium.location ? (
            <p className="mt-4 text-lg text-muted">{symposium.location}</p>
          ) : null}
          {symposium.description ? (
            <p className="mt-10 border-t border-line pt-8 font-serif text-2xl leading-snug text-foreground md:text-[1.75rem]">
              {symposium.description}
            </p>
          ) : null}
          <RichText className="mt-10 text-lg leading-8 text-muted" value={symposium.body} />

          {symposium.links.length > 0 ? (
            <div className="mt-14 border-t border-line pt-8">
              <h2 className="text-xs font-medium uppercase tracking-[0.28em] text-accent">
                {t("press")}
              </h2>
              <ul className="mt-4 space-y-2">
                {symposium.links.map((link) => (
                  <li key={link.url}>
                    <a
                      className="inline-flex items-center gap-2 text-foreground underline decoration-line underline-offset-4 transition hover:text-accent"
                      href={link.url}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      {link.label || new URL(link.url).hostname.replace(/^www\./, "")}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </article>
      </div>

      {symposium.gallery.length > 0 ? (
        <section className="mt-24 md:mt-32">
          <GalleryCollection
            artworks={symposium.gallery}
            closeLabel={tArtist("closeLightbox")}
            emptyMessage=""
            enlargeLabel={tGallery("enlarge")}
            heading={t("photos")}
            nextLabel={tArtist("nextArtwork")}
            previousLabel={tArtist("previousArtwork")}
            viewLabel={t("viewPhoto")}
            worksLabel={t("photosCount", { count: symposium.gallery.length })}
          />
        </section>
      ) : null}
    </Container>
  );
}
