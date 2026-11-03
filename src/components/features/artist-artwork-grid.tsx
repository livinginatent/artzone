"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import type { Artwork } from "@/types/content";
import {
  ArtworkLightbox,
  getArtworkDetails,
  useArtworkLightbox,
} from "./artwork-lightbox";

type ArtistArtworkGridProps = {
  artworks: Artwork[];
  closeLabel: string;
  emptyMessage: string;
  heading: string;
  nextLabel: string;
  previousLabel: string;
  viewLabel: string;
  worksLabel?: string;
};

export function ArtistArtworkGrid({
  artworks,
  closeLabel,
  emptyMessage,
  heading,
  nextLabel,
  previousLabel,
  viewLabel,
  worksLabel,
}: ArtistArtworkGridProps) {
  const viewableArtworks = artworks.filter((artwork) => artwork.image);
  const lightbox = useArtworkLightbox(viewableArtworks.length);
  const activeArtwork =
    lightbox.activeIndex === null
      ? null
      : viewableArtworks[lightbox.activeIndex] ?? null;

  return (
    <>
      <section className="mt-16 md:mt-20">
        <div className="flex items-end justify-between gap-4 border-b border-line pb-4">
          <h2 className="text-sm uppercase tracking-[0.28em] text-accent">
            {heading}
          </h2>
          {worksLabel ? (
            <p className="text-xs uppercase tracking-[0.22em] text-muted">
              {worksLabel}
            </p>
          ) : null}
        </div>

        {artworks.length > 0 ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {artworks.reduce<{ items: ReactNode[]; viewableIndex: number }>(
              (acc, artwork, index) => {
                const details = getArtworkDetails(artwork);
                const hasCaption = Boolean(artwork.title || details.length > 0);
                const viewableIndex = artwork.image ? acc.viewableIndex : -1;
                const isClickable = viewableIndex >= 0;

                acc.items.push(
                  <article
                    className={`group overflow-hidden border border-line bg-surface transition ${
                      isClickable
                        ? "cursor-pointer hover:border-accent/35 hover:shadow-[0_18px_40px_-28px_rgba(31,27,22,0.45)]"
                        : ""
                    }`}
                    key={artwork.image ?? `artwork-${index}`}
                  >
                    {isClickable ? (
                      <button
                        aria-label={
                          artwork.title
                            ? `${viewLabel}: ${artwork.title}`
                            : viewLabel
                        }
                        className="block w-full text-left"
                        onClick={() => lightbox.open(viewableIndex)}
                        type="button"
                      >
                        <div className="relative aspect-[4/5] overflow-hidden bg-line">
                          <Image
                            alt={artwork.title || "Artwork"}
                            className="object-cover transition duration-500 group-hover:scale-[1.03]"
                            fill
                            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                            src={artwork.image!}
                          />
                        </div>
                        {hasCaption ? (
                          <div className="border-t border-line/70 p-5">
                            {artwork.title ? (
                              <h3 className="font-serif text-2xl font-medium leading-tight">
                                {artwork.title}
                              </h3>
                            ) : null}
                            {details.length > 0 ? (
                              <p
                                className={`text-sm text-muted ${artwork.title ? "mt-2" : ""}`}
                              >
                                {details.join(" · ")}
                              </p>
                            ) : null}
                          </div>
                        ) : null}
                      </button>
                    ) : (
                      <>
                        <div className="relative aspect-[4/5] overflow-hidden bg-line">
                          <div className="h-full w-full bg-[linear-gradient(135deg,#efe4d2,#d9c4a6)]" />
                        </div>
                        {hasCaption ? (
                          <div className="border-t border-line/70 p-5">
                            {artwork.title ? (
                              <h3 className="font-serif text-2xl font-medium leading-tight">
                                {artwork.title}
                              </h3>
                            ) : null}
                            {details.length > 0 ? (
                              <p
                                className={`text-sm text-muted ${artwork.title ? "mt-2" : ""}`}
                              >
                                {details.join(" · ")}
                              </p>
                            ) : null}
                          </div>
                        ) : null}
                      </>
                    )}
                  </article>,
                );

                if (artwork.image) {
                  acc.viewableIndex += 1;
                }

                return acc;
              },
              { items: [], viewableIndex: 0 },
            ).items}
          </div>
        ) : (
          <p className="mt-8 border border-dashed border-line bg-surface/60 p-8 text-muted">
            {emptyMessage}
          </p>
        )}
      </section>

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
