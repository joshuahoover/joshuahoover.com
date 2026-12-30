import type { APIContext } from 'astro';
import { formatPostMarkdown, markdownResponse } from '../lib/llms';
import { getPostSlug, getPublishedPosts, type Post } from '../lib/posts';

export async function getStaticPaths() {
	const posts = await getPublishedPosts();
	return posts.map((post) => ({
		params: { slug: getPostSlug(post) },
		props: { post },
	}));
}

interface Props {
	post: Post;
}

export function GET(context: APIContext) {
	const { post } = context.props as Props;
	return markdownResponse(formatPostMarkdown(post, context.site));
}
