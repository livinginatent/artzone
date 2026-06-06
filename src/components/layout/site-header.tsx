import { getTranslations } from "next-intl/server";
import { SiteHeaderShell } from "./site-header-shell";

export async function SiteHeader() {
  const t = await getTranslations();

  return <SiteHeaderShell siteName={t("site.name")} />;
}
