import type { APIContext } from 'astro';
import { formatCategoryMarkdown, markdownResponse } from '../../lib/llms';
import { getPublishedPosts, getTaxonomyCounts, slugify, type Post } from '../../lib/posts';

export async function getStaticPaths() {
	const posts = await getPublishedPosts();
	const categories = getTaxonomyCounts(posts, 'categories');

	return categories.map((cat) => ({
		params: { category: cat.slug },
		props: {
			categoryName: cat.name,
			categorySlug: cat.slug,
			posts: posts.filter((post) => post.data.categories.some((c) => slugify(c) === cat.slug)),
		},
	}));
}

interface Props {
	categoryName: string;
	categorySlug: string;
	posts: Post[];
}

export function GET(context: APIContext) {
	const { categoryName, categorySlug, posts } = context.props as Props;
	return markdownResponse(formatCategoryMarkdown(categoryName, categorySlug, posts, context.site));
}
