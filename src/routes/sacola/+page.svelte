<script lang="ts">
	import { resolve } from '$app/paths';
	import { cart } from '#lib/cart.svelte.js';
	import { STORE } from '#lib/config.js';
	import { products } from '#lib/data/products.js';
	import CartLines from '#lib/components/cart/CartLines.svelte';
	import CheckoutBox from '#lib/components/cart/CheckoutBox.svelte';
	import ProductCard from '#lib/components/product/ProductCard.svelte';
</script>

<svelte:head>
	<title>Sacola | {STORE.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="container page">
	<h1 class="display">Sacola</h1>

	{#if !cart.ready}
		<p class="muted">Carregando sua sacola…</p>
	{:else if cart.items.length === 0}
		<div class="empty">
			<p>Sua sacola está vazia.</p>
			<p class="muted">Escolha as peças e os tamanhos do uniforme e envie o pedido pelo WhatsApp.</p>
			<a class="btn btn--ink" href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })}>Ver todas as peças</a>
		</div>
		<h2 class="display sub">Mais pedidas</h2>
		<div class="grid-products">
			{#each products.slice(0, 4) as p (p.slug)}<ProductCard product={p} />{/each}
		</div>
	{:else}
		<div class="layout">
			<section aria-label="Itens da sacola">
				<p class="muted count">{cart.count} {cart.count === 1 ? 'item' : 'itens'}</p>
				<CartLines />
				<button class="clear" onclick={() => cart.clear()}>Esvaziar sacola</button>
			</section>
			<aside aria-label="Resumo do pedido">
				<CheckoutBox />
			</aside>
		</div>
	{/if}
</div>

<style>
	.page {
		padding-top: var(--space-8);
		padding-bottom: var(--space-section);
	}
	h1 {
		font-size: var(--text-2xl);
		margin-bottom: var(--space-6);
	}
	.count {
		font-size: var(--text-sm);
		padding-bottom: var(--space-2);
		border-bottom: 1px solid var(--line);
	}
	.layout {
		display: grid;
		gap: var(--space-8);
	}
	aside {
		background: var(--surface);
		padding: var(--space-6);
		align-self: start;
	}
	.clear {
		margin-top: var(--space-4);
		background: none;
		border: 0;
		padding: 0.5rem 0;
		color: var(--ink-2);
		font-size: var(--text-xs);
		text-decoration: underline;
		cursor: pointer;
	}
	.empty {
		display: grid;
		gap: var(--space-3);
		justify-items: start;
		padding: var(--space-8) 0 var(--space-12);
	}
	.empty .btn {
		margin-top: var(--space-3);
	}
	.sub {
		font-size: var(--text-xl);
		margin-bottom: var(--space-6);
	}
	@media (min-width: 1024px) {
		.layout {
			grid-template-columns: minmax(0, 2fr) minmax(320px, 1fr);
			gap: var(--space-12);
		}
		aside {
			position: sticky;
			top: calc(var(--header-h-compact) + var(--space-6));
		}
	}
</style>
