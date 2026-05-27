import { defineType } from "sanity";

export default defineType({
  name: "cta",
  title: "CTA",
  type: "object",

  fields: [
    {
      name: "title",
      type: "string",
    },

    {
      name: "description",
      type: "text",
    },

    {
      name: "buttonText",
      type: "string",
    },

    {
      name: "buttonLink",
      type: "string",
    },

    {
      name: "image",
      type: "image",
      options: {
        hotspot: true,
      },
    },
  ],
});