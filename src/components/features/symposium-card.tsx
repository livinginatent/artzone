import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Symposium } from "@/types/content";
import type { Locale } from "@/i18n/routing";
import { formatDateRange } from "@/lib/dates";

type SymposiumCardProps = {
  locale: Locale;
  symposium: Symposium;
  variant?: "home" | "index";
};

export function SymposiumCard({
  locale,
  symposium,
  variant = "index",
}: SymposiumCardProps) {
  const date = formatDateRange(symposium.date, symposium.endDate, locale);

  const content = (
    <>
      <div className="relative aspect-[3/4] overflow-hidden bg-line">
        {symposium.coverImage ? (
          <Image
            alt={symposium.title}
            className="object-cover transition duration-500 group-hover:scale-[1.03]"
            fill
            sizes={variant === "home" ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            src={symposium.coverImage}
          />
        ) : (
          // No poster: a typographic cover with the edition number (or year).
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-foreground text-surface"
          >
            <span className="font-serif text-[9rem] font-medium leading-none text-[#c9a68b]">
              {symposium.edition ?? new Date(symposium.date).getUTCFullYear()}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-col justify-between p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted">{date}</p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight">
            {symposium.title}
          </h2>
          <p className="mt-3 text-sm text-accent">{symposium.location}</p>
        </div>
        {symposium.description ? (
          <p className="mt-6 line-clamp-3 leading-7 text-muted">{symposium.description}</p>
        ) : null}
      </div>
    </>
  );

  const className = `group grid overflow-hidden border border-line bg-surface transition hover:border-accent/40 ${
    variant === "home" ? "md:grid-cols-[0.85fr_1fr]" : ""
  }`;

  return (
    <Link
      aria-label={symposium.title}
      className={className}
      href={`/symposiums/${symposium.slug}`}
    >
      {content}
    </Link>
  );
}
