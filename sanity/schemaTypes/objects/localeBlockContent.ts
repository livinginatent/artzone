import { defineArrayMember, defineField, defineType } from "sanity";

const blockContent = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "Heading", value: "h2" },
      { title: "Quote", value: "blockquote" },
    ],
    lists: [{ title: "Bullet", value: "bullet" }],
    marks: {
      decorators: [
        { title: "Strong", value: "strong" },
        { title: "Emphasis", value: "em" },
      ],
      annotations: [],
    },
  }),
];

export const localeBlockContent = defineType({
  name: "localeBlockContent",
  title: "Localized rich text",
  type: "object",
  fields: [
    defineField({
      name: "az",
      title: "Azerbaijani",
      type: "array",
      of: blockContent,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "en",
      title: "English",
      type: "array",
      of: blockContent,
    }),
  ],
});
