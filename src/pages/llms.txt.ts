import type { APIContext } from 'astro';
import { formatLlmsTxt, plainTextResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return plainTextResponse(formatLlmsTxt(posts, context.site));
}
