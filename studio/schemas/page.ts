import { defineField, defineType } from "sanity";

export default defineType({
  name: "page",
  title: "Page",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
      },
    }),

    defineField({
      name: "sections",
      title: "Sections",
      type: "array",
      of: [
        { type: "hero" },
        { type: "logoCloud" },
        { type: "services" },
        { type: "cta" },
        { type: "caseStudies" },
        { type: "process" },
        { type: "team" },
        { type: "testimonials" },
        { type: "contact" },
      ],
    }),
  ],
});