import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { LanguageSwitcher } from "./language-switcher";

const navItems = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/symposiums", key: "symposiums" },
  { href: "/events", key: "events" },
  { href: "/artists", key: "artists" },
  { href: "/contact", key: "contact" },
] as const;

export async function SiteHeader() {
  const t = await getTranslations();

  return (
    <header className="border-b border-line/70 bg-background/90">
      <Container className="flex flex-col gap-6 py-6 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="group inline-flex flex-col">
          <span className="font-serif text-3xl font-semibold leading-none tracking-tight">
            {t("site.name")}
          </span>
          <span className="mt-1 text-xs uppercase tracking-[0.28em] text-muted">
            {t("site.tagline")}
          </span>
        </Link>
        <div className="flex flex-col gap-5 md:items-end">
          <nav aria-label="Primary" className="flex flex-wrap gap-x-5 gap-y-3">
            {navItems.map((item) => (
              <Link
                className="text-sm text-muted transition hover:text-foreground"
                href={item.href}
                key={item.key}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </Container>
    </header>
  );
}
