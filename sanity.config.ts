import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";

import { schemaTypes } from "./studio/schemas";
  
export default defineConfig({
  name: "default",
  title: "Positivus CMS",

  projectId: "fs7g9kgv",
  dataset: "production",

  plugins: [
    structureTool(),
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});