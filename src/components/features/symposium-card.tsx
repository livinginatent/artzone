import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Symposium } from "@/types/content";
import type { Locale } from "@/i18n/routing";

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
  const date = new Intl.DateTimeFormat(locale === "az" ? "az-Latn-AZ" : "en-US", {
    dateStyle: "medium",
  }).format(new Date(symposium.date));
  const image = symposium.coverImage || "/images/symposium-gobustan.svg";
  const isClickable = variant === "home";

  const content = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <Image
          alt={symposium.title}
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
          fill
          sizes={variant === "home" ? "(min-width: 768px) 42vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          src={image}
        />
      </div>
      <div className="flex min-h-72 flex-col justify-between p-6 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-muted">{date}</p>
          <h2 className="mt-6 font-serif text-4xl font-medium leading-none">
            {symposium.title}
          </h2>
          <p className="mt-3 text-sm text-accent">{symposium.location}</p>
        </div>
        <p className="mt-8 leading-7 text-muted">{symposium.description}</p>
      </div>
    </>
  );

  const className = `group grid overflow-hidden border border-line bg-surface ${
    variant === "home" ? "cursor-pointer transition hover:border-accent/40 md:grid-cols-[0.85fr_1fr]" : ""
  }`;

  if (isClickable) {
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

  return <article className={className}>{content}</article>;
}
