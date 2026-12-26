import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional().default(''),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		categories: z.array(z.string()).default([]),
		tags: z.array(z.string()).default([]),
		draft: z.boolean().default(false),
		/** Exact URL path without leading/trailing slashes (preserves WordPress permalinks). */
		permalink: z.string().optional(),
		wpId: z.number().optional(),
		wpSlug: z.string().optional(),
		wpLink: z.string().optional(),
	}),
});

const pages = defineCollection({
	loader: glob({ base: './src/content/pages', pattern: '**/*.{md,mdx}' }),
	schema: z.object({
		title: z.string(),
		description: z.string().optional().default(''),
		pubDate: z.coerce.date().optional(),
		updatedDate: z.coerce.date().optional(),
		permalink: z.string().optional(),
		wpId: z.number().optional(),
		wpSlug: z.string().optional(),
		wpLink: z.string().optional(),
	}),
});

export const collections = { posts, pages };
