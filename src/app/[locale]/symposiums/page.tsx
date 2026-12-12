import { getTranslations, setRequestLocale } from "next-intl/server";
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
  const t = await getTranslations("lists");
  const symposiums = await getSymposiums(locale);

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("symposiums")} />
      <div className="mt-14">
        <SymposiumList locale={locale} symposiums={symposiums} />
      </div>
    </Container>
  );
}
