import { defineField, defineType } from "sanity";

type ArtistSlugSource = {
  name?: {
    az?: string;
    en?: string;
  };
};

export const artist = defineType({
  name: "artist",
  title: "Artist",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "localeString" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: (doc) => {
          const artistDoc = doc as ArtistSlugSource;
          return artistDoc.name?.az || artistDoc.name?.en || "artist";
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "bio", title: "Bio", type: "localeBlockContent" }),
    defineField({
      name: "profileImage",
      title: "Profile image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "artworks",
      title: "Artworks",
      type: "array",
      of: [{ type: "reference", to: [{ type: "artwork" }] }],
    }),
  ],
  preview: {
    select: {
      title: "name.az",
      media: "profileImage",
    },
  },
});
