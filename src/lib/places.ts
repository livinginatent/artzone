import type { GallerySummary, Symposium } from "@/types/content";

/** Lowercase ASCII form, so "Tufandağ" and the slug "tufandag" compare equal. */
export function foldName(value: string) {
  return value
    .toLowerCase()
    .replace(/ə/g, "a")
    .replace(/ı/g, "i")
    .replace(/ş/g, "sh")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .trim();
}

/** Symposium locations start with the place: "Gabala, Savalan ASPI", "Uzbekistan: Tashkent, …". */
export function symposiumsInPlace<T extends { location?: string }>(symposiums: T[], place: string) {
  const wanted = foldName(place);
  return symposiums.filter(
    ({ location }) => foldName((location ?? "").split(/[,:]/)[0]) === wanted,
  );
}

export type FactPart = { text: string; href?: string };

/**
 * Splits a comma-separated fact into names and links the ones the site has a page for:
 * symposium places (only when every name is one) and resorts that are galleries.
 */
export function linkFact(
  value: string,
  symposiums: Symposium[],
  galleries: GallerySummary[],
): FactPart[] {
  const names = value.split(",").map((name) => name.trim()).filter(Boolean);
  const matches = names.map((name) => symposiumsInPlace(symposiums, name));

  if (matches.every((match) => match.length > 0)) {
    return names.map((text, index) => ({
      text,
      href:
        matches[index].length === 1
          ? `/symposiums/${matches[index][0].slug}`
          : `/symposiums?place=${encodeURIComponent(text)}`,
    }));
  }

  const parts = names.map((text) => {
    const words = foldName(text).split(/\s+/);
    const gallery = galleries.find(({ slug }) => words.includes(slug));
    return { text, href: gallery ? `/galleries/${gallery.slug}` : undefined };
  });

  return parts.some((part) => part.href) ? parts : [{ text: value }];
}
