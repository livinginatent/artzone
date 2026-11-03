"use client";

import Image from "next/image";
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

// A salon-style hang on large screens: alternating widths and vertical offsets
// so the wall reads as curated rather than as a uniform grid.
const wallLayout = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-32",
  "lg:col-span-5 lg:col-start-2",
  "lg:col-span-5 lg:col-start-8 lg:mt-20",
  "lg:col-span-8 lg:col-start-3",
];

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
        <div className="mt-12 grid items-start gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-16 lg:grid-cols-12 lg:gap-y-24">
          {viewableArtworks.map((artwork, index) => {
            const details = [artwork.medium, artwork.year].filter(Boolean);

            return (
              <figure
                className={`group ${index === 0 ? "sm:col-span-2" : ""} ${wallLayout[index % wallLayout.length]}`}
                key={artwork.image}
              >
                <button
                  aria-label={
                    artwork.title ? `${viewLabel}: ${artwork.title}` : viewLabel
                  }
                  className="relative block w-full cursor-zoom-in overflow-hidden bg-line shadow-[0_32px_60px_-36px_rgba(31,27,22,0.6)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_70px_-34px_rgba(31,27,22,0.7)] focus-visible:outline-offset-4"
                  onClick={() => lightbox.open(index)}
                  type="button"
                >
                  <Image
                    alt={artwork.title || "Artwork"}
                    blurDataURL={artwork.lqip}
                    className="h-auto w-full transition duration-700 group-hover:scale-[1.02]"
                    height={artwork.height ?? 1000}
                    placeholder={artwork.lqip ? "blur" : "empty"}
                    sizes={
                      index === 0 || index === 4
                        ? "(min-width: 1024px) 66vw, 100vw"
                        : "(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                    }
                    src={artwork.image!}
                    width={artwork.width ?? 800}
                  />
                  <span className="pointer-events-none absolute bottom-4 right-4 bg-background/90 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.22em] text-foreground opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    {enlargeLabel}
                  </span>
                </button>

                <figcaption className="mt-5 flex gap-4">
                  <span className="pt-1 font-serif text-lg italic text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    {artwork.title ? (
                      <p className="font-serif text-2xl font-medium leading-tight">
                        {artwork.title}
                      </p>
                    ) : null}
                    {artwork.artist ? (
                      <p className="mt-1 text-sm text-foreground/80">
                        {artwork.artist}
                      </p>
                    ) : null}
                    {details.length > 0 ? (
                      <p className="mt-1 text-sm text-muted">
                        {details.join(" · ")}
                      </p>
                    ) : null}
                  </div>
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
