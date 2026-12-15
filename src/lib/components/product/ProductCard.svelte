<script lang="ts">
	import { resolve } from '$app/paths';
	import { minPrice, type Product } from '#lib/data/products.js';
	import { brl, parcelaLabel } from '#lib/utils/money.js';
	import { imgSet } from '#lib/utils/images.js';

	let { product, eager = false }: { product: Product; eager?: boolean } = $props();

	const first = $derived(product.images[0]);
	const second = $derived(product.images[1]);
	const a = $derived(imgSet(first.base, first.widths));
	const b = $derived(second ? imgSet(second.base, second.widths) : null);
	const from = $derived(minPrice(product));
	const sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw';
</script>

<a class="card" href={resolve('/produto/[slug]', { slug: product.slug })}>
	<div class="media">
		<img
			src={a.src}
			srcset={a.srcset}
			{sizes}
			alt={first.alt}
			width="600"
			height="800"
			loading={eager ? 'eager' : 'lazy'}
			fetchpriority={eager ? 'high' : 'auto'}
		/>
		{#if b}
			<img class="alt" src={b.src} srcset={b.srcset} {sizes} alt="" width="600" height="800" loading="lazy" />
		{/if}
		{#if product.fabrics.length > 1}
			<span class="badge">{product.fabrics.length} tecidos</span>
		{/if}
	</div>
	<h3>{product.name}</h3>
	<p class="price"><span class="from">a partir de</span> {brl(from)}</p>
	<p class="installments">{parcelaLabel(from)}</p>
</a>

<style>
	.card {
		display: block;
		color: inherit;
		text-decoration: none;
	}
	.media {
		position: relative;
		aspect-ratio: 3 / 4;
		overflow: hidden;
		background: var(--photo);
	}
	.media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s var(--ease);
	}
	.media .alt {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition:
			opacity 0.35s var(--ease),
			transform 0.7s var(--ease);
	}
	@media (hover: hover) {
		.card:hover .alt {
			opacity: 1;
		}
		.card:hover img {
			transform: scale(1.02);
		}
	}
	.badge {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		background: var(--bg);
		color: var(--ink);
		font-size: 0.6875rem;
		padding: 0.2rem 0.5rem;
		letter-spacing: 0.04em;
	}
	h3 {
		margin: 0.75rem 0 0.2rem;
		font-size: var(--text-sm);
		font-weight: 500;
		line-height: 1.35;
	}
	.price {
		font-size: var(--text-sm);
		font-weight: 600;
	}
	.from {
		font-weight: 400;
		color: var(--ink-2);
		font-size: var(--text-xs);
	}
	.installments {
		font-size: var(--text-xs);
		color: var(--ink-2);
		margin-top: 0.1rem;
	}
</style>
