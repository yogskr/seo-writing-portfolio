import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

import { blogCategories } from "./data";

const categoryIds = blogCategories.map((category) => category.id);

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.md" }),
  schema: z
    .object({
      title: z.string(),
      description: z.string(),
      category: z.enum(categoryIds),
      // Required to publish; a draft can leave it out
      publishedDate: z.coerce.date().optional(),
      updatedDate: z.coerce.date().optional(),
      // Posts stay off the live site until this is set to false
      draft: z.boolean().default(true),
      // Short answer shown in the "In short" box above the article
      summary: z.string().optional(),
      // Code shown on the card when the post is featured
      preview: z.object({ caption: z.string(), code: z.string() }).optional(),
    })
    .refine(({ draft, publishedDate }) => draft || publishedDate, {
      message: "A post with draft: false needs a publishedDate",
      path: ["publishedDate"],
    }),
});

export const collections = { blog };
