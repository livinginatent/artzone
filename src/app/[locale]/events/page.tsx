import { getTranslations, setRequestLocale } from "next-intl/server";
import { EventList } from "@/components/features/event-list";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getEvents } from "@/lib/sanity/fetchers";

type EventsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function EventsPage({ params }: EventsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("lists");
  const events = await getEvents(locale);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("events")} />
      <div className="mt-14">
        <EventList events={events} />
      </div>
    </Container>
  );
}
