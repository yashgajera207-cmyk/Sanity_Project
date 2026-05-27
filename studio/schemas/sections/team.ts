import { defineType } from "sanity";

export default defineType({
  name: "team",
  title: "Team",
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
      name: "members",
      title: "Members",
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
              name: "image",
              title: "Image",
              type: "image",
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