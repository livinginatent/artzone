import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Locale } from "@/i18n/routing";

type ContactPageProps = {
  params: Promise<{ locale: Locale }>;
};

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <Container className="py-20 md:py-28">
      <SectionHeading title={t("title")} intro={t("intro")} />
      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_0.7fr]">
        <form className="grid gap-5">
          <label className="grid gap-2 text-sm text-muted">
            {t("name")}
            <input className="border border-line bg-surface px-4 py-3 text-foreground" />
          </label>
          <label className="grid gap-2 text-sm text-muted">
            {t("email")}
            <input
              className="border border-line bg-surface px-4 py-3 text-foreground"
              type="email"
            />
          </label>
          <label className="grid gap-2 text-sm text-muted">
            {t("message")}
            <textarea className="min-h-40 border border-line bg-surface px-4 py-3 text-foreground" />
          </label>
          <button className="w-fit border border-foreground px-6 py-3 text-sm" type="submit">
            {t("submit")}
          </button>
        </form>
        <aside className="border-t border-line pt-6">
          <h2 className="font-serif text-3xl font-medium">{t("details")}</h2>
          <div className="mt-5 space-y-2 text-muted">
            <p>info@artzone.art</p>
            <p>Bakı, Azərbaycan</p>
            <p>artzone.art</p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
