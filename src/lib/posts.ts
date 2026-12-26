import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function slugify(value: string): string {
	return value
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/&/g, ' and ')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export function getPostSlug(post: Post): string {
	const raw = post.data.permalink || post.id;
	return raw.replace(/^\/+|\/+$/g, '');
}

export function getPostUrl(post: Post): string {
	return `/${getPostSlug(post)}/`;
}

export async function getPublishedPosts(): Promise<Post[]> {
	const posts = await getCollection('posts', ({ data }) => !data.draft);
	return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function formatDate(date: Date): string {
	return date.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC',
	});
}

export function formatShortDate(date: Date): string {
	return date.toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC',
	});
}

export function getReadingTime(body: string | undefined): number {
	if (!body) return 1;
	const words = body.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 220));
}

export function getTaxonomyCounts(
	posts: Post[],
	field: 'categories' | 'tags'
): Array<{ name: string; slug: string; count: number }> {
	const counts = new Map<string, { name: string; slug: string; count: number }>();

	for (const post of posts) {
		for (const item of post.data[field]) {
			const name = item.trim();
			if (!name) continue;
			const slug = slugify(name);
			if (!slug) continue;
			const existing = counts.get(slug);
			if (existing) {
				existing.count += 1;
			} else {
				counts.set(slug, { name, slug, count: 1 });
			}
		}
	}

	return [...counts.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function groupPostsByYear(posts: Post[]): Array<{ year: number; posts: Post[] }> {
	const map = new Map<number, Post[]>();
	for (const post of posts) {
		const year = post.data.pubDate.getUTCFullYear();
		const list = map.get(year) ?? [];
		list.push(post);
		map.set(year, list);
	}
	return [...map.entries()]
		.sort((a, b) => b[0] - a[0])
		.map(([year, items]) => ({ year, posts: items }));
}

export function stripMarkdown(input: string): string {
	return input
		.replace(/^>+\s?/gm, '')
		.replace(/```[\s\S]*?```/g, '')
		.replace(/`([^`]+)`/g, '$1')
		// Linked images: [![alt](img "title")](href "title")
		.replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, ' ')
		// Standalone images: ![alt](img "title")
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		// Empty links left behind after stripping images: [](href "title")
		.replace(/\[\s*\]\([^)]*\)/g, ' ')
		// Regular markdown links: [label](href)
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		// Unclosed trailing empty link fragments from truncated descriptions
		.replace(/\[\s*\]\([^)]*$/g, ' ')
		// WordPress captions/shortcodes
		.replace(/\[\/?[a-z_-]+[^\]]*\]/gi, ' ')
		.replace(/[#*_~]+/g, '')
		.replace(/<[^>]+>/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export function getFirstImage(post: Post): { src: string; alt: string } | null {
	const body = post.body ?? '';
	// Match Markdown image: ![alt](url "optional title")
	const mdMatch = body.match(/!\[([^\]]*)\]\(([^\s)"]+)(?:\s+"[^"]*")?\)/);
	if (mdMatch) {
		return {
			src: mdMatch[2],
			alt: mdMatch[1].trim() || post.data.title,
		};
	}
	// Fallback: HTML <img> tag
	const htmlMatch = body.match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
	if (htmlMatch) {
		const altMatch = htmlMatch[0].match(/alt=["']([^"']*)["']/i);
		return {
			src: htmlMatch[1],
			alt: altMatch?.[1]?.trim() || post.data.title,
		};
	}
	return null;
}

export function getExcerpt(post: Post, maxLength = 210): string {
	// If description contains leftover markdown link/image syntax, derive a clean excerpt from body
	const rawDesc = post.data.description?.trim() ?? '';
	const descHasArtifacts = /\[\s*\]\(|!\[/.test(rawDesc);
	const source = !rawDesc || descHasArtifacts ? (post.body ?? '') : rawDesc;
	const raw = stripMarkdown(source);
	if (raw.length <= maxLength) return raw;
	return `${raw.slice(0, maxLength).replace(/\s+\S*$/, '')}…`;
}
