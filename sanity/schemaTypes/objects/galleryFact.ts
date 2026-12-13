import { defineField, defineType } from "sanity";

export const galleryFact = defineType({
  name: "galleryFact",
  title: "Fact",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Label", type: "localeString" }),
    defineField({ name: "value", title: "Value", type: "localeString" }),
    defineField({
      name: "url",
      title: "Link",
      description:
        'Optional. Makes the value a link, e.g. https://wa.me/994502103188 for WhatsApp.',
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https", "http", "mailto", "tel"] }),
    }),
  ],
  preview: {
    select: {
      title: "value.az",
      subtitle: "label.az",
    },
  },
});
