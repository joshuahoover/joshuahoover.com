import type { APIContext } from 'astro';
import { formatArchiveMarkdown, markdownResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return markdownResponse(formatArchiveMarkdown(posts, context.site));
}
