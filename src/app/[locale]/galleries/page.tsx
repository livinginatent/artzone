import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { GalleryCard } from "@/components/features/gallery-card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getGalleries } from "@/lib/sanity/fetchers";

type GalleriesPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: GalleriesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "gallery" });

  return { title: t("listTitle"), description: t("listIntro") };
}

export default async function GalleriesPage({ params }: GalleriesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const galleries = await getGalleries(locale);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading
        eyebrow={t("gallery.brand")}
        intro={t("gallery.listIntro")}
        title={t("gallery.listTitle")}
      />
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
