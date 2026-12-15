import { collections, products } from '#lib/data/products.js';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = ({ url }) => {
	// base path (ex.: '/loja-uniformes-sesi') derivado da própria URL do sitemap
	const root = url.origin + url.pathname.replace(/\/sitemap\.xml$/, '');
	const paths = [
		'/',
		'/tabela-de-precos',
		'/como-comprar',
		...collections.map((c) => `/${c.slug}`),
		...products.map((p) => `/produto/${p.slug}`)
	];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${root}${p}</loc></url>`).join('\n')}
</urlset>`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
