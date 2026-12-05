// ブログ（Field Notes）の RSS フィード。
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/profile';

export async function GET(context: APIContext) {
	const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort(
		(a, b) => b.data.date.valueOf() - a.data.date.valueOf(),
	);
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	return rss({
		title: `Field Notes — ${site.title}`,
		description: 'AI、教育、アルゴリズムについてのメモ。',
		site: context.site ?? site.url,
		customData: '<language>ja</language>',
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.date,
			link: `${base}/blog/${post.id}/`,
			categories: post.data.tags,
		})),
	});
}
