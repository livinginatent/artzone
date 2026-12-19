import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { GallerySummary } from "@/types/content";

type GalleryCardProps = {
  brand: string;
  cta: string;
  gallery: GallerySummary;
  index?: number;
};

export function GalleryCard({ brand, cta, gallery, index }: GalleryCardProps) {
  return (
    <Link
      className="group block focus-visible:outline-offset-4"
      href={`/galleries/${gallery.slug}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-foreground">
        {gallery.heroImage ? (
          <Image
            alt=""
            blurDataURL={gallery.heroLqip}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            fill
            placeholder={gallery.heroLqip ? "blur" : "empty"}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={gallery.heroImage}
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/20 to-transparent" />

        {typeof index === "number" ? (
          <span className="absolute left-5 top-5 font-serif text-lg italic text-surface/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        ) : null}

        <div className="absolute inset-x-0 bottom-0 p-6 text-surface sm:p-7">
          <p className="text-xs eyebrow text-sand">
            {brand}
          </p>
          <h3 className="mt-2 font-serif text-4xl font-medium leading-none sm:text-5xl">
            {gallery.name}
          </h3>
          {gallery.location ? (
            <p className="mt-3 text-sm text-surface/75">{gallery.location}</p>
          ) : null}
        </div>
      </div>

      {gallery.tagline ? (
        <p className="mt-5 font-serif text-xl italic leading-snug text-foreground/85">
          {gallery.tagline}
        </p>
      ) : null}
      <span className="mt-3 inline-flex items-center gap-2 text-xs eyebrow text-accent">
        {cta}
        <span
          aria-hidden="true"
          className="transition-transform duration-300 group-hover:translate-x-1"
        >
          →
        </span>
      </span>
    </Link>
  );
}
