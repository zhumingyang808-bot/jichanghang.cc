import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/knowledge' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum(['线路与技术', '价格与周期', '客户端与排障', '场景与安全']),
    intent: z.string(),
    publishedAt: z.string(),
    updatedAt: z.string(),
    answerFirst: z.string(),
    faqs: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
    relatedSlugs: z.array(z.string()).optional(),
  }),
});

export const collections = { knowledge };
