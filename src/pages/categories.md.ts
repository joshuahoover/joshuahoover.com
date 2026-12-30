import type { APIContext } from 'astro';
import { formatCategoriesMarkdown, markdownResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return markdownResponse(formatCategoriesMarkdown(posts, context.site));
}
