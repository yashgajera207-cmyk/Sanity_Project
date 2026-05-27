import { defineType } from "sanity";

export default defineType({
  name: "process",
  title: "Process",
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
      name: "steps",
      title: "Steps",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            {
              name: "stepNumber",
              title: "Step Number",
              type: "string",
            },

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
          ],
        },
      ],
    },
  ],
});