import { defineField, defineType } from "sanity";

export const galleryFact = defineType({
  name: "galleryFact",
  title: "Fact",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "localeString" }),
    defineField({ name: "value", title: "Value", type: "localeString" }),
  ],
  preview: {
    select: {
      title: "value.az",
      subtitle: "label.az",
    },
  },
});
