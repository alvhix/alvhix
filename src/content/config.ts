import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  // Type-check frontmatter using a schema
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    cardImage: z.string().optional(),
    draft: z.boolean(),
    tags: z.array(z.string()),
  }),
});

export const collections = { blog };
