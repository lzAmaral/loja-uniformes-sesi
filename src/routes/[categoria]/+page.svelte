<script lang="ts">
	import { onMount } from 'svelte';
	import { browser } from '$app/env';
	import { page } from '$app/state';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { STORE } from '#lib/config.js';
	import { collections, minPrice } from '#lib/data/products.js';
	import ProductCard from '#lib/components/product/ProductCard.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const c = $derived(data.collection);

	const SORTS = [
		{ value: 'relevancia', label: 'Relevância' },
		{ value: 'menor-preco', label: 'Menor preço' },
		{ value: 'maior-preco', label: 'Maior preço' }
	];

	// searchParams só no navegador e só depois de montar: o HTML pré-renderizado sai em
	// "Relevância" e a hidratação não reordena a lista se ela já vier diferente do HTML.
	let mounted = $state(false);
	onMount(() => (mounted = true));
	const sort: string = $derived((browser && mounted && page.url.searchParams.get('ordem')) || 'relevancia');

	const visible = $derived.by(() => {
		const list = [...data.products];
		if (sort === 'menor-preco') list.sort((a, b) => minPrice(a) - minPrice(b));
		else if (sort === 'maior-preco') list.sort((a, b) => minPrice(b) - minPrice(a));
		return list;
	});

	function setSort(v: string) {
		const u = new URL(page.url.href);
		if (v && v !== 'relevancia') u.searchParams.set('ordem', v);
		else u.searchParams.delete('ordem');
		goto(u, { replace: true, reset: false });
	}

	const pills = collections.filter((x) => x.slug !== 'todas-as-pecas');
</script>

<svelte:head>
	<title>{c.title} | Uniforme SESI | {STORE.name}</title>
	<meta name="description" content={c.description} />
	<link rel="canonical" href={page.url.origin + page.url.pathname} />
	<meta property="og:title" content="{c.title} | {STORE.name}" />
	<meta property="og:description" content={c.description} />
	<meta property="og:url" content={page.url.origin + page.url.pathname} />
</svelte:head>

<div class="container plp">
	<nav class="crumbs" aria-label="Você está em">
		<a href={resolve('/')}>Início</a> <span aria-hidden="true">/</span> <span aria-current="page">{c.name}</span>
	</nav>

	<header class="head">
		<h1 class="display">{c.title}</h1>
		<p class="muted count">{data.products.length} {data.products.length === 1 ? 'peça' : 'peças'}</p>
	</header>

	<div class="toolbar">
		<nav class="pills" aria-label="Outras categorias">
			<a
				href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })}
				aria-current={c.slug === 'todas-as-pecas' ? 'page' : undefined}>Todas</a
			>
			{#each pills as p (p.slug)}
				<a href={resolve('/[categoria]', { categoria: p.slug })} aria-current={c.slug === p.slug ? 'page' : undefined}
					>{p.name}</a
				>
			{/each}
		</nav>
		<label class="sort">
			<span>Ordenar:</span>
			<select value={sort} onchange={(e) => setSort(e.currentTarget.value)}>
				{#each SORTS as s (s.value)}<option value={s.value}>{s.label}</option>{/each}
			</select>
		</label>
	</div>

	<div class="grid-products">
		{#each visible as p, i (p.slug)}
			<ProductCard product={p} eager={i < 2} />
		{/each}
	</div>
</div>

<style>
	.plp {
		padding-top: var(--space-6);
		padding-bottom: var(--space-section);
	}
	.crumbs {
		font-size: var(--text-xs);
		color: var(--ink-2);
		margin-bottom: var(--space-6);
	}
	.crumbs a {
		color: inherit;
	}
	.head {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-2) var(--space-4);
		margin-bottom: var(--space-6);
	}
	h1 {
		font-size: var(--text-2xl);
	}
	.count {
		font-size: var(--text-sm);
	}
	.toolbar {
		position: sticky;
		top: var(--header-h-compact);
		z-index: 5;
		background: var(--bg);
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-3) var(--space-6);
		padding-block: var(--space-3);
		margin-bottom: var(--space-6);
		border-bottom: 1px solid var(--line);
	}
	.pills {
		display: flex;
		gap: var(--space-2);
		overflow-x: auto;
		scrollbar-width: none;
		margin-inline: calc(var(--gutter) * -1);
		padding-inline: var(--gutter);
		max-width: calc(100% + var(--gutter) * 2);
	}
	.pills::-webkit-scrollbar {
		display: none;
	}
	.pills a {
		flex: none;
		display: inline-flex;
		align-items: center;
		min-height: 36px;
		padding: 0 0.9rem;
		border: 1px solid var(--line);
		border-radius: 999px;
		font-size: var(--text-xs);
		text-decoration: none;
		white-space: nowrap;
	}
	.pills a:hover {
		border-color: var(--ink);
	}
	.pills a[aria-current='page'] {
		background: var(--ink);
		border-color: var(--ink);
		color: var(--bg);
	}
	.sort {
		display: flex;
		align-items: center;
		gap: var(--space-2);
		font-size: var(--text-xs);
		color: var(--ink-2);
	}
	select {
		border: 0;
		background: none;
		font-size: var(--text-sm);
		color: var(--ink);
		padding: 0.5rem 0.25rem;
		cursor: pointer;
	}
	@media (min-width: 768px) {
		.pills {
			margin-inline: 0;
			padding-inline: 0;
			max-width: none;
			flex-wrap: wrap;
		}
	}
</style>
