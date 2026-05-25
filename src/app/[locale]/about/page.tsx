import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";

type AboutPageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("title")} intro={t("body")} />
      <div className="mt-16 grid gap-8 border-t border-line pt-10 text-lg leading-8 text-muted md:grid-cols-2">
        <p>{t("practice")}</p>
        <p>{t("care")}</p>
      </div>
    </Container>
  );
}
