import type { PortableTextBlock } from "@portabletext/types";

export type LocalizedText = {
  az: string;
  en: string;
};

export type Artwork = {
  title?: string;
  artist?: string;
  image?: string;
  medium?: string;
  year?: number;
};

export type Artist = {
  name: string;
  slug: string;
  bio: string | PortableTextBlock[];
  profileImage?: string;
  artworks: Artwork[];
};

export type Symposium = {
  title: string;
  slug: string;
  edition?: number;
  date: string;
  endDate?: string;
  location?: string;
  description?: string;
  coverImage?: string;
  coverWidth?: number;
  coverHeight?: number;
  coverLqip?: string;
};

export type SymposiumDetail = Symposium & {
  body?: PortableTextBlock[];
  participants: string[];
  artists: { name: string; nameAz: string; slug: string }[];
  links: { label?: string; url: string }[];
  gallery: GalleryArtwork[];
};

export type EventCategory =
  | "exhibition"
  | "talk"
  | "workshop"
  | "performance"
  | "openStudio";

export type Event = {
  id?: string;
  title: string;
  category?: EventCategory;
  date: string;
  endDate?: string;
  location: string;
  description: string;
  image?: string;
  lqip?: string;
  admission?: string;
  registrationUrl?: string;
  gallery?: { name: string; slug: string };
};

export type GalleryArtwork = Artwork & {
  width?: number;
  height?: number;
  lqip?: string;
};

export type GalleryFact = {
  label: string;
  value: string;
  url?: string;
};

export type GallerySummary = {
  name: string;
  slug: string;
  tagline?: string;
  location?: string;
  heroImage?: string;
  heroLqip?: string;
};

export type Gallery = GallerySummary & {
  intro?: string;
  description?: string;
  facts: GalleryFact[];
  artworks: GalleryArtwork[];
  address?: string;
  openingHours?: string;
  email?: string;
  mapUrl?: string;
};

export type HomePage = {
  indexGalleries?: string;
  indexSymposiums?: string;
  indexEvents?: string;
  indexArtists?: string;
  aboutFiguresLabel?: string;
  aboutFigures: { label?: string; value?: string }[];
};

export type AboutPage = {
  eyebrow?: string;
  title?: string;
  lead?: string;
  factsLabel?: string;
  facts: { label?: string; value?: string }[];
  body?: PortableTextBlock[];
  closing?: string;
  signature?: string;
  homeSummary?: string;
  homeHighlights: { text?: string }[];
};

export type GalleriesPage = {
  title?: string;
  intro?: string;
  body?: PortableTextBlock[];
  buyTitle?: string;
  buyText?: string;
  buyCta?: string;
  whatsapp?: string;
};

export type ArtistsPage = {
  title?: string;
  intro?: string;
  joinTitle?: string;
  joinBody?: PortableTextBlock[];
  joinCta?: string;
  joinEmail?: string;
};
