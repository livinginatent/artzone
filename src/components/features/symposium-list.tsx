import { SymposiumCard } from "./symposium-card";
import type { Symposium } from "@/types/content";
import type { Locale } from "@/i18n/routing";

type SymposiumListProps = {
  locale: Locale;
  symposiums: Symposium[];
  variant?: "home" | "index";
};

export function SymposiumList({
  locale,
  symposiums,
  variant = "index",
}: SymposiumListProps) {
  return (
    <div className={variant === "home" ? "grid gap-6" : "grid gap-8 lg:grid-cols-2"}>
      {symposiums.map((symposium) => (
        <SymposiumCard
          locale={locale}
          symposium={symposium}
          key={symposium.slug}
          variant={variant}
        />
      ))}
    </div>
  );
}
