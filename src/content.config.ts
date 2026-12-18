import { defineCollection} from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod'

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['commercial', 'personal']),
    category: z.string(),
    year: z.number().int().min(2015),
    summary: z.string().max(200),
    url: z.url().optional(),
    domain: z.string().optional(),
    repo: z.url().optional(),
    stack: z.array(z.string()).default([]),
    order: z.number().int().default(0),
    draft: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(),
    company: z.string(),
    start: z.number().int(),
    end: z.number().int().nullable(),
    summary: z.array(z.string().min(1)).min(1),
    order: z.number().int().default(0),
  }),
});

export const collections = { projects, experience };
