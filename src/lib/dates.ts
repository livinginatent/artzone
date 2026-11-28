import type { Locale } from "@/i18n/routing";

const formatters = new Map<string, Intl.DateTimeFormat>();

function formatter(locale: Locale) {
  const tag = locale === "az" ? "az-Latn-AZ" : "en-GB";
  let format = formatters.get(tag);
  if (!format) {
    format = new Intl.DateTimeFormat(tag, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    formatters.set(tag, format);
  }
  return format;
}

/** "6 – 13 September 2019", or a single date when there is no end date. */
export function formatDateRange(start: string, end: string | undefined, locale: Locale) {
  const from = new Date(start);
  if (!end || end === start) return formatter(locale).format(from);
  return formatter(locale).formatRange(from, new Date(end));
}
