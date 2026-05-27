import { defineType } from "sanity";

export default defineType({
  name: "caseStudies",
  title: "Case Studies",
  type: "object",

  fields: [
    {
      name: "heading",
      title: "Heading",
      type: "string",
    },

    {
      name: "description",
      title: "Description",
      type: "text",
    },

    {
      name: "studies",
      title: "Studies",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            {
              name: "title",
              title: "Title",
              type: "string",
            },

            {
              name: "description",
              title: "Description",
              type: "text",
            },

            {
              name: "link",
              title: "Link",
              type: "url",
            },
          ],
        },
      ],
    },
  ],
});