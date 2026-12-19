import { ArtistCard } from "./artist-card";
import type { Artist } from "@/types/content";

type ArtistGridProps = {
  artists: Artist[];
  cta: string;
};

export function ArtistGrid({ artists, cta }: ArtistGridProps) {
  return (
    <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
      {artists.map((artist, index) => (
        <ArtistCard artist={artist} cta={cta} index={index} key={artist.slug} />
      ))}
    </div>
  );
}
