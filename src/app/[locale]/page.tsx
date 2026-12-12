import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArtistBento } from "@/components/features/artist-bento";
import { EventRow } from "@/components/features/event-row";
import { GalleryCard } from "@/components/features/gallery-card";
import { HomeHero } from "@/components/features/home-hero";
import { HomeIndex } from "@/components/features/home-index";
import { HomeSymposiums } from "@/components/features/home-symposiums";
import { Container } from "@/components/ui/container";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getEventLabels } from "@/lib/event-labels";
import { splitEvents } from "@/lib/events";
import {
  getAboutPage,
  getArtists,
  getEvents,
  getGalleries,
  getSymposiums,
} from "@/lib/sanity/fetchers";

// Re-render every minute so Studio edits and the "coming up" list stay current without a rebuild.
export const revalidate = 60;

type HomePageProps = {
  params: Promise<{ locale: Locale }>;
};

function SectionHeader({
  href,
  linkLabel,
  title,
}: {
  href: string;
  linkLabel: string;
  title: string;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="font-serif text-4xl font-medium leading-none md:text-6xl">
        {title}
      </h2>
      <Link
        className="inline-flex shrink-0 items-center gap-2 text-xs uppercase tracking-[0.24em] text-accent transition hover:text-foreground"
        href={href}
      >
        {linkLabel}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [artists, symposiums, galleries, events, eventLabels, aboutPage] = await Promise.all([
    getArtists(locale),
    getSymposiums(locale),
    getGalleries(locale),
    getEvents(locale),
    getEventLabels(locale),
    getAboutPage(locale),
  ]);
  const { upcoming } = splitEvents(events, locale);

  return (
    <>
      <HomeHero
        eyebrow={t("home.eyebrow")}
        intro={t("home.intro")}
        primary={t("home.primary")}
        secondary={t("home.secondary")}
        title={t("home.title")}
      />

      <Container className="relative z-10 mt-12 md:-mt-14">
        <HomeIndex
          items={[
            { href: "/galleries", title: t("nav.galleries"), text: t("home.index.galleries") },
            { href: "/symposiums", title: t("nav.symposiums"), text: t("home.index.symposiums") },
            { href: "/events", title: t("nav.events"), text: t("home.index.events") },
            { href: "/artists", title: t("nav.artists"), text: t("home.index.artists") },
          ]}
          label={t("home.explore")}
        />
      </Container>

      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">
              {t("home.aboutEyebrow")}
            </p>
            <p className="mt-6 font-serif text-3xl leading-[1.2] md:text-[2.6rem]">
              {aboutPage?.homeSummary}
            </p>
          </div>
          <div className="flex flex-col gap-5 leading-8 text-muted lg:col-span-4 lg:col-start-9 lg:pt-12">
            {aboutPage?.homeHighlights.map((highlight, index) => (
              <p key={index}>{highlight.text}</p>
            ))}
            <Link
              className="mt-2 inline-flex items-center gap-2 self-start border-b border-foreground pb-1 text-sm text-foreground transition hover:border-accent hover:text-accent"
              href="/about"
            >
              {t("home.aboutLink")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </Container>

      {galleries.length > 0 ? (
        <Container className="pb-20 md:pb-28">
          <SectionHeader
            href="/galleries"
            linkLabel={t("home.galleriesLink")}
            title={t("home.galleriesTitle")}
          />
          <div className="-mx-5 mt-10 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 lg:grid-cols-3">
            {galleries.map((gallery, index) => (
              <div
                className={`w-[78%] shrink-0 snap-start sm:w-auto ${index === 1 ? "lg:mt-16" : ""}`}
                key={gallery.slug}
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
        </Container>
      ) : null}

      <HomeSymposiums
        intro={t("home.symposiumsIntro")}
        latestLabel={t("home.latest")}
        linkLabel={t("home.symposiumsLink")}
        symposiums={symposiums.slice(0, 5)}
        title={t("lists.symposiums")}
      />

      <Container className="py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-10 lg:self-start">
            <h2 className="font-serif text-5xl font-medium leading-none md:text-7xl">
              {t("home.eventsTitle")}
            </h2>
            <p className="mt-5 max-w-sm text-lg leading-8 text-muted">
              {t("home.eventsIntro")}
            </p>
            <Link
              className="mt-8 inline-flex items-center gap-2 bg-foreground px-5 py-3.5 text-sm text-surface transition hover:bg-accent"
              href="/events"
            >
              {t("home.eventsLink")}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="border-t border-foreground">
            {upcoming.length > 0 ? (
              upcoming
                .slice(0, 3)
                .map((event) => (
                  <EventRow
                    event={event}
                    key={event.key}
                    labels={eventLabels}
                    variant="compact"
                  />
                ))
            ) : (
              <p className="py-8 text-muted">{t("events.noUpcoming")}</p>
            )}
          </div>
        </div>
      </Container>

      {artists.length > 0 ? (
        <Container className="pb-20 md:pb-28">
          <SectionHeader
            href="/artists"
            linkLabel={t("home.artistsLink")}
            title={t("lists.artists")}
          />
          <div className="mt-10">
            <ArtistBento artists={artists.slice(0, 3)} cta={t("lists.viewArtist")} />
          </div>
        </Container>
      ) : null}

      <Container>
        <div className="grid gap-8 border border-line bg-surface p-8 sm:p-10 md:grid-cols-[1fr_auto] md:items-end md:p-14">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-accent">
              {t("home.contactEyebrow")}
            </p>
            <h2 className="mt-5 max-w-2xl font-serif text-4xl font-medium leading-[1.05] md:text-6xl">
              {t("home.contactTitle")}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              {t("home.contactText")}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:flex-col md:items-end">
            <Link
              className="inline-flex items-center justify-center bg-foreground px-6 py-3.5 text-sm text-surface transition hover:bg-accent"
              href="/contact"
            >
              {t("home.contactCta")}
            </Link>
            <a
              className="text-center text-sm text-foreground/80 underline decoration-line underline-offset-4 transition hover:text-accent"
              href="mailto:hello@artzone.art"
            >
              hello@artzone.art
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}
