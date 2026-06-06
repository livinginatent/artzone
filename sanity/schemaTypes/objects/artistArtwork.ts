import { defineField, defineType } from "sanity";

export const artistArtwork = defineType({
  name: "artistArtwork",
  title: "Artwork",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Title", type: "optionalLocaleString" }),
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
      subtitle: "year",
      media: "image",
    },
    prepare({ title, titleEn, subtitle, media }) {
      return {
        title: title || titleEn || "Untitled artwork",
        subtitle: subtitle ? String(subtitle) : undefined,
        media,
      };
    },
  },
});
