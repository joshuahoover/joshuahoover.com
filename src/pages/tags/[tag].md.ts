import type { APIContext } from 'astro';
import { formatTagMarkdown, markdownResponse } from '../../lib/llms';
import { getPublishedPosts, getTaxonomyCounts, slugify, type Post } from '../../lib/posts';

export async function getStaticPaths() {
	const posts = await getPublishedPosts();
	const tags = getTaxonomyCounts(posts, 'tags');

	return tags.map((tag) => ({
		params: { tag: tag.slug },
		props: {
			tagName: tag.name,
			tagSlug: tag.slug,
			posts: posts.filter((post) => post.data.tags.some((t) => slugify(t) === tag.slug)),
		},
	}));
}

interface Props {
	tagName: string;
	tagSlug: string;
	posts: Post[];
}

export function GET(context: APIContext) {
	const { tagName, tagSlug, posts } = context.props as Props;
	return markdownResponse(formatTagMarkdown(tagName, tagSlug, posts, context.site));
}
