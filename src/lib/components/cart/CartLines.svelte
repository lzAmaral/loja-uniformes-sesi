<script lang="ts">
	import { resolve } from '$app/paths';
	import { cart, keyOf, variantLabel } from '#lib/cart.svelte.js';
	import { brl } from '#lib/utils/money.js';
	import { staticUrl } from '#lib/utils/images.js';
	import Icon from '#lib/components/ui/Icon.svelte';

	let { onnavigate }: { onnavigate?: () => void } = $props();
</script>

<ul class="lines" role="list">
	{#each cart.items as item (keyOf(item))}
		{@const k = keyOf(item)}
		<li>
			<a href={resolve('/produto/[slug]', { slug: item.slug })} onclick={onnavigate} tabindex="-1" aria-hidden="true">
				<img src={staticUrl(`${item.image}-600.webp`)} alt="" width="80" height="107" loading="lazy" />
			</a>
			<div class="info">
				<a class="name" href={resolve('/produto/[slug]', { slug: item.slug })} onclick={onnavigate}>{item.name}</a>
				<p class="muted variant">{variantLabel(item)} · {brl(item.priceCents)}</p>
				<div class="row">
					<div class="qty" role="group" aria-label="Quantidade de {item.name}, {variantLabel(item)}">
						<button onclick={() => cart.setQty(k, item.qty - 1)} aria-label="Diminuir quantidade">
							<Icon name="minus" size={16} />
						</button>
						<span aria-live="polite">{item.qty}</span>
						<button onclick={() => cart.setQty(k, item.qty + 1)} aria-label="Aumentar quantidade" disabled={item.qty >= 20}>
							<Icon name="plus" size={16} />
						</button>
					</div>
					<button class="remove" onclick={() => cart.remove(k)}>Remover</button>
				</div>
			</div>
			<p class="total">{brl(item.priceCents * item.qty)}</p>
		</li>
	{/each}
</ul>

<style>
	.lines {
		display: grid;
	}
	li {
		display: grid;
		grid-template-columns: 80px 1fr auto;
		gap: var(--space-4);
		padding-block: var(--space-4);
		border-bottom: 1px solid var(--line);
	}
	img {
		width: 80px;
		height: 107px;
		object-fit: cover;
		background: var(--photo);
	}
	.info {
		min-width: 0;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}
	.name {
		font-size: var(--text-sm);
		font-weight: 500;
		text-decoration: none;
	}
	.variant {
		font-size: var(--text-xs);
	}
	.row {
		margin-top: auto;
		display: flex;
		align-items: center;
		gap: var(--space-4);
	}
	.qty {
		display: inline-flex;
		align-items: center;
		border: 1px solid var(--line);
	}
	.qty button {
		width: 36px;
		height: 36px;
		display: grid;
		place-items: center;
		background: none;
		border: 0;
		cursor: pointer;
	}
	.qty button:disabled {
		opacity: 0.35;
		cursor: default;
	}
	.qty span {
		min-width: 24px;
		text-align: center;
		font-size: var(--text-sm);
	}
	.remove {
		background: none;
		border: 0;
		padding: 0.5rem 0;
		font-size: var(--text-xs);
		color: var(--ink-2);
		text-decoration: underline;
		cursor: pointer;
	}
	.total {
		font-size: var(--text-sm);
		font-weight: 600;
		white-space: nowrap;
	}
</style>
