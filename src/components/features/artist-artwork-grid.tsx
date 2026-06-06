"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import type { Artwork } from "@/types/content";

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

function getArtworkDetails(artwork: Artwork) {
  return [artwork.medium, artwork.year].filter(Boolean);
}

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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeArtwork =
    activeIndex === null ? null : viewableArtworks[activeIndex] ?? null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || viewableArtworks.length === 0) {
        return current;
      }

      return (current - 1 + viewableArtworks.length) % viewableArtworks.length;
    });
  }, [viewableArtworks.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || viewableArtworks.length === 0) {
        return current;
      }

      return (current + 1) % viewableArtworks.length;
    });
  }, [viewableArtworks.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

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
                        onClick={() => setActiveIndex(viewableIndex)}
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

      {activeArtwork?.image ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
        >
          <button
            aria-label={closeLabel}
            className="absolute inset-0 bg-foreground/80 backdrop-blur-[2px]"
            onClick={closeLightbox}
            type="button"
          />

          <div className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden border border-line/70 bg-background shadow-[0_30px_80px_-30px_rgba(31,27,22,0.65)]">
            <div className="flex items-center justify-between border-b border-line/70 px-4 py-3 sm:px-5">
              <div className="min-w-0 pr-4">
                {activeArtwork.title ? (
                  <p className="truncate font-serif text-2xl font-medium">
                    {activeArtwork.title}
                  </p>
                ) : null}
                {getArtworkDetails(activeArtwork).length > 0 ? (
                  <p className="mt-1 truncate text-sm text-muted">
                    {getArtworkDetails(activeArtwork).join(" · ")}
                  </p>
                ) : null}
              </div>
              <button
                aria-label={closeLabel}
                className="inline-flex size-10 shrink-0 items-center justify-center border border-line/80 bg-surface text-foreground transition hover:border-line"
                onClick={closeLightbox}
                type="button"
              >
                <span aria-hidden="true" className="text-xl leading-none">
                  ×
                </span>
              </button>
            </div>

            <div className="relative bg-[#1f1b16] p-4 sm:p-8">
              <div className="relative h-[60vh] w-full sm:h-[70vh]">
                <Image
                  alt={activeArtwork.title || "Artwork"}
                  className="object-contain"
                  fill
                  priority
                  sizes="100vw"
                  src={activeArtwork.image}
                />
              </div>

              {viewableArtworks.length > 1 ? (
                <>
                  <button
                    aria-label={previousLabel}
                    className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-line/30 bg-background/90 text-foreground transition hover:bg-background sm:left-5"
                    onClick={showPrevious}
                    type="button"
                  >
                    ‹
                  </button>
                  <button
                    aria-label={nextLabel}
                    className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-line/30 bg-background/90 text-foreground transition hover:bg-background sm:right-5"
                    onClick={showNext}
                    type="button"
                  >
                    ›
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
