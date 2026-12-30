import type { APIContext } from 'astro';
import { formatHomeMarkdown, markdownResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return markdownResponse(formatHomeMarkdown(posts, context.site));
}
