// @ts-check
import { globSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

const base = '/docs/product-documentation';

// Hinglish is switched off (see src/content.config.ts). Its old addresses go to the same page in English.
const hinglishRedirects = Object.fromEntries(
	globSync('**/*.{md,mdx}', { cwd: './src/content/docs/hinglish' }).map((file) => {
		const page = file.replaceAll('\\', '/').replace(/\.mdx?$/, '').replace(/^index$/, '');
		return [`/hinglish/${page}`, `${base}/${page && `${page}/`}`];
	}),
);

// https://astro.build/config
export default defineConfig({
	// Served at https://opsore.com/docs/product-documentation/ (a Cloudflare Worker forwards that path here).
	// Links inside src/content must start with this base too. outDir repeats it so the files sit at that path on Vercel.
	site: 'https://opsore.com',
	base,
	redirects: hinglishRedirects,
	outDir: './dist/docs/product-documentation',
	// Hide the Astro dev toolbar (the Menu / Inspect / Audit box at the bottom of the page).
	devToolbar: { enabled: false },
	// React and Tailwind are for the shadcn/ui parts of the home page (src/styles/home.css).
	vite: { plugins: [tailwindcss()] },
	integrations: [
		react(),
		starlight({
			title: 'Opsore Docs',
			description: 'Documentation for the Opsore service desk platform.',
			logo: { src: './src/assets/opsore-logo.svg', alt: 'Opsore' },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/custom.css'],
			// Home page hero with the 3D scene and entrance animation; footer with the site links.
			components: { Hero: './src/components/Hero.astro', Footer: './src/components/Footer.astro' },
			lastUpdated: true,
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
