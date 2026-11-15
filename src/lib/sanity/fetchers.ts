import "server-only";
import { sanityClient } from "./client";
import {
  aboutPageQuery,
  artistBySlugQuery,
  artistsPageQuery,
  artistsQuery,
  eventsQuery,
  galleriesPageQuery,
  galleriesQuery,
  galleryBySlugQuery,
  symposiumBySlugQuery,
  symposiumsQuery,
} from "./queries";
import {
  sampleArtists,
  sampleEvents,
  sampleSymposiums,
} from "@/lib/sample-content";
import type {
  AboutPage,
  Artist,
  ArtistsPage,
  Event,
  GalleriesPage,
  Gallery,
  GallerySummary,
  Symposium,
} from "@/types/content";
import type { Locale } from "@/i18n/routing";

function normalizeLocale(locale: string): Locale {
  return locale === "en" ? "en" : "az";
}

export async function getArtists(locale: Locale): Promise<Artist[]> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) return sampleArtists[safeLocale];

  return sanityClient.fetch(artistsQuery, { locale: safeLocale });
}

export async function getArtistBySlug(
  slug: string,
  locale: Locale,
): Promise<Artist | null> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) {
    return (
      sampleArtists[safeLocale].find((artist) => artist.slug === slug) ?? null
    );
  }

  return sanityClient.fetch(artistBySlugQuery, { slug, locale: safeLocale });
}

export async function getSymposiums(locale: Locale): Promise<Symposium[]> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) return sampleSymposiums[safeLocale];

  return sanityClient.fetch(symposiumsQuery, { locale: safeLocale });
}

export async function getSymposiumBySlug(
  slug: string,
  locale: Locale,
): Promise<Symposium | null> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) {
    return (
      sampleSymposiums[safeLocale].find((symposium) => symposium.slug === slug) ??
      null
    );
  }

  return sanityClient.fetch(symposiumBySlugQuery, { slug, locale: safeLocale });
}

export async function getEvents(locale: Locale): Promise<Event[]> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) return sampleEvents[safeLocale];

  return sanityClient.fetch(eventsQuery, { locale: safeLocale });
}

export async function getGalleries(locale: Locale): Promise<GallerySummary[]> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) return [];

  return sanityClient.fetch(galleriesQuery, { locale: safeLocale });
}

export async function getGalleryBySlug(
  slug: string,
  locale: Locale,
): Promise<Gallery | null> {
  const safeLocale = normalizeLocale(locale);

  if (!sanityClient) return null;

  return sanityClient.fetch(galleryBySlugQuery, { slug, locale: safeLocale });
}

export async function getAboutPage(locale: Locale): Promise<AboutPage | null> {
  if (!sanityClient) return null;

  return sanityClient.fetch(aboutPageQuery, { locale: normalizeLocale(locale) });
}

export async function getGalleriesPage(
  locale: Locale,
): Promise<GalleriesPage | null> {
  if (!sanityClient) return null;

  return sanityClient.fetch(galleriesPageQuery, {
    locale: normalizeLocale(locale),
  });
}

export async function getArtistsPage(locale: Locale): Promise<ArtistsPage | null> {
  if (!sanityClient) return null;

  return sanityClient.fetch(artistsPageQuery, { locale: normalizeLocale(locale) });
}
