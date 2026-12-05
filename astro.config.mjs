// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
	site: 'https://coffeekumazaki.github.io',
	integrations: [sitemap()],
	markdown: {
		// 数式（$$ … $$）を KaTeX で描画するため remark/rehype の処理系を使う
		processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }),
		shikiConfig: { theme: 'min-dark' },
	},
});
