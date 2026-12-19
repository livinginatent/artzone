"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Artwork } from "@/types/content";

export function getArtworkDetails(artwork: Artwork) {
  return [artwork.artist, artwork.medium, artwork.year].filter(Boolean);
}

export function useArtworkLightbox(count: number) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || count === 0) {
        return current;
      }

      return (current - 1 + count) % count;
    });
  }, [count]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || count === 0) {
        return current;
      }

      return (current + 1) % count;
    });
  }, [count]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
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
  }, [activeIndex, close, showNext, showPrevious]);

  return { activeIndex, open: setActiveIndex, close, showPrevious, showNext };
}

type ArtworkLightboxProps = {
  artwork: Artwork | null;
  closeLabel: string;
  hasNavigation: boolean;
  nextLabel: string;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  previousLabel: string;
};

export function ArtworkLightbox({
  artwork,
  closeLabel,
  hasNavigation,
  nextLabel,
  onClose,
  onNext,
  onPrevious,
  previousLabel,
}: ArtworkLightboxProps) {
  if (!artwork?.image) {
    return null;
  }

  const details = getArtworkDetails(artwork);

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
      role="dialog"
    >
      <button
        aria-label={closeLabel}
        className="absolute inset-0 bg-foreground/80 backdrop-blur-[2px]"
        onClick={onClose}
        type="button"
      />

      <div className="relative z-10 flex w-full max-w-6xl flex-col overflow-hidden border border-line/70 bg-background shadow-[0_30px_80px_-30px_rgba(31,27,22,0.65)]">
        <div className="flex items-center justify-between border-b border-line/70 px-4 py-3 sm:px-5">
          <div className="min-w-0 pr-4">
            {artwork.title ? (
              <p className="truncate font-serif text-2xl font-medium">
                {artwork.title}
              </p>
            ) : null}
            {details.length > 0 ? (
              <p className="mt-1 truncate text-sm text-muted">
                {details.join(" · ")}
              </p>
            ) : null}
          </div>
          <button
            aria-label={closeLabel}
            className="inline-flex size-10 shrink-0 items-center justify-center border border-line/80 bg-surface text-foreground transition hover:border-line"
            onClick={onClose}
            type="button"
          >
            <span aria-hidden="true" className="text-xl leading-none">
              ×
            </span>
          </button>
        </div>

        <div className="relative bg-foreground p-4 sm:p-8">
          <div className="relative h-[60vh] w-full sm:h-[70vh]">
            <Image
              alt={artwork.title || "Artwork"}
              className="object-contain"
              fill
              priority
              sizes="100vw"
              src={artwork.image}
            />
          </div>

          {hasNavigation ? (
            <>
              <button
                aria-label={previousLabel}
                className="absolute left-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-line/30 bg-background/90 text-foreground transition hover:bg-background sm:left-5"
                onClick={onPrevious}
                type="button"
              >
                ‹
              </button>
              <button
                aria-label={nextLabel}
                className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border border-line/30 bg-background/90 text-foreground transition hover:bg-background sm:right-5"
                onClick={onNext}
                type="button"
              >
                ›
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
