import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArtistBento } from "@/components/features/artist-bento";
import { HomeHero } from "@/components/features/home-hero";
import { SymposiumList } from "@/components/features/symposium-list";
import { Container } from "@/components/ui/container";
import type { Locale } from "@/i18n/routing";
import { getArtists, getSymposiums } from "@/lib/sanity/fetchers";

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [artists, symposiums] = await Promise.all([
    getArtists(locale),
    getSymposiums(locale),
  ]);

  return (
    <>
      <HomeHero
        eyebrow={t("home.eyebrow")}
        intro={t("home.intro")}
        primary={t("home.primary")}
        secondary={t("home.secondary")}
        title={t("home.title")}
      />
      <Container className="py-20 md:py-28">
        <section>
          <h2 className="mb-8 font-serif text-4xl font-medium">
            {t("home.recentSymposiums")}
          </h2>
          <SymposiumList
            locale={locale}
            symposiums={symposiums.slice(0, 2)}
            variant="home"
          />
        </section>
        <section className="mt-24">
          <h2 className="mb-8 font-serif text-4xl font-medium">
            {t("home.featuredArtists")}
          </h2>
          <ArtistBento
            artists={artists.slice(0, 3)}
            cta={t("lists.viewArtist")}
          />
        </section>
      </Container>
    </>
  );
}
