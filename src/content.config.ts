import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    dates: z.string(),
    repo: z.url().optional(),
    demo: z.url().optional(),
    order: z.number(),
    compact: z.boolean().default(false),
  }),
});

export const collections = { projects };
