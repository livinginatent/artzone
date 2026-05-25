import { getTranslations } from "next-intl/server";
import { Container } from "@/components/ui/container";

export async function SiteFooter() {
  const t = await getTranslations("site");

  return (
    <footer className="mt-24 border-t border-line/70">
      <Container className="flex flex-col gap-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{t("description")}</p>
        <p>artzone.art</p>
      </Container>
    </footer>
  );
}
