import type { Locale } from "@/i18n/routing";
import type { Event } from "@/types/content";

const timeZone = "Asia/Baku";

export type EventView = Event & {
  key: string;
  day: string;
  monthShort: string;
  weekday: string;
  dateLabel: string;
  timeLabel: string;
  monthKey: string;
  monthLabel: string;
  calendarUrl: string;
};

function intlLocale(locale: Locale) {
  return locale === "az" ? "az-Latn-AZ" : "en-US";
}

function format(date: Date, locale: Locale, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(intlLocale(locale), { timeZone, ...options }).format(
    date,
  );
}

function toCalendarStamp(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function isSameDay(a: Date, b: Date) {
  const dayKey = (date: Date) =>
    new Intl.DateTimeFormat("en-CA", { timeZone }).format(date);
  return dayKey(a) === dayKey(b);
}

export function toEventView(event: Event, locale: Locale): EventView {
  const start = new Date(event.date);
  const end = event.endDate ? new Date(event.endDate) : null;
  const time = (date: Date) =>
    format(date, locale, { hour: "2-digit", minute: "2-digit", hour12: false });

  let timeLabel = time(start);
  if (end && isSameDay(start, end)) {
    timeLabel = `${time(start)} – ${time(end)}`;
  } else if (end) {
    const short = (date: Date) => format(date, locale, { day: "numeric", month: "short" });
    timeLabel = `${short(start)} – ${short(end)}`;
  }

  const calendarEnd = end && isSameDay(start, end)
    ? end
    : new Date(start.getTime() + 2 * 60 * 60 * 1000);
  const calendarParams = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${toCalendarStamp(start)}/${toCalendarStamp(calendarEnd)}`,
    location: event.location,
    details: event.description,
  });

  return {
    ...event,
    key: event.id ?? `${event.date}-${event.title}`,
    day: format(start, locale, { day: "2-digit" }),
    monthShort: format(start, locale, { month: "short" }),
    weekday: format(start, locale, { weekday: "long" }),
    dateLabel: format(start, locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    timeLabel,
    monthKey: new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
    }).format(start),
    monthLabel: format(start, locale, { month: "long", year: "numeric" }),
    calendarUrl: `https://calendar.google.com/calendar/render?${calendarParams}`,
  };
}

// An event stays "upcoming" until it has finished, so a running exhibition
// remains listed until its last day.
export function splitEvents(events: Event[], locale: Locale, now = new Date()) {
  const upcoming: EventView[] = [];
  const past: EventView[] = [];

  for (const event of events) {
    const finishesAt = new Date(event.endDate ?? event.date);
    (finishesAt >= now ? upcoming : past).push(toEventView(event, locale));
  }

  return { upcoming, past: past.reverse() };
}
