import { defineType } from "sanity";

export default defineType({
  name: "testimonials",
  title: "Testimonials",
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
      name: "testimonials",
      title: "Testimonials",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            {
              name: "name",
              title: "Name",
              type: "string",
            },

            {
              name: "designation",
              title: "Designation",
              type: "string",
            },

            {
              name: "quote",
              title: "Quote",
              type: "text",
            },
          ],
        },
      ],
    },
  ],
});