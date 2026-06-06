import type { PortableTextBlock } from "@portabletext/types";

export type LocalizedText = {
  az: string;
  en: string;
};

export type Artwork = {
  title?: string;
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
  date: string;
  location: string;
  description: string;
  coverImage?: string;
  artists: Pick<Artist, "name" | "slug">[];
};

export type Event = {
  title: string;
  date: string;
  location: string;
  description: string;
};
