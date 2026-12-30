import {
	LINKEDIN_URL,
	SITE_AUTHOR,
	SITE_DESCRIPTION,
	SITE_TITLE,
	SITE_URL,
	STRAVA_URL,
} from '../consts';
import {
	formatDate,
	getExcerpt,
	getPostSlug,
	getPostUrl,
	getReadingTime,
	getTaxonomyCounts,
	groupPostsByYear,
	slugify,
	type Post,
} from './posts';

function getSiteOrigin(site?: URL): string {
	return (site?.toString() ?? SITE_URL).replace(/\/+$/, '');
}

function absoluteUrl(path: string, site?: URL): string {
	return new URL(path, `${getSiteOrigin(site)}/`).toString();
}

function formatIsoDate(date: Date): string {
	return date.toISOString().slice(0, 10);
}

export function getPostMarkdownUrl(post: Post): string {
	return `/${getPostSlug(post)}.md`;
}

export function markdownResponse(body: string): Response {
	return new Response(body.trimEnd() + '\n', {
		headers: {
			'Content-Type': 'text/markdown; charset=utf-8',
		},
	});
}

export function plainTextResponse(body: string): Response {
	return new Response(body.trimEnd() + '\n', {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
}

export function formatPostMarkdown(post: Post, site?: URL): string {
	const htmlUrl = absoluteUrl(getPostUrl(post), site);
	const mdUrl = absoluteUrl(getPostMarkdownUrl(post), site);
	const readingTime = getReadingTime(post.body);
	const meta: string[] = [
		`- URL: ${htmlUrl}`,
		`- Markdown: ${mdUrl}`,
		`- Author: ${SITE_AUTHOR}`,
		`- Published: ${formatDate(post.data.pubDate)} (${formatIsoDate(post.data.pubDate)})`,
	];

	if (post.data.updatedDate && post.data.updatedDate.valueOf() !== post.data.pubDate.valueOf()) {
		meta.push(
			`- Updated: ${formatDate(post.data.updatedDate)} (${formatIsoDate(post.data.updatedDate)})`
		);
	}

	meta.push(`- Reading time: ${readingTime} min`);

	if (post.data.categories.length > 0) {
		const links = post.data.categories.map(
			(cat) => `[${cat}](${absoluteUrl(`/categories/${slugify(cat)}.md`, site)})`
		);
		meta.push(`- Categories: ${links.join(', ')}`);
	}

	if (post.data.tags.length > 0) {
		const links = post.data.tags.map(
			(tag) => `[#${tag}](${absoluteUrl(`/tags/${slugify(tag)}.md`, site)})`
		);
		meta.push(`- Tags: ${links.join(', ')}`);
	}

	const body = (post.body ?? '').trim();

	return [`# ${post.data.title}`, '', ...meta, '', '---', '', body].join('\n');
}

export function formatHomeMarkdown(posts: Post[], site?: URL): string {
	const recent = posts.slice(0, 12);
	const lines = [
		`# ${SITE_AUTHOR}`,
		'',
		`> ${SITE_DESCRIPTION}`,
		'',
		`Personal site and blog archive of ${SITE_AUTHOR} (${absoluteUrl('/', site)}).`,
		'',
		'## Links',
		'',
		`- [LinkedIn](${LINKEDIN_URL})`,
		`- [Strava](${STRAVA_URL})`,
		'',
		'## Site Map',
		'',
		`- [The Archives](${absoluteUrl('/archive.md', site)}): All ${posts.length} posts grouped by year.`,
		`- [Topics & Categories](${absoluteUrl('/categories.md', site)}): Browse posts by category and tag.`,
		`- [Tags](${absoluteUrl('/tags.md', site)}): Complete tag index.`,
		`- [LLMs Index (llms.txt)](${absoluteUrl('/llms.txt', site)}): Machine-readable site map for LLMs.`,
		`- [Full Content (llms-full.txt)](${absoluteUrl('/llms-full.txt', site)}): All published posts in a single Markdown file.`,
		`- [RSS Feed](${absoluteUrl('/rss.xml', site)})`,
		`- [XML Sitemap](${absoluteUrl('/sitemap-index.xml', site)})`,
		'',
		'## Recent Posts',
		'',
		...recent.map(
			(post) =>
				`- [${post.data.title}](${absoluteUrl(getPostMarkdownUrl(post), site)}) (${formatIsoDate(post.data.pubDate)})`
		),
	];

	return lines.join('\n');
}

export function formatArchiveMarkdown(posts: Post[], site?: URL): string {
	const groups = groupPostsByYear(posts);
	const lines = [
		'# The Archives',
		'',
		`> Chronological archive of all ${posts.length} published posts on ${SITE_TITLE}.`,
		'',
		`- HTML: ${absoluteUrl('/archive/', site)}`,
		`- Index: ${absoluteUrl('/llms.txt', site)}`,
	];

	for (const { year, posts: yearPosts } of groups) {
		lines.push('', `## ${year}`, '');
		for (const post of yearPosts) {
			lines.push(
				`- ${formatIsoDate(post.data.pubDate)}: [${post.data.title}](${absoluteUrl(getPostMarkdownUrl(post), site)})`
			);
		}
	}

	return lines.join('\n');
}

export function formatCategoriesMarkdown(posts: Post[], site?: URL): string {
	const categories = getTaxonomyCounts(posts, 'categories');
	const tags = getTaxonomyCounts(posts, 'tags');

	const lines = [
		'# Topics',
		'',
		`> Browse all ${posts.length} posts by category or tag on ${SITE_TITLE}.`,
		'',
		`- HTML: ${absoluteUrl('/categories/', site)}`,
		`- Index: ${absoluteUrl('/llms.txt', site)}`,
		'',
		'## Categories',
		'',
		...categories.map(
			(cat) =>
				`- [${cat.name}](${absoluteUrl(`/categories/${cat.slug}.md`, site)}): ${cat.count} ${cat.count === 1 ? 'post' : 'posts'}`
		),
		'',
		'## Tags',
		'',
		...tags.map(
			(tag) =>
				`- [#${tag.name}](${absoluteUrl(`/tags/${tag.slug}.md`, site)}): ${tag.count} ${tag.count === 1 ? 'post' : 'posts'}`
		),
	];

	return lines.join('\n');
}

export function formatCategoryMarkdown(
	categoryName: string,
	categorySlug: string,
	posts: Post[],
	site?: URL
): string {
	const lines = [
		`# ${categoryName}`,
		'',
		`> ${posts.length} ${posts.length === 1 ? 'post' : 'posts'} filed under ${categoryName} on ${SITE_TITLE}.`,
		'',
		`- HTML: ${absoluteUrl(`/categories/${categorySlug}/`, site)}`,
		`- All Topics: ${absoluteUrl('/categories.md', site)}`,
		'',
		'## Posts',
		'',
		...posts.map(
			(post) =>
				`- [${post.data.title}](${absoluteUrl(getPostMarkdownUrl(post), site)}) (${formatIsoDate(post.data.pubDate)})`
		),
	];

	return lines.join('\n');
}

export function formatTagsMarkdown(posts: Post[], site?: URL): string {
	const tags = getTaxonomyCounts(posts, 'tags');
	const lines = [
		'# Tags',
		'',
		`> ${tags.length} ${tags.length === 1 ? 'tag' : 'tags'} across ${posts.length} posts on ${SITE_TITLE}.`,
		'',
		`- HTML: ${absoluteUrl('/tags/', site)}`,
		`- Index: ${absoluteUrl('/llms.txt', site)}`,
		'',
		'## All Tags',
		'',
		...tags.map(
			(tag) =>
				`- [#${tag.name}](${absoluteUrl(`/tags/${tag.slug}.md`, site)}): ${tag.count} ${tag.count === 1 ? 'post' : 'posts'}`
		),
	];

	return lines.join('\n');
}

export function formatTagMarkdown(
	tagName: string,
	tagSlug: string,
	posts: Post[],
	site?: URL
): string {
	const lines = [
		`# #${tagName}`,
		'',
		`> ${posts.length} ${posts.length === 1 ? 'post' : 'posts'} tagged #${tagName} on ${SITE_TITLE}.`,
		'',
		`- HTML: ${absoluteUrl(`/tags/${tagSlug}/`, site)}`,
		`- All Tags: ${absoluteUrl('/tags.md', site)}`,
		'',
		'## Posts',
		'',
		...posts.map(
			(post) =>
				`- [${post.data.title}](${absoluteUrl(getPostMarkdownUrl(post), site)}) (${formatIsoDate(post.data.pubDate)})`
		),
	];

	return lines.join('\n');
}

export function formatLlmsTxt(posts: Post[], site?: URL): string {
	const categories = getTaxonomyCounts(posts, 'categories');
	const lines = [
		`# ${SITE_TITLE}`,
		'',
		`> ${SITE_DESCRIPTION}`,
		'',
		`This site is the personal website and blog archive of ${SITE_AUTHOR} (${absoluteUrl('/', site)}), containing ${posts.length} published posts. Every page has a clean Markdown counterpart at its \`.md\` URL.`,
		'',
		'## Site Map',
		'',
		`- [Home](${absoluteUrl('/index.md', site)}): Profile links, site overview, and recent posts.`,
		`- [The Archives](${absoluteUrl('/archive.md', site)}): Chronological index of all ${posts.length} posts grouped by year.`,
		`- [Topics](${absoluteUrl('/categories.md', site)}): Browse posts by category and tag.`,
		`- [Tags](${absoluteUrl('/tags.md', site)}): Complete list of tags with post counts.`,
		`- [Full Site Content](${absoluteUrl('/llms-full.txt', site)}): All ${posts.length} published posts concatenated in a single Markdown document.`,
		`- [RSS Feed](${absoluteUrl('/rss.xml', site)}): Latest posts in RSS 2.0 format.`,
		`- [XML Sitemap](${absoluteUrl('/sitemap-index.xml', site)}): Standard XML sitemap of HTML URLs.`,
		'',
		'## Categories',
		'',
		...categories.map(
			(cat) =>
				`- [${cat.name}](${absoluteUrl(`/categories/${cat.slug}.md`, site)}): ${cat.count} ${cat.count === 1 ? 'post' : 'posts'}`
		),
		'',
		'## Posts',
		'',
		...posts.map((post) => {
			const excerpt = getExcerpt(post, 140);
			const suffix = excerpt ? ` — ${excerpt}` : '';
			return `- [${post.data.title}](${absoluteUrl(getPostMarkdownUrl(post), site)}): ${formatIsoDate(post.data.pubDate)}${suffix}`;
		}),
		'',
		'## Optional',
		'',
		`- [LinkedIn](${LINKEDIN_URL}): Professional profile for ${SITE_AUTHOR}.`,
		`- [Strava](${STRAVA_URL}): Cycling and athletic profile for ${SITE_AUTHOR}.`,
	];

	return lines.join('\n');
}

export function formatLlmsFullTxt(posts: Post[], site?: URL): string {
	const header = [
		`# ${SITE_TITLE} — Full Site Content`,
		'',
		`> ${SITE_DESCRIPTION}`,
		'',
		`Author: ${SITE_AUTHOR}`,
		`Site: ${absoluteUrl('/', site)}`,
		`Index: ${absoluteUrl('/llms.txt', site)}`,
		`Sitemap: ${absoluteUrl('/sitemap-index.xml', site)}`,
		`Posts: ${posts.length}`,
		'',
		'---',
		'',
	].join('\n');

	const postSections = posts.map((post) => formatPostMarkdown(post, site));
	return header + postSections.join('\n\n---\n\n');
}
