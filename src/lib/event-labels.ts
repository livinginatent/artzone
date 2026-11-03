import "server-only";
import { getTranslations } from "next-intl/server";
import type { EventLabels } from "@/components/features/event-row";
import type { Locale } from "@/i18n/routing";

export async function getEventLabels(locale: Locale): Promise<EventLabels> {
  const t = await getTranslations({ locale, namespace: "events" });

  return {
    addToCalendar: t("addToCalendar"),
    register: t("register"),
    categories: {
      exhibition: t("categories.exhibition"),
      talk: t("categories.talk"),
      workshop: t("categories.workshop"),
      performance: t("categories.performance"),
      openStudio: t("categories.openStudio"),
    },
  };
}
