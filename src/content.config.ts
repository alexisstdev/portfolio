import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*.md" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      order: z.number(),
      featured: z.boolean().default(false),
      summary: z.string(),
      cover: image(),
      stack: z.array(z.string()),
      github: z.url().optional(),
      live: z.url().optional(),
    }),
});

export const collections = { projects };
