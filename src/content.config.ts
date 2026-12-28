import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsSchema } from '@astrojs/starlight/schema';

// Only English is published. The Hinglish pages stay in src/content/docs/hinglish but are not built.
// To bring them back, use `docsLoader()` from '@astrojs/starlight/loaders' here, and in
// astro.config.mjs remove `hinglishRedirects` and add `defaultLocale` and `locales` again.
const englishOnly = glob({
	base: './src/content/docs',
	pattern: ['**/[^_]*.{md,mdx}', '!hinglish/**'],
});

export const collections = {
	docs: defineCollection({ loader: englishOnly, schema: docsSchema() }),
};
