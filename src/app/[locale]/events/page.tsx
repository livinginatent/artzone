import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EventFeatured } from "@/components/features/event-featured";
import { EventRow } from "@/components/features/event-row";
import { EventsBrowser } from "@/components/features/events-browser";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getEventLabels } from "@/lib/event-labels";
import { splitEvents } from "@/lib/events";
import { getEvents } from "@/lib/sanity/fetchers";

// Re-render every minute so Studio edits show up and events move from "upcoming" to "past" without a rebuild.
export const revalidate = 60;

type EventsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: EventsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return { title: t("lists.events"), description: t("events.intro") };
}

export default async function EventsPage({ params }: EventsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const [events, labels] = await Promise.all([
    getEvents(locale),
    getEventLabels(locale),
  ]);
  const { upcoming, past } = splitEvents(events, locale);
  const [featured, ...rest] = upcoming;

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading
        eyebrow={t("events.eyebrow")}
        intro={t("events.intro")}
        title={t("lists.events")}
      />

      <div className="mt-14 md:mt-16">
        {featured ? (
          <EventFeatured event={featured} labels={labels} nextUp={t("events.nextUp")} />
        ) : (
          <p className="border border-dashed border-line bg-surface/60 p-8 text-muted">
            {t("events.noUpcoming")}
          </p>
        )}
      </div>

      {rest.length > 0 ? (
        <section className="mt-20 md:mt-24">
          <h2 className="mb-8 font-serif text-4xl font-medium leading-none md:text-5xl">
            {t("events.upcoming")}
          </h2>
          <EventsBrowser
            allLabel={t("events.all")}
            emptyMessage={t("events.noMatch")}
            events={rest}
            filterLabel={t("events.filter")}
            labels={labels}
          />
        </section>
      ) : null}

      {past.length > 0 ? (
        <section className="mt-20 md:mt-24">
          <h2 className="border-b border-foreground pb-3 text-xs font-medium uppercase tracking-[0.3em] text-muted">
            {t("events.past")}
          </h2>
          {past.map((event) => (
            <EventRow event={event} key={event.key} labels={labels} variant="past" />
          ))}
        </section>
      ) : null}
    </Container>
  );
}
