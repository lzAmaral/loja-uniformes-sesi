<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { STORE } from '#lib/config.js';
	import { products } from '#lib/data/products.js';
	import ProductCard from '#lib/components/product/ProductCard.svelte';

	const notFound = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{notFound ? 'Página não encontrada' : 'Algo deu errado'} | {STORE.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container page">
	<p class="caps muted">Erro {page.status}</p>
	<h1 class="display">{notFound ? 'Esta página não existe' : 'Algo deu errado'}</h1>
	<p class="muted">
		{notFound
			? 'O link pode estar desatualizado. As peças do uniforme continuam aqui embaixo.'
			: 'Tente de novo em instantes ou fale com a gente pelo WhatsApp.'}
	</p>
	<a class="btn btn--ink" href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })}>Ver todas as peças</a>

	<div class="grid-products more">
		{#each products.slice(0, 4) as p (p.slug)}<ProductCard product={p} />{/each}
	</div>
</div>

<style>
	.page {
		padding-top: var(--space-12);
		padding-bottom: var(--space-section);
		display: grid;
		gap: var(--space-4);
		justify-items: start;
	}
	h1 {
		font-size: var(--text-2xl);
	}
	.more {
		width: 100%;
		margin-top: var(--space-12);
	}
</style>
