import { defineType } from "sanity";

export default defineType({
  name: "contact",
  title: "Contact",
  type: "object",

  fields: [
    {
      name: "heading",
      type: "string",
    },
    {
      name: "title",
      type: "string",
    },
    {
      name: "description",
      type: "text",
    },
  ],
});