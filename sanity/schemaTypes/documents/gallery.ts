import { defineField, defineType } from "sanity";

type GallerySlugSource = {
  name?: {
    az?: string;
    en?: string;
  };
};

export const gallery = defineType({
  name: "gallery",
  title: "Gallery",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "localeString",
      description: 'Shown as "Artzone Gallery {name}", e.g. "Riverside".',
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: (doc) => {
          const galleryDoc = doc as GallerySlugSource;
          return galleryDoc.name?.en || galleryDoc.name?.az || "gallery";
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
    }),
    defineField({ name: "tagline", title: "Tagline", type: "localeString" }),
    defineField({ name: "location", title: "Location", type: "localeString" }),
    defineField({
      name: "heroImage",
      title: "Hero image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "intro",
      title: "Intro",
      description: "A short lead paragraph shown large on the page.",
      type: "localeText",
    }),
    defineField({ name: "description", title: "Description", type: "localeText" }),
    defineField({
      name: "facts",
      title: "Facts",
      type: "array",
      of: [{ type: "galleryFact" }],
      validation: (rule) => rule.max(4),
    }),
    defineField({
      name: "artworks",
      title: "Artworks",
      type: "array",
      of: [{ type: "galleryArtwork" }],
    }),
    defineField({ name: "address", title: "Address", type: "localeString" }),
    defineField({ name: "openingHours", title: "Opening hours", type: "localeString" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "mapUrl", title: "Map link", type: "url" }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "name.az",
      subtitle: "location.az",
      media: "heroImage",
    },
  },
});
