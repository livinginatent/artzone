"use client";

import { useEffect, useId, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navItems } from "./nav-config";
import { LanguageSwitcher } from "./language-switcher";
import { SiteLogo } from "./site-logo";

type SiteHeaderShellProps = {
  siteName: string;
};

export function SiteHeaderShell({ siteName }: SiteHeaderShellProps) {
  const t = useTranslations();
  const menuId = useId();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="relative z-50 border-b border-line/70 bg-background/90 backdrop-blur-sm">
      <div className="flex w-full items-center justify-between gap-4 py-2 pl-4 pr-4 sm:py-2.5 sm:pl-5 sm:pr-5 md:py-3 md:pl-6 md:pr-6 lg:pl-8 lg:pr-8">
        <SiteLogo className="shrink-0" name={siteName} />

        <div className="flex shrink-0 items-center gap-4 md:gap-6">
          <nav
            aria-label={t("a11y.primaryNav")}
            className="hidden items-center gap-x-5 md:flex"
          >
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

          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>

          <button
            aria-controls={menuId}
            aria-expanded={isOpen}
            aria-label={isOpen ? t("a11y.closeMenu") : t("a11y.openMenu")}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-sm border border-line/80 bg-surface text-foreground transition hover:border-line md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            type="button"
          >
            {isOpen ? (
              <svg
                aria-hidden="true"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="size-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen ? (
        <>
          <button
            aria-label={t("a11y.closeMenu")}
            className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-[1px] md:hidden"
            onClick={() => setIsOpen(false)}
            type="button"
          />
          <nav
            aria-label={t("a11y.primaryNav")}
            className="absolute inset-x-0 top-full z-50 border-b border-line/70 bg-background shadow-sm md:hidden"
            id={menuId}
          >
            <div className="flex flex-col gap-6 px-4 py-6 sm:px-5 md:px-6 lg:px-8">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.key}>
                    <Link
                      className="block rounded-sm px-3 py-3 text-base text-foreground transition hover:bg-surface"
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                    >
                      {t(`nav.${item.key}`)}
                    </Link>
                  </li>
                ))}
              </ul>
              <LanguageSwitcher />
            </div>
          </nav>
        </>
      ) : null}
    </header>
  );
}
