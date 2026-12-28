// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	// Served at https://opsore.com/docs/product-documentation/ (a Cloudflare Worker forwards that path here).
	// Links inside src/content must start with this base too. outDir repeats it so the files sit at that path on Vercel.
	site: 'https://opsore.com',
	base: '/docs/product-documentation',
	outDir: './dist/docs/product-documentation',
	// Hide the Astro dev toolbar (the Menu / Inspect / Audit box at the bottom of the page).
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: 'Opsore Docs',
			description: 'Documentation for the Opsore service desk platform.',
			logo: { src: './src/assets/opsore-logo.svg', alt: 'Opsore' },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			// English is the default language (served at /). Hinglish lives under /hinglish/.
			defaultLocale: 'root',
			locales: {
				root: { label: 'English', lang: 'en' },
				hinglish: { label: 'Hinglish', lang: 'hi-Latn' },
			},
			sidebar: [
				{
					label: 'Getting Started',
					translations: { 'hi-Latn': 'Shuruaat' },
					items: [{ autogenerate: { directory: 'getting-started' } }],
				},
				{
					label: 'Service Desk',
					items: [{ autogenerate: { directory: 'service-desk' } }],
				},
				{
					label: 'Assets & CMDB',
					items: [{ autogenerate: { directory: 'assets-cmdb' } }],
				},
				{
					label: 'Admin Center',
					items: [{ autogenerate: { directory: 'admin' } }],
				},
			],
		}),
	],
});
