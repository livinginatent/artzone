import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArtistGrid } from "@/components/features/artist-grid";
import { Container } from "@/components/ui/container";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getArtists, getArtistsPage } from "@/lib/sanity/fetchers";

// Re-fetch from Sanity at most once a minute so Studio edits show up without a redeploy.
export const revalidate = 60;

type ArtistsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: ArtistsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const [t, page] = await Promise.all([
    getTranslations({ locale, namespace: "lists" }),
    getArtistsPage(locale),
  ]);

  return { title: page?.title ?? t("artists"), description: page?.intro };
}

export default async function ArtistsPage({ params }: ArtistsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("lists");
  const [artists, page] = await Promise.all([
    getArtists(locale),
    getArtistsPage(locale),
  ]);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading intro={page?.intro} title={page?.title ?? t("artists")} />
      <div className="mt-14">
        <ArtistGrid artists={artists} cta={t("viewArtist")} />
      </div>

      {page?.joinTitle ? (
        <section className="mt-20 grid gap-8 border border-line bg-surface p-8 sm:p-10 md:mt-28 md:grid-cols-[1fr_auto] md:items-end md:p-14">
          <div>
            <h2 className="max-w-2xl font-serif text-4xl font-medium leading-[1.05] md:text-5xl">
              {page.joinTitle}
            </h2>
            <RichText
              className="mt-5 max-w-2xl text-lg leading-8 text-muted"
              value={page.joinBody}
            />
          </div>
          {page.joinEmail ? (
            <a
              className="inline-flex items-center justify-center gap-2 self-start bg-foreground px-6 py-3.5 text-sm text-surface transition hover:bg-accent md:self-end"
              href={`mailto:${page.joinEmail}`}
            >
              {page.joinCta ?? page.joinEmail}
              <span aria-hidden="true">→</span>
            </a>
          ) : null}
        </section>
      ) : null}
    </Container>
  );
}
