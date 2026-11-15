import { defineArrayMember, defineField, defineType } from "sanity";

export const aboutPage = defineType({
  name: "aboutPage",
  title: "About page",
  type: "document",
  groups: [
    { name: "page", title: "About page", default: true },
    { name: "home", title: "Homepage section" },
  ],
  fields: [
    defineField({ name: "eyebrow", title: "Eyebrow", type: "localeString", group: "page" }),
    defineField({ name: "title", title: "Title", type: "localeString", group: "page" }),
    defineField({
      name: "lead",
      title: "Lead paragraph",
      description: "Shown in large type under the title.",
      type: "localeText",
      group: "page",
    }),
    defineField({
      name: "factsLabel",
      title: "Facts heading",
      description: 'Heading above the facts list, e.g. "At a glance".',
      type: "localeString",
      group: "page",
    }),
    defineField({
      name: "facts",
      title: "Facts",
      type: "array",
      of: [defineArrayMember({ type: "galleryFact" })],
      group: "page",
    }),
    defineField({ name: "body", title: "Body", type: "localeBlockContent", group: "page" }),
    defineField({ name: "closing", title: "Closing quote", type: "localeText", group: "page" }),
    defineField({ name: "signature", title: "Quote signature", type: "localeString", group: "page" }),
    defineField({
      name: "homeSummary",
      title: "Summary",
      description: "Large sentence in the homepage about section.",
      type: "localeText",
      group: "home",
    }),
    defineField({
      name: "homeHighlights",
      title: "Highlights",
      description: "Short paragraphs beside the summary on the homepage.",
      type: "array",
      of: [defineArrayMember({ type: "localeText" })],
      group: "home",
    }),
  ],
  preview: {
    prepare: () => ({ title: "About page" }),
  },
});
