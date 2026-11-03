import { defineField, defineType } from "sanity";

export const galleryArtwork = defineType({
  name: "galleryArtwork",
  title: "Artwork",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "optionalLocaleString" }),
    defineField({ name: "artist", title: "Artist", type: "string" }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "medium", title: "Medium", type: "optionalLocaleString" }),
    defineField({
      name: "year",
      title: "Year",
      type: "number",
    }),
  ],
  preview: {
    select: {
      title: "title.az",
      titleEn: "title.en",
      subtitle: "artist",
      media: "image",
    },
    prepare({ title, titleEn, subtitle, media }) {
      return {
        title: title || titleEn || "Untitled artwork",
        subtitle,
        media,
      };
    },
  },
});
