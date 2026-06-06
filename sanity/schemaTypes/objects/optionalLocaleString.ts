import { defineField, defineType } from "sanity";

export const optionalLocaleString = defineType({
  name: "optionalLocaleString",
  title: "Optional localized string",
  type: "object",
  fields: [
    defineField({
      name: "az",
      title: "Azerbaijani",
      type: "string",
    }),
    defineField({
      name: "en",
      title: "English",
      type: "string",
    }),
  ],
});
