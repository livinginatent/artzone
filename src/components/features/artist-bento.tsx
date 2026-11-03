import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Artist } from "@/types/content";

type ArtistBentoProps = {
  artists: Artist[];
  cta: string;
};

function ArtistImage({ artist, sizes }: { artist: Artist; sizes: string }) {
  return artist.profileImage ? (
    <Image
      alt={artist.name}
      className="object-cover transition duration-500 group-hover:scale-[1.03]"
      fill
      sizes={sizes}
      src={artist.profileImage}
    />
  ) : (
    <div className="h-full w-full bg-[linear-gradient(135deg,#efe4d2,#caa77f_48%,#7f351e)]" />
  );
}

export function ArtistBento({ artists, cta }: ArtistBentoProps) {
  const [featured, ...supporting] = artists;

  if (!featured) return null;

  return (
    <div
      className={`grid gap-5 ${supporting.length > 0 ? "lg:grid-cols-[1.25fr_0.75fr]" : ""}`}
    >
      <Link
        className="group relative min-h-[34rem] overflow-hidden bg-foreground text-surface"
        href={`/artists/${featured.slug}`}
      >
        <ArtistImage artist={featured} sizes="(min-width: 1024px) 58vw, 100vw" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(31,27,22,0.08),rgba(31,27,22,0.76))]" />
        <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#e7d8c2]">
            {cta}
          </p>
          <h3 className="max-w-xl font-serif text-5xl font-medium leading-none md:text-7xl">
            {featured.name}
          </h3>
          <p className="mt-5 max-w-xl text-sm leading-7 text-[#f3eadc]">
            {typeof featured.bio === "string" ? featured.bio : ""}
          </p>
        </div>
      </Link>
      <div className="grid gap-5">
        {supporting.slice(0, 2).map((artist, index) => (
          <Link
            className={`group grid overflow-hidden border border-line bg-surface md:grid-cols-2 ${
              index === 1 ? "md:[&>*:first-child]:order-2" : ""
            }`}
            href={`/artists/${artist.slug}`}
            key={artist.slug}
          >
            <div className="relative min-h-64 overflow-hidden bg-line">
              <ArtistImage artist={artist} sizes="(min-width: 1024px) 22vw, 50vw" />
            </div>
            <div className="flex min-h-64 flex-col justify-between p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-accent">
                {cta}
              </p>
              <div>
                <h3 className="font-serif text-4xl font-medium leading-none">
                  {artist.name}
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-6 text-muted">
                  {typeof artist.bio === "string" ? artist.bio : ""}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
