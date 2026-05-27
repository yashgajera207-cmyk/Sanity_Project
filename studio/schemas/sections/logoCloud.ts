import { defineType } from "sanity";

export default defineType({
  name: "logoCloud",
  title: "Logo Cloud",
  type: "object",

  fields: [
    {
      name: "logos",
      title: "Logos",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            {
              name: "image",
              title: "Logo Image",
              type: "image",
            },
          ],
        },
      ],
    },
  ],
});