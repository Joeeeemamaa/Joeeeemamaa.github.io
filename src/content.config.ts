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
    /** A playable build on this site, e.g. /play/reach-branch/. */
    play: z.string().optional(),
    /** Private repo: the card shows "source private" instead of a link. */
    private: z.boolean().default(false),
    status: z.enum(['active', 'done', 'prototype', 'school']).default('done'),
    team: z.array(z.string()).optional(),
    /** The project this one builds on, credited at the top of its page. */
    basedOn: z.object({ name: z.string(), author: z.string(), url: z.string().url() }).optional(),
    /** Page theme. Leave out for the default terminal look. */
    theme: z.enum(['miku', 'map', 'cyber', 'jrpg', 'veil']).optional(),
    /** GIFs or images in public/media/, shown above the write-up. */
    media: z.array(z.object({ src: z.string(), alt: z.string() })).default([]),
    featured: z.boolean().default(false),
    /** Lower comes first. */
    order: z.number().default(100),
  }),
});

export const collections = { projects };
