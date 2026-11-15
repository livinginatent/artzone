import { defineField, defineType } from "sanity";

export const galleriesPage = defineType({
  name: "galleriesPage",
  title: "Galleries page",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "localeString" }),
    defineField({
      name: "intro",
      title: "Intro",
      description: "Shown under the title and used as the page description for search engines.",
      type: "localeText",
    }),
    defineField({ name: "body", title: "Body", type: "localeBlockContent" }),
    defineField({ name: "buyTitle", title: "Buying box: heading", type: "localeString" }),
    defineField({ name: "buyText", title: "Buying box: text", type: "localeText" }),
    defineField({ name: "buyCta", title: "Buying box: button label", type: "localeString" }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp number",
      description: "International format, digits only, e.g. 994502103188.",
      type: "string",
      validation: (rule) =>
        rule.regex(/^\d{8,15}$/, { name: "digits only" }),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Galleries page" }),
  },
});
