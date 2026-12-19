import Image from "next/image";
import { ArtistMonogram } from "@/components/ui/artist-monogram";
import { Link } from "@/i18n/navigation";
import type { Artist } from "@/types/content";

type ArtistCardProps = {
  artist: Artist;
  cta: string;
  index?: number;
};

export function ArtistCard({ artist, cta, index }: ArtistCardProps) {
  return (
    <article className="group border-t border-line pt-5">
      <div className="relative mb-5 aspect-[4/5] overflow-hidden bg-surface">
        {artist.profileImage ? (
          <Image
            alt={artist.name}
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            src={artist.profileImage}
          />
        ) : (
          <ArtistMonogram index={index} name={artist.name} />
        )}
      </div>
      <h2 className="font-serif text-3xl font-medium">{artist.name}</h2>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted">
        {typeof artist.bio === "string" ? artist.bio : ""}
      </p>
      <Link
        className="mt-5 inline-block text-sm font-medium text-accent"
        href={`/artists/${artist.slug}`}
      >
        {cta}
      </Link>
    </article>
  );
}
