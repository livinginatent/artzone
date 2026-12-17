import { defineArrayMember, defineField, defineType } from "sanity";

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
      name: "edition",
      title: "Edition number",
      description: "e.g. 1 for the 1st symposium. Leave empty for special projects.",
      type: "number",
      validation: (rule) => rule.integer().positive(),
    }),
    defineField({
      name: "date",
      title: "Start date",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const start = (context.document as { date?: string } | undefined)?.date;
          return !endDate || !start || endDate >= start || "End date must be after the start date.";
        }),
    }),
    defineField({
      name: "location",
      title: "Location",
      description: 'Town and venue, e.g. "Qəbələ, Qafqaz Sport Hotel".',
      type: "localeString",
    }),
    defineField({
      name: "description",
      title: "Summary",
      description: "One or two sentences, shown on the symposium cards.",
      type: "localeText",
    }),
    defineField({
      name: "body",
      title: "Full text",
      description: "The article shown on the symposium page.",
      type: "localeBlockContent",
    }),
    defineField({
      name: "coverImage",
      title: "Poster",
      description: "The symposium poster or a cover photo.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "gallery",
      title: "Photos",
      description: "Photos from the week: the artists at work, outings, finished paintings. Shown as a gallery on the symposium page.",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "caption",
              title: "Caption",
              description: "Optional.",
              type: "optionalLocaleString",
            }),
          ],
        }),
      ],
      options: { layout: "grid" },
    }),
    defineField({
      name: "participants",
      title: "Participants",
      description:
        "Names of participating artists. Names that match an artist profile link to it automatically.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "artists",
      title: "Linked artist profiles",
      description: "Optional. Extra artist profiles to link from this symposium.",
      type: "array",
      of: [{ type: "reference", to: [{ type: "artist" }] }],
    }),
    defineField({
      name: "links",
      title: "Press links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "pressLink",
          fields: [
            defineField({ name: "label", title: "Label", type: "string" }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
          preview: { select: { title: "label", subtitle: "url" } },
        }),
      ],
    }),
  ],
  orderings: [
    { title: "Date, newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] },
  ],
  preview: {
    select: {
      title: "title.az",
      subtitle: "location.az",
      media: "coverImage",
    },
  },
});
