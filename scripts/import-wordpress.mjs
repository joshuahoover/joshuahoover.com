#!/usr/bin/env node
/**
 * WordPress WXR XML -> Astro Content Collections importer
 *
 * Usage:
 *   npm run import:wp -- path/to/wordpress-export.xml [--clean] [--include-drafts] [--download-media]
 *
 * Flags:
 *   --clean           Remove existing files in src/content/posts before importing
 *   --include-drafts  Import draft/pending/private posts with draft: true
 *   --download-media  Download referenced wp-content/uploads images into public/images/wp/
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import TurndownService from 'turndown';

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, 'src', 'content', 'posts');
const PAGES_DIR = path.join(ROOT, 'src', 'content', 'pages');
const MEDIA_DIR = path.join(ROOT, 'public', 'images', 'wp');
const REDIRECTS_FILE = path.join(ROOT, 'public', '_redirects');

const args = process.argv.slice(2);
const xmlPath = args.find((a) => !a.startsWith('--'));
const clean = args.includes('--clean');
const includeDrafts = args.includes('--include-drafts');
const downloadMedia = args.includes('--download-media');

if (!xmlPath) {
	console.error(
		'Usage: npm run import:wp -- path/to/wordpress-export.xml [--clean] [--include-drafts] [--download-media]'
	);
	process.exit(1);
}

const turndown = new TurndownService({
	headingStyle: 'atx',
	codeBlockStyle: 'fenced',
	bulletListMarker: '-',
	emDelimiter: '*',
});

// Preserve WordPress <pre> code blocks cleanly
turndown.addRule('wpCodeBlock', {
	filter(node) {
		return node.nodeName === 'PRE' && node.textContent != null;
	},
	replacement(_content, node) {
		const codeEl = node.querySelector?.('code');
		const className = codeEl?.getAttribute?.('class') || node.getAttribute?.('class') || '';
		const langMatch = className.match(/(?:language-|lang-)([a-z0-9_+-]+)/i);
		const lang = langMatch ? langMatch[1] : '';
		const text = (codeEl?.textContent ?? node.textContent ?? '').replace(/\n+$/, '');
		return `\n\n\`\`\`${lang}\n${text}\n\`\`\`\n\n`;
	},
});

function toArray(value) {
	if (value == null) return [];
	return Array.isArray(value) ? value : [value];
}

function getText(value) {
	if (value == null) return '';
	if (typeof value === 'string') return value;
	if (typeof value === 'number' || typeof value === 'boolean') return String(value);
	if (typeof value === 'object' && '#text' in value) return String(value['#text'] ?? '');
	return '';
}

function decodeBasicEntities(str) {
	return str
		.replace(/&amp;/g, '&')
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&#039;/g, "'")
		.replace(/&#8217;/g, "'")
		.replace(/&#8216;/g, "'")
		.replace(/&#8220;/g, '"')
		.replace(/&#8221;/g, '"')
		.replace(/&#8211;/g, '–')
		.replace(/&#8212;/g, '—')
		.replace(/&nbsp;/g, ' ');
}

function sanitizeSlug(raw) {
	return String(raw || '')
		.toLowerCase()
		.normalize('NFKD')
		.replace(/[\u0300-\u036f]/g, '')
		.replace(/[^a-z0-9/-]+/g, '-')
		.replace(/-+/g, '-')
		.replace(/^[-/]+|[-/]+$/g, '');
}

function yamlString(value) {
	return JSON.stringify(String(value ?? ''));
}

function yamlList(items) {
	if (!items.length) return ' []';
	return `\n${items.map((item) => `  - ${yamlString(item)}`).join('\n')}`;
}

function extractPermalink(linkStr, slug, pubDate) {
	if (linkStr) {
		try {
			const url = new URL(linkStr);
			const pathname = url.pathname.replace(/^\/+|\/+$/g, '');
			if (pathname && !url.searchParams.has('p') && !url.searchParams.has('page_id')) {
				return pathname;
			}
		} catch {
			// Ignore malformed URLs
		}
	}
	const safeSlug = sanitizeSlug(slug);
	if (!safeSlug) return '';
	if (pubDate) {
		const y = pubDate.getUTCFullYear();
		const m = String(pubDate.getUTCMonth() + 1).padStart(2, '0');
		const d = String(pubDate.getUTCDate()).padStart(2, '0');
		return `${y}/${m}/${d}/${safeSlug}`;
	}
	return safeSlug;
}

function parseWpDate(raw) {
	const value = getText(raw).trim();
	if (!value || value.startsWith('0000-00-00')) return null;
	// WXR dates like "2020-08-10 14:30:00" are GMT when using wp:post_date_gmt
	const normalized = value.includes('T') ? value : `${value.replace(' ', 'T')}Z`;
	const date = new Date(normalized);
	return Number.isNaN(date.valueOf()) ? null : date;
}

function cleanWpHtml(rawHtml) {
	let html = rawHtml || '';
	// Strip Gutenberg block comments
	html = html.replace(/<!--\s*\/?wp:[\s\S]*?-->/g, '');
	// Convert [caption ...]...[/caption] shortcodes into <figure>
	html = html.replace(
		/\[caption[^\]]*\]([\s\S]*?)\[\/caption\]/gi,
		(_match, inner) => `<figure>${inner}</figure>`
	);
	// Convert double newlines in classic WP content to paragraphs if there are no block tags
	if (!/<(?:p|div|h[1-6]|ul|ol|blockquote|pre|table)\b/i.test(html)) {
		html = html
			.split(/\r?\n\s*\r?\n/)
			.map((block) => block.trim())
			.filter(Boolean)
			.map((block) => `<p>${block.replace(/\r?\n/g, '<br />')}</p>`)
			.join('\n\n');
	}
	return html.trim();
}

function buildDescription(excerptRaw, markdownBody) {
	const excerpt = decodeBasicEntities(getText(excerptRaw).replace(/<[^>]+>/g, ' '))
		.replace(/\s+/g, ' ')
		.trim();
	if (excerpt) return excerpt.slice(0, 260);
	const plain = markdownBody
		.replace(/^>+\s?/gm, '')
		.replace(/```[\s\S]*?```/g, '')
		.replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)/g, ' ')
		.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
		.replace(/\[\s*\]\([^)]*\)/g, ' ')
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[#*_`~]+/g, '')
		.replace(/\s+/g, ' ')
		.trim();
	if (plain.length <= 180) return plain;
	return `${plain.slice(0, 180).replace(/\s+\S*$/, '')}…`;
}

async function localizeMedia(markdown, downloadedMap) {
	const regex = /https?:\/\/[^\s)"'<>]+\/wp-content\/uploads\/([^\s)"'<>]+)/gi;
	const matches = [...markdown.matchAll(regex)];
	if (!matches.length) return markdown;

	let updated = markdown;
	for (const match of matches) {
		const fullUrl = match[0];
		const rawRel = match[1].replace(/^\/+/, '');
		const relPath = rawRel.split(/[?#]/)[0];
		if (!relPath) continue;
		if (downloadedMap.has(fullUrl)) {
			updated = updated.replaceAll(fullUrl, downloadedMap.get(fullUrl));
			continue;
		}
		const localRel = `/images/wp/${relPath}`;
		const localAbs = path.join(MEDIA_DIR, relPath);
		try {
			const res = await fetch(fullUrl);
			if (!res.ok) {
				console.warn(`  ! Failed to download media (${res.status}): ${fullUrl}`);
				continue;
			}
			const buffer = Buffer.from(await res.arrayBuffer());
			await fs.mkdir(path.dirname(localAbs), { recursive: true });
			await fs.writeFile(localAbs, buffer);
			downloadedMap.set(fullUrl, localRel);
			updated = updated.replaceAll(fullUrl, localRel);
		} catch (err) {
			console.warn(`  ! Error downloading media ${fullUrl}: ${err.message}`);
		}
	}
	return updated;
}

async function main() {
	const resolvedXml = path.resolve(xmlPath);
	const xmlContent = await fs.readFile(resolvedXml, 'utf8');

	const parser = new XMLParser({
		ignoreAttributes: false,
		attributeNamePrefix: '@_',
		parseTagValue: false,
		trimValues: false,
	});
	const doc = parser.parse(xmlContent);
	const channel = doc?.rss?.channel;
	if (!channel) {
		throw new Error('Could not find <rss><channel> in the provided XML file.');
	}

	const items = toArray(channel.item);
	console.log(`Found ${items.length} items in ${resolvedXml}`);

	await fs.mkdir(POSTS_DIR, { recursive: true });
	await fs.mkdir(PAGES_DIR, { recursive: true });

	if (clean) {
		const existing = await fs.readdir(POSTS_DIR);
		for (const file of existing) {
			if (file.endsWith('.md') || file.endsWith('.mdx')) {
				await fs.unlink(path.join(POSTS_DIR, file));
			}
		}
		console.log(`Cleaned existing posts in ${POSTS_DIR}`);
	}

	const downloadedMap = new Map();
	const redirects = new Set([
		'/feed/ /rss.xml 301',
		'/feed /rss.xml 301',
		'/rss/ /rss.xml 301',
		'/comments/feed/ /rss.xml 301',
	]);

	let postCount = 0;
	let pageCount = 0;
	let skippedCount = 0;
	const usedFilenames = new Set();

	for (const item of items) {
		const postType = getText(item['wp:post_type']).trim();
		if (postType !== 'post' && postType !== 'page') {
			continue;
		}

		const status = getText(item['wp:status']).trim();
		const isDraft = status !== 'publish';
		if (isDraft && !includeDrafts) {
			skippedCount += 1;
			continue;
		}

		const wpId = Number.parseInt(getText(item['wp:post_id']), 10) || undefined;
		const title = decodeBasicEntities(getText(item.title).trim()) || 'Untitled';
		const wpSlug = sanitizeSlug(getText(item['wp:post_name']).trim() || title);
		const wpLink = getText(item.link).trim();
		const pubDate =
			parseWpDate(item['wp:post_date_gmt']) ??
			parseWpDate(item['wp:post_date']) ??
			(item.pubDate ? new Date(getText(item.pubDate)) : new Date());
		const updatedDate =
			parseWpDate(item['wp:post_modified_gmt']) ?? parseWpDate(item['wp:post_modified']) ?? undefined;

		const categories = [];
		const tags = [];
		for (const cat of toArray(item.category)) {
			const domain = typeof cat === 'object' ? cat['@_domain'] : '';
			const label = decodeBasicEntities(getText(cat).trim());
			if (!label) continue;
			if (domain === 'category' && !categories.includes(label)) {
				categories.push(label);
			} else if (domain === 'post_tag' && !tags.includes(label)) {
				tags.push(label);
			}
		}

		const cleanedHtml = cleanWpHtml(getText(item['content:encoded']));
		let markdown = turndown.turndown(cleanedHtml).trim();
		if (downloadMedia && markdown) {
			markdown = await localizeMedia(markdown, downloadedMap);
		}

		const description = buildDescription(item['excerpt:encoded'], markdown);
		const permalink = extractPermalink(wpLink, wpSlug, postType === 'post' ? pubDate : null);

		if (postType === 'post') {
			const datePrefix = pubDate.toISOString().slice(0, 10);
			let baseName = `${datePrefix}-${wpSlug.replace(/\//g, '-') || wpId || 'post'}`;
			if (usedFilenames.has(baseName)) {
				baseName = `${baseName}-${wpId ?? postCount}`;
			}
			usedFilenames.add(baseName);

			const frontmatter = [
				'---',
				`title: ${yamlString(title)}`,
				`description: ${yamlString(description)}`,
				`pubDate: ${pubDate.toISOString()}`,
				updatedDate ? `updatedDate: ${updatedDate.toISOString()}` : null,
				`categories:${yamlList(categories)}`,
				`tags:${yamlList(tags)}`,
				`draft: ${isDraft}`,
				permalink ? `permalink: ${yamlString(permalink)}` : null,
				wpId ? `wpId: ${wpId}` : null,
				wpSlug ? `wpSlug: ${yamlString(wpSlug)}` : null,
				wpLink ? `wpLink: ${yamlString(wpLink)}` : null,
				'---',
				'',
			]
				.filter((line) => line !== null)
				.join('\n');

			await fs.writeFile(path.join(POSTS_DIR, `${baseName}.md`), `${frontmatter}${markdown}\n`, 'utf8');
			postCount += 1;
		} else {
			const pageFile = wpSlug === 'about-me' ? 'about.md' : `${wpSlug.replace(/\//g, '-') || 'page'}.md`;
			if (wpSlug === 'about-me') {
				redirects.add('/about-me/ /about/ 301');
				redirects.add('/about-me /about/ 301');
			}

			const frontmatter = [
				'---',
				`title: ${yamlString(title)}`,
				`description: ${yamlString(description)}`,
				pubDate ? `pubDate: ${pubDate.toISOString()}` : null,
				updatedDate ? `updatedDate: ${updatedDate.toISOString()}` : null,
				permalink ? `permalink: ${yamlString(permalink)}` : null,
				wpId ? `wpId: ${wpId}` : null,
				wpSlug ? `wpSlug: ${yamlString(wpSlug)}` : null,
				wpLink ? `wpLink: ${yamlString(wpLink)}` : null,
				'---',
				'',
			]
				.filter((line) => line !== null)
				.join('\n');

			await fs.writeFile(path.join(PAGES_DIR, pageFile), `${frontmatter}${markdown}\n`, 'utf8');
			pageCount += 1;
		}
	}

	const redirectsContent = [
		'# Generated redirects for WordPress migration',
		...[...redirects],
		'',
	].join('\n');
	await fs.writeFile(REDIRECTS_FILE, redirectsContent, 'utf8');

	console.log('\nMigration complete:');
	console.log(`  Posts imported: ${postCount}`);
	console.log(`  Pages imported: ${pageCount}`);
	console.log(`  Skipped (draft/non-public): ${skippedCount}`);
	if (downloadMedia) {
		console.log(`  Media files downloaded: ${downloadedMap.size}`);
	}
	console.log(`  Redirects written: ${REDIRECTS_FILE}`);
	console.log('\nNext step: run `npm run build` to verify all pages and search index.');
}

main().catch((err) => {
	console.error(err);
	process.exit(1);
});
