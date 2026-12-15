import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

/**
 * BASE_PATH: subcaminho onde o site é servido (ex.: '/loja-uniformes-sesi' no GitHub Pages). Vazio = raiz.
 * SITE_URL: origem pública (ex.: 'https://www.anamodas.com.br'), usada em canonical, OG e sitemap.
 */
const base = process.env.BASE_PATH ?? '';
const origin = process.env.SITE_URL ?? 'http://localhost:4173';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Site 100% estático (pedido pelo WhatsApp não precisa de servidor).
			adapter: adapter({ fallback: '404.html' }),
			paths: { base: base as '' | `/${string}`, origin },
			prerender: { handleMissingId: 'ignore' }
		})
	]
});
