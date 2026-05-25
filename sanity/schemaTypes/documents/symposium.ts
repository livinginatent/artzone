import { defineField, defineType } from "sanity";

type SymposiumSlugSource = {
  title?: {
    az?: string;
    en?: string;
  };
};

export const symposium = defineType({
  name: "symposium",
  title: "Symposium",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "localeString" }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: (doc) => {
          const symposiumDoc = doc as SymposiumSlugSource;
          return symposiumDoc.title?.az || symposiumDoc.title?.en || "symposium";
        },
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "location", title: "Location", type: "localeString" }),
    defineField({ name: "description", title: "Description", type: "localeText" }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "artists",
      title: "Participating artists",
      type: "array",
      of: [{ type: "reference", to: [{ type: "artist" }] }],
    }),
  ],
  preview: {
    select: {
      title: "title.az",
      subtitle: "location.az",
      media: "coverImage",
    },
  },
});
