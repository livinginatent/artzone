import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { GalleryCard } from "@/components/features/gallery-card";
import { GalleryCollection } from "@/components/features/gallery-collection";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/routing";
import { getGalleries, getGalleryBySlug } from "@/lib/sanity/fetchers";

// Re-fetch from Sanity at most once a minute so Studio edits show up without a redeploy.
export const revalidate = 60;

type GalleryPageProps = {
  params: Promise<{ locale: Locale; slug: string }>;
};

export async function generateStaticParams() {
  const galleries = await getGalleries("az");

  return galleries.flatMap((gallery) => [
    { locale: "az", slug: gallery.slug },
    { locale: "en", slug: gallery.slug },
  ]);
}

export async function generateMetadata({
  params,
}: GalleryPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });
  const gallery = await getGalleryBySlug(slug, locale);

  if (!gallery) return {};

  return {
    title: t("fullName", { name: gallery.name }),
    description: gallery.tagline || gallery.intro,
    openGraph: gallery.heroImage ? { images: [gallery.heroImage] } : undefined,
  };
}

export default async function GalleryPage({ params }: GalleryPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [gallery, galleries] = await Promise.all([
    getGalleryBySlug(slug, locale),
    getGalleries(locale),
  ]);

  if (!gallery) notFound();

  const otherGalleries = galleries.filter((item) => item.slug !== gallery.slug);
  const paragraphs = gallery.description?.split(/\n\s*\n/).filter(Boolean) ?? [];
  const mapUrl =
    gallery.mapUrl ||
    (gallery.address
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(gallery.address)}`
      : undefined);
  const hasVisitDetails = Boolean(
    gallery.address || gallery.openingHours || gallery.email,
  );

  return (
    <>
      <section className="relative isolate flex min-h-[min(72svh,760px)] items-end overflow-hidden bg-foreground text-surface md:min-h-[min(86svh,960px)]">
        {gallery.heroImage ? (
          <Image
            alt=""
            blurDataURL={gallery.heroLqip}
            className="-z-20 object-cover motion-safe:animate-settle"
            fill
            placeholder={gallery.heroLqip ? "blur" : "empty"}
            priority
            sizes="100vw"
            src={gallery.heroImage}
          />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#1f1b16]/90 via-[#1f1b16]/40 to-[#1f1b16]/10" />

        <Container className="pb-12 pt-28 md:pb-20">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 text-xs uppercase tracking-[0.24em] text-surface/70 motion-safe:animate-rise md:mb-16"
          >
            <Link className="transition hover:text-surface" href="/galleries">
              {t("gallery.breadcrumb")}
            </Link>
            <span aria-hidden="true" className="mx-3">
              /
            </span>
            <span aria-current="page" className="text-surface">
              {gallery.name}
            </span>
          </nav>

          <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.34em] text-[#e7d8c2] motion-safe:animate-rise [animation-delay:120ms]">
            <span aria-hidden="true" className="h-px w-10 bg-[#e7d8c2]/70" />
            {t("gallery.brand")}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(3.75rem,15vw,11rem)] font-medium leading-[0.85] tracking-tight motion-safe:animate-rise [animation-delay:220ms]">
            {gallery.name}
          </h1>

          <div className="mt-8 flex flex-col gap-4 motion-safe:animate-rise [animation-delay:340ms] md:mt-10 md:flex-row md:items-end md:justify-between md:gap-10">
            {gallery.tagline ? (
              <p className="max-w-xl font-serif text-2xl italic leading-snug text-[#f3eadc] md:text-3xl">
                {gallery.tagline}
              </p>
            ) : null}
            {gallery.location ? (
              <p className="flex shrink-0 items-center gap-2 text-sm text-surface/80">
                <svg
                  aria-hidden="true"
                  className="size-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="9.5" r="2.5" />
                </svg>
                {gallery.location}
              </p>
            ) : null}
          </div>
        </Container>
      </section>

      <Container className="py-20 md:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">
              {t("gallery.about")}
            </p>
            {gallery.intro ? (
              <p className="mt-6 font-serif text-3xl leading-[1.2] text-foreground md:text-[2.6rem]">
                {gallery.intro}
              </p>
            ) : null}
            {paragraphs.length > 0 ? (
              <div className="mt-10 max-w-2xl space-y-5 leading-8 text-muted">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ) : null}
          </div>

          <aside className="flex flex-col gap-10 lg:col-span-4 lg:col-start-9">
            {gallery.facts.length > 0 ? (
              <dl className="grid grid-cols-2 gap-x-6 border-t border-line sm:grid-cols-3 lg:grid-cols-1">
                {gallery.facts.map((fact) => (
                  <div className="border-b border-line py-5" key={fact.label}>
                    <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-serif text-2xl leading-tight">
                      {fact.url ? (
                        <a
                          className="underline decoration-line underline-offset-4 transition hover:text-accent"
                          href={fact.url}
                          rel="noopener noreferrer"
                          target={fact.url.startsWith("http") ? "_blank" : undefined}
                        >
                          {fact.value}
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {hasVisitDetails ? (
              <div className="border border-line bg-surface p-7">
                <h2 className="font-serif text-3xl font-medium">
                  {t("gallery.visit")}
                </h2>
                <dl className="mt-6 space-y-5 text-sm">
                  {gallery.address ? (
                    <div>
                      <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">
                        {t("gallery.address")}
                      </dt>
                      <dd className="mt-1.5 text-foreground">{gallery.address}</dd>
                    </div>
                  ) : null}
                  {gallery.openingHours ? (
                    <div>
                      <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">
                        {t("gallery.hours")}
                      </dt>
                      <dd className="mt-1.5 text-foreground">
                        {gallery.openingHours}
                      </dd>
                    </div>
                  ) : null}
                  {gallery.email ? (
                    <div>
                      <dt className="text-[0.68rem] uppercase tracking-[0.26em] text-muted">
                        {t("gallery.contact")}
                      </dt>
                      <dd className="mt-1.5">
                        <a
                          className="break-all text-foreground underline decoration-line underline-offset-4 transition hover:text-accent hover:decoration-accent"
                          href={`mailto:${gallery.email}`}
                        >
                          {gallery.email}
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
                {mapUrl ? (
                  <a
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 bg-foreground px-5 py-3.5 text-sm text-surface transition hover:bg-accent"
                    href={mapUrl}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {t("gallery.directions")}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>
      </Container>

      <section className="border-y border-line/70 bg-surface/60 py-20 md:py-28">
        <Container>
          <GalleryCollection
            artworks={gallery.artworks}
            closeLabel={t("artist.closeLightbox")}
            emptyMessage={t("gallery.noWorks")}
            enlargeLabel={t("gallery.enlarge")}
            heading={t("gallery.collection")}
            nextLabel={t("artist.nextArtwork")}
            previousLabel={t("artist.previousArtwork")}
            viewLabel={t("gallery.viewArtwork")}
            worksLabel={t("gallery.worksCount", {
              count: gallery.artworks.length,
            })}
          />
        </Container>
      </section>

      {otherGalleries.length > 0 ? (
        <Container className="pt-20 md:pt-28">
          <h2 className="font-serif text-4xl font-medium leading-none md:text-5xl">
            {t("gallery.explore")}
          </h2>
          <div className="mt-10 grid gap-12 sm:grid-cols-2 sm:gap-8 lg:max-w-4xl">
            {otherGalleries.map((item) => (
              <GalleryCard
                brand={t("gallery.brand")}
                cta={t("gallery.visitGallery")}
                gallery={item}
                key={item.slug}
              />
            ))}
          </div>
        </Container>
      ) : null}
    </>
  );
}
