import { defineArrayMember, defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Homepage",
  type: "document",
  groups: [
    { name: "index", title: "Section cards", default: true },
    { name: "about", title: "About section" },
  ],
  fields: [
    defineField({
      name: "indexGalleries",
      title: "Galleries card",
      description: "One short line under the Galleries card below the hero. Keep all four a similar length.",
      type: "localeString",
      group: "index",
    }),
    defineField({ name: "indexSymposiums", title: "Symposiums card", type: "localeString", group: "index" }),
    defineField({ name: "indexEvents", title: "Events card", type: "localeString", group: "index" }),
    defineField({ name: "indexArtists", title: "Artists card", type: "localeString", group: "index" }),
    defineField({
      name: "aboutFiguresLabel",
      title: "Figures heading",
      description: "Small heading above the large numbers. The text around them is in About page → Homepage section.",
      type: "localeString",
      group: "about",
    }),
    defineField({
      name: "aboutFigures",
      title: "Figures",
      description: 'Three large numbers, e.g. value "7", label "painters".',
      type: "array",
      group: "about",
      of: [defineArrayMember({ type: "galleryFact" })],
      validation: (rule) => rule.max(3),
    }),
  ],
  preview: {
    prepare: () => ({ title: "Homepage" }),
  },
});
