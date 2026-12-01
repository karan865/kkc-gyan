import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const examPages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/exam-pages' }),
  schema: z.object({
    exam: z.string(),
    page: z.string(),
    lang: z.enum(['en', 'hi']).default('en'),
    title: z.string().optional(),
    description: z.string().optional(),
    lastUpdated: z.union([z.string(), z.date()]).optional(),
  }),
});

export const collections = { examPages };
