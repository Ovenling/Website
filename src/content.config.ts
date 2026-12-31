import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const productDocs = defineCollection({
  loader: glob({
    base: './src/content/product-docs',
    pattern: '**/*.md',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    order: z.number().int().nonnegative(),
    anchorRedirects: z.record(z.string(), z.string()).optional(),
    navigation: z.object({
      section: z.enum(['guides', 'reference', 'demos']),
      label: z.string().min(1),
    }).optional(),
  }),
});

export const collections = { productDocs };
