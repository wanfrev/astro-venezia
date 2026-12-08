import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const events = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    dateLabel: z.string(),
    timeLabel: z.string(),
    category: z.string(),
    price: z.string().optional(),
    summary: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(1),
  }),
});

export const collections = { events };
