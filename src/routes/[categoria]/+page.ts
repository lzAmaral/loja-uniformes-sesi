import { error } from '@sveltejs/kit';
import { collections, collectionBySlug, inCollection } from '#lib/data/products.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => collections.map((c) => ({ categoria: c.slug }));

export const load: PageLoad = ({ params }) => {
	const collection = collectionBySlug(params.categoria);
	if (!collection) error(404, 'Página não encontrada');
	return { collection, products: inCollection(collection) };
};
