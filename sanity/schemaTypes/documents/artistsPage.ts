import { defineField, defineType } from "sanity";

export const artistsPage = defineType({
  name: "artistsPage",
  title: "Artists page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "localeString" }),
    defineField({ name: "intro", title: "Intro", type: "localeText" }),
    defineField({ name: "joinTitle", title: "Join box: heading", type: "localeString" }),
    defineField({ name: "joinBody", title: "Join box: text", type: "localeBlockContent" }),
    defineField({ name: "joinCta", title: "Join box: button label", type: "localeString" }),
    defineField({
      name: "joinEmail",
      title: "Join box: email address",
      type: "string",
      validation: (rule) => rule.email(),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Artists page" }),
  },
});
