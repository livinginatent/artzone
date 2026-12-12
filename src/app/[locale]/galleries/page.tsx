import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryCard } from "@/components/features/gallery-card";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getGalleries, getGalleriesPage } from "@/lib/sanity/fetchers";

// Re-fetch from Sanity at most once a minute so Studio edits show up without a redeploy.
export const revalidate = 60;

type GalleriesPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: GalleriesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "nav" }),
    getGalleriesPage(locale),
  ]);

  return { title: page?.title ?? t("galleries"), description: page?.intro };
}

export default async function GalleriesPage({ params }: GalleriesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [galleries, page] = await Promise.all([
    getGalleries(locale),
    getGalleriesPage(locale),
  ]);
  const hasBuyBox = Boolean(page?.buyText && page.whatsapp);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading
        eyebrow={t("nav.galleries")}
        intro={page?.intro}
        title={page?.title ?? t("nav.galleries")}
      />
      {page?.body?.length || hasBuyBox ? (
        <div className="mt-12 grid gap-10 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
          <RichText
            className="text-lg leading-8 text-muted lg:col-span-7"
            value={page?.body}
          />
          {hasBuyBox ? (
            <aside className="self-start border border-line bg-surface p-7 lg:col-span-4 lg:col-start-9">
              {page?.buyTitle ? (
                <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">
                  {page.buyTitle}
                </p>
              ) : null}
              <p className="mt-4 leading-7 text-foreground">{page?.buyText}</p>
              <a
                className="mt-6 inline-flex items-center gap-2 bg-foreground px-5 py-3.5 text-sm text-surface transition hover:bg-accent"
                href={`https://wa.me/${page?.whatsapp}`}
                rel="noopener noreferrer"
                target="_blank"
              >
                {page?.buyCta ?? "WhatsApp"}
                <span aria-hidden="true">→</span>
              </a>
            </aside>
          ) : null}
        </div>
      ) : null}
      {galleries.length > 0 ? (
        <div className="mt-14 grid gap-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {galleries.map((gallery, index) => (
            <div
              className={`motion-safe:animate-rise ${index === 1 ? "lg:mt-16" : ""}`}
              key={gallery.slug}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <GalleryCard
                brand={t("gallery.brand")}
                cta={t("gallery.visitGallery")}
                gallery={gallery}
                index={index}
              />
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-14 border border-dashed border-line bg-surface/60 p-8 text-muted">
          {t("lists.empty")}
        </p>
      )}
    </Container>
  );
}
