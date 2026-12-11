import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['games', 'web', 'veilnet']),
    stack: z.array(z.string()),
    /** Public repo URL. Leave out when there is no repo. */
    repo: z.string().url().optional(),
    /** Private repo: the card shows "source private" instead of a link. */
    private: z.boolean().default(false),
    status: z.enum(['active', 'done', 'prototype', 'school']).default('done'),
    team: z.array(z.string()).optional(),
    featured: z.boolean().default(false),
    /** Lower comes first. */
    order: z.number().default(100),
  }),
});

export const collections = { projects };
