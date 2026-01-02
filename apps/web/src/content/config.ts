import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    excerpt: z.string().optional(),
    pubDate: z.date(),
    tags: z.array(z.string()),
    affiliate: z.boolean().default(false)
  })
});

export const collections = { posts };
