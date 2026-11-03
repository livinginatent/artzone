import { defineField, defineType } from "sanity";

export const eventCategories = [
  { title: "Exhibition", value: "exhibition" },
  { title: "Talk", value: "talk" },
  { title: "Workshop", value: "workshop" },
  { title: "Performance", value: "performance" },
  { title: "Open studio", value: "openStudio" },
];

export const event = defineType({
  name: "event",
  title: "Event",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Title", type: "localeString" }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: { list: eventCategories, layout: "radio" },
    }),
    defineField({
      name: "date",
      title: "Starts",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "Ends",
      description: "Optional. For exhibitions, the last day of the run.",
      type: "datetime",
    }),
    defineField({ name: "location", title: "Location", type: "localeString" }),
    defineField({
      name: "gallery",
      title: "Gallery",
      description: "Optional. Links the event to one of the Artzone galleries.",
      type: "reference",
      to: [{ type: "gallery" }],
    }),
    defineField({ name: "description", title: "Description", type: "localeText" }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "admission",
      title: "Admission",
      description: 'e.g. "Free entry" or "Registration required".',
      type: "optionalLocaleString",
    }),
    defineField({ name: "registrationUrl", title: "Registration link", type: "url" }),
  ],
  orderings: [
    {
      title: "Date",
      name: "dateDesc",
      by: [{ field: "date", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title.az",
      subtitle: "location.az",
      media: "image",
    },
  },
});
