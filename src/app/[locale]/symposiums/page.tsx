import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { SymposiumBrowser } from "@/components/features/symposium-browser";
import { SymposiumCard } from "@/components/features/symposium-card";
import { SymposiumList } from "@/components/features/symposium-list";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";
import { getSymposiums } from "@/lib/sanity/fetchers";

// Re-fetch from Sanity at most once a minute so Studio edits show up without a redeploy.
export const revalidate = 60;

type SymposiumsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function SymposiumsPage({ params }: SymposiumsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const symposiums = await getSymposiums(locale);

  const list = <SymposiumList locale={locale} symposiums={symposiums} />;

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("lists.symposiums")} />
      <div className="mt-14">
        <Suspense fallback={list}>
          <SymposiumBrowser
            allLabel={t("home.symposiumsLink")}
            items={symposiums.map((symposium) => ({
              slug: symposium.slug,
              location: symposium.location,
              card: <SymposiumCard locale={locale} symposium={symposium} />,
            }))}
          >
            {list}
          </SymposiumBrowser>
        </Suspense>
      </div>
    </Container>
  );
}
