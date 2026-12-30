import type { APIContext } from 'astro';
import { formatLlmsFullTxt, plainTextResponse } from '../lib/llms';
import { getPublishedPosts } from '../lib/posts';

export async function GET(context: APIContext) {
	const posts = await getPublishedPosts();
	return plainTextResponse(formatLlmsFullTxt(posts, context.site));
}
