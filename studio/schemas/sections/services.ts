import { defineField, defineType } from "sanity";

export default defineType({
  name: "services",
  title: "Services",
  type: "object",

  fields: [
    defineField({
      name: "heading",
      title: "Heading",
      type: "string",
    }),

    defineField({
      name: "items",
      title: "Service Items",
      type: "array",

      of: [
        {
          type: "object",

          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
            }),

            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),

            defineField({
              name: "image",
              title: "Image",
              type: "image",
              options: {
                hotspot: true,
              },
            }),

            defineField({
              name: "variant",
              title: "Variant",
              type: "string",
              options: {
                list: [
                  { title: "Light", value: "light" },
                  { title: "Green", value: "green" },
                  { title: "Dark", value: "dark" },
                ],
              },
            }),
          ],
        },
      ],
    }),
  ],
});