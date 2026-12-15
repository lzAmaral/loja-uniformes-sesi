import { error } from '@sveltejs/kit';
import { bySlug, collectionBySlug, products, related } from '#lib/data/products.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => products.map((p) => ({ slug: p.slug }));

export const load: PageLoad = ({ params }) => {
	const product = bySlug(params.slug);
	if (!product) error(404, 'Peça não encontrada');
	return {
		product,
		category: collectionBySlug(product.category)!,
		related: related(product, 6)
	};
};
