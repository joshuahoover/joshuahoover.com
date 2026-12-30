import type { APIContext } from 'astro';
import { formatTagsMarkdown, markdownResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return markdownResponse(formatTagsMarkdown(posts, context.site));
}
