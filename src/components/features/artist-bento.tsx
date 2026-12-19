import Image from "next/image";
import { ArtistMonogram } from "@/components/ui/artist-monogram";
import { Link } from "@/i18n/navigation";
import type { Artist } from "@/types/content";

type ArtistBentoProps = {
  allLabel: string;
  artists: Artist[];
  cta: string;
};

const big = "col-span-2 row-span-2";
const wide = "col-span-2";
const small = "";

/**
 * Tile sizes by number of artists, plus the closing "all artists" tile. Every layout
 * fills its rows exactly in both the 2-column (mobile) and 4-column (desktop) grid.
 */
const layouts: { tiles: string[]; all: string }[] = [
  { tiles: [big], all: "col-span-2 lg:row-span-2" },
  { tiles: [big, wide], all: wide },
  { tiles: [big, small, small], all: wide },
  { tiles: [big, small, small, small], all: small },
  { tiles: [big, small, small, small, small], all: "col-span-2 lg:col-span-4" },
  { tiles: [big, small, small, wide, small, wide], all: small },
  { tiles: [big, small, small, small, small, small, wide], all: small },
];

export function ArtistBento({ allLabel, artists, cta }: ArtistBentoProps) {
  if (artists.length === 0) return null;

  // Artists with a portrait lead, so the large tile shows a photo whenever there is one.
  const featured = [
    ...artists.filter((artist) => artist.profileImage),
    ...artists.filter((artist) => !artist.profileImage),
  ].slice(0, layouts.length);
  const layout = layouts[featured.length - 1];

  return (
    <ul className="grid auto-rows-[minmax(10rem,44vw)] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[17rem] lg:auto-rows-[16rem] lg:grid-cols-4">
      {featured.map((artist, index) => {
        const size = layout.tiles[index];
        const isBig = size === big;

        return (
          <li className={size} key={artist.slug}>
            <Link
              className="group flex h-full flex-col overflow-hidden bg-surface"
              href={`/artists/${artist.slug}`}
            >
              <span className="relative min-h-0 flex-1 overflow-hidden">
                {artist.profileImage ? (
                  <Image
                    alt=""
                    className="object-cover transition-transform duration-250 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    fill
                    sizes={
                      size === small
                        ? "(min-width: 1152px) 270px, (min-width: 1024px) 25vw, 50vw"
                        : "(min-width: 1152px) 540px, (min-width: 1024px) 50vw, 100vw"
                    }
                    src={artist.profileImage}
                  />
                ) : (
                  <ArtistMonogram
                    className={isBig ? "text-9xl" : "text-6xl sm:text-8xl"}
                    index={index}
                    name={artist.name}
                  />
                )}
              </span>
              <span
                className={`flex items-end justify-between gap-3 text-foreground ${
                  isBig ? "p-5 sm:p-6" : "p-3 sm:p-4"
                }`}
              >
                <span className="min-w-0">
                  <span
                    className={`block font-serif font-medium leading-tight ${
                      isBig ? "text-3xl sm:text-4xl" : "text-lg sm:text-2xl"
                    }`}
                  >
                    {artist.name}
                  </span>
                  {isBig ? <span className="mt-2 block text-sm text-accent">{cta}</span> : null}
                </span>
                <span
                  aria-hidden="true"
                  className={`text-accent transition-transform duration-200 ease-out group-hover:translate-x-1 ${
                    isBig ? "" : "hidden sm:block"
                  }`}
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        );
      })}

      <li className={`surface-dark ${layout.all}`}>
        <Link
          className="group flex h-full flex-col justify-between bg-foreground p-5 text-surface transition-colors duration-200 ease-out hover:bg-accent active:bg-ink-raised sm:p-6"
          href="/artists"
        >
          <span
            aria-hidden="true"
            className="self-end text-2xl leading-none transition-transform duration-200 ease-out group-hover:translate-x-1"
          >
            →
          </span>
          <span className="font-serif text-2xl font-medium leading-none sm:text-4xl">{allLabel}</span>
        </Link>
      </li>
    </ul>
  );
}
