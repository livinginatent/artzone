import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArtistGrid } from "@/components/features/artist-grid";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getArtists } from "@/lib/sanity/fetchers";

type ArtistsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function ArtistsPage({ params }: ArtistsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("lists");
  const artists = await getArtists(locale);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("artists")} />
      <div className="mt-14">
        <ArtistGrid artists={artists} cta={t("viewArtist")} />
      </div>
    </Container>
  );
}
