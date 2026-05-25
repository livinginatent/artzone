"use client";

import { useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <div aria-label="Language" className="flex items-center gap-1 text-xs">
      {routing.locales.map((item) => {
        const isActive = item === locale;

        return (
          <Link
            aria-current={isActive ? "true" : undefined}
            className={`rounded-full px-3 py-2 uppercase tracking-[0.22em] transition ${
              isActive
                ? "bg-foreground text-background"
                : "text-muted hover:text-foreground"
            }`}
            href={pathname}
            key={item}
            locale={item}
          >
            {item}
          </Link>
        );
      })}
    </div>
  );
}
