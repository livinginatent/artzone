"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { GalleryArtwork } from "@/types/content";
import { ArtworkLightbox, useArtworkLightbox } from "./artwork-lightbox";

type GalleryCollectionProps = {
  artworks: GalleryArtwork[];
  closeLabel: string;
  emptyMessage: string;
  enlargeLabel: string;
  heading: string;
  nextLabel: string;
  previousLabel: string;
  viewLabel: string;
  worksLabel: string;
};

type Placement = { column: number; row: number; span: number; stretched: boolean };

/**
 * Bento layout without holes. Portrait works take a tall tile (two rows), the
 * rest one row. Works are spread across columns so every column adds up to the
 * same height (tall works first, then the rest into the shortest column), and
 * tall tiles sit lower in each successive column so they don't line up.
 * Only if the counts can't balance is a column's last tile stretched; it then
 * shows the whole work over a blurred backdrop instead of cropping it.
 */
function getPlacements(artworks: GalleryArtwork[], columns: number): Placement[] {
  const spans = artworks.map((artwork) =>
    (artwork.height ?? 0) > (artwork.width ?? 0) * 1.1 ? 2 : 1,
  );
  const stacks: number[][] = Array.from({ length: columns }, () => []);
  const heights = Array<number>(columns).fill(0);
  const byHeight = spans
    .map((span, index) => ({ span, index }))
    .sort((a, b) => b.span - a.span || a.index - b.index);

  for (const { span, index } of byHeight) {
    const column = heights.indexOf(Math.min(...heights));
    stacks[column].push(index);
    heights[column] += span;
  }

  const total = Math.max(...heights);
  const placements: Placement[] = [];

  stacks.forEach((stack, column) => {
    // Tall tiles go after `column` single tiles: top, middle, bottom, ...
    const ordered = [...stack].sort((a, b) => a - b);
    const singles = ordered.filter((index) => spans[index] === 1);
    const talls = ordered.filter((index) => spans[index] === 2);
    const offset = Math.min(column, singles.length);
    const rotated = [...singles.slice(0, offset), ...talls, ...singles.slice(offset)];
    let row = 0;

    rotated.forEach((index, position) => {
      const isLast = position === rotated.length - 1;
      const span = isLast ? total - row : spans[index];
      placements[index] = { column, row, span, stretched: span > spans[index] };
      row += span;
    });
  });

  return placements;
}

const gridArea = ({ column, row, span }: Placement) =>
  `${row + 1} / ${column + 1} / span ${span} / auto`;

export function GalleryCollection({
  artworks,
  closeLabel,
  emptyMessage,
  enlargeLabel,
  heading,
  nextLabel,
  previousLabel,
  viewLabel,
  worksLabel,
}: GalleryCollectionProps) {
  const viewableArtworks = artworks.filter((artwork) => artwork.image);
  const lightbox = useArtworkLightbox(viewableArtworks.length);
  const activeArtwork =
    lightbox.activeIndex === null
      ? null
      : viewableArtworks[lightbox.activeIndex] ?? null;
  const twoColumn = getPlacements(viewableArtworks, 2);
  const threeColumn = getPlacements(viewableArtworks, 3);

  return (
    <>
      <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
        <h2 className="font-serif text-4xl font-medium leading-none md:text-6xl">
          {heading}
        </h2>
        <p className="shrink-0 text-xs uppercase tracking-[0.22em] text-muted">
          {worksLabel}
        </p>
      </div>

      {viewableArtworks.length > 0 ? (
        <div className="mt-12 grid auto-rows-[20rem] gap-3 sm:auto-rows-[15rem] sm:grid-cols-2 md:mt-16 md:gap-4 lg:auto-rows-[17rem] lg:grid-cols-3">
          {viewableArtworks.map((artwork, index) => {
            const area = {
              "--area-2": gridArea(twoColumn[index]),
              "--area-3": gridArea(threeColumn[index]),
            } as CSSProperties;
            const stretched2 = twoColumn[index].stretched;
            const stretched3 = threeColumn[index].stretched;
            const fit = `object-cover ${stretched2 ? "sm:object-contain" : ""} ${
              stretched3 ? "lg:object-contain" : stretched2 ? "lg:object-cover" : ""
            }`;
            const details = [artwork.artist, artwork.medium, artwork.year].filter(Boolean);

            return (
              <figure
                className="group relative sm:[grid-area:var(--area-2)] lg:[grid-area:var(--area-3)]"
                key={artwork.image}
                style={area}
              >
                <button
                  aria-label={
                    artwork.title ? `${viewLabel}: ${artwork.title}` : viewLabel
                  }
                  className="relative block h-full w-full cursor-zoom-in overflow-hidden bg-line focus-visible:outline-offset-4"
                  onClick={() => lightbox.open(index)}
                  type="button"
                >
                  {stretched2 || stretched3 ? (
                    <Image
                      alt=""
                      aria-hidden="true"
                      className={`scale-110 object-cover blur-2xl brightness-90 ${
                        stretched2 ? "" : "sm:hidden"
                      } ${stretched3 ? "lg:block" : "lg:hidden"}`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      src={artwork.image!}
                    />
                  ) : null}
                  <Image
                    alt={artwork.title || "Artwork"}
                    blurDataURL={artwork.lqip}
                    className={`${fit} transition duration-700 group-hover:scale-[1.03]`}
                    fill
                    placeholder={artwork.lqip ? "blur" : "empty"}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={artwork.image!}
                  />
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-80 transition duration-300 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute right-4 top-4 bg-background/90 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.22em] text-foreground opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {enlargeLabel}
                  </span>
                </button>
                <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end gap-3 p-4 text-left text-white md:p-5">
                  <span className="font-serif text-lg italic text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0">
                    {artwork.title ? (
                      <span className="block truncate font-serif text-xl leading-tight">
                        {artwork.title}
                      </span>
                    ) : null}
                    {details.length > 0 ? (
                      <span className="mt-0.5 block truncate text-xs text-white/75">
                        {details.join(" · ")}
                      </span>
                    ) : null}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      ) : (
        <p className="mt-8 border border-dashed border-line bg-surface/60 p-8 text-muted">
          {emptyMessage}
        </p>
      )}

      <ArtworkLightbox
        artwork={activeArtwork}
        closeLabel={closeLabel}
        hasNavigation={viewableArtworks.length > 1}
        nextLabel={nextLabel}
        onClose={lightbox.close}
        onNext={lightbox.showNext}
        onPrevious={lightbox.showPrevious}
        previousLabel={previousLabel}
      />
    </>
  );
}
