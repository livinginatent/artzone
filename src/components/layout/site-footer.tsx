import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { navItems } from "./nav-config";
import { SiteLogo } from "./site-logo";

export async function SiteFooter() {
  const t = await getTranslations();

  return (
    <footer className="mt-24 border-t border-line/70 bg-surface/40">
      <div className="w-full py-10 pl-4 pr-4 sm:py-12 sm:pl-5 sm:pr-5 md:pl-6 md:pr-6 lg:pl-8 lg:pr-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <div className="flex flex-col gap-4 sm:max-w-sm">
            <SiteLogo
              linked={false}
              name={t("site.name")}
              variant="footer"
            />
            <p className="text-sm leading-relaxed text-muted">
              {t("site.description")}
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-[0.28em] text-muted">
              {t("footer.navigation")}
            </h2>
            <nav
              aria-label={t("a11y.footerNav")}
              className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-1"
            >
              {navItems.map((item) => (
                <Link
                  className="text-sm text-foreground/80 transition hover:text-foreground"
                  href={item.href}
                  key={item.key}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col justify-between gap-6 sm:col-span-2 lg:col-span-1 lg:items-end lg:text-right">
            <div>
              <h2 className="text-xs uppercase tracking-[0.28em] text-muted">
                {t("footer.contact")}
              </h2>
              <a
                className="mt-4 inline-block text-sm text-foreground transition hover:text-accent"
                href="mailto:hello@artzone.art"
              >
                hello@artzone.art
              </a>
            </div>
            <p className="text-xs text-muted">
              © {new Date().getFullYear()} {t("site.name")}. {t("footer.rights")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
