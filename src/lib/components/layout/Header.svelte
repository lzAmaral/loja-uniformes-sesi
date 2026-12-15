<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { cart } from '#lib/cart.svelte.js';
	import { collectionBySlug, NAV_COLLECTIONS } from '#lib/data/products.js';
	import { staticUrl } from '#lib/utils/images.js';
	import { STORE } from '#lib/config.js';
	import Icon from '#lib/components/ui/Icon.svelte';

	let { onmenu }: { onmenu: () => void } = $props();
	let scrolled = $state(false);

	const nav = NAV_COLLECTIONS.map((s) => collectionBySlug(s)!).filter(Boolean);
	const isCurrent = (slug: string) => page.params.categoria === slug;
	const bagLabel = $derived(
		cart.ready && cart.count > 0
			? `Abrir sacola, ${cart.count} ${cart.count === 1 ? 'item' : 'itens'}`
			: 'Abrir sacola'
	);
</script>

<svelte:window onscroll={() => (scrolled = scrollY > 40)} />

<header class:scrolled>
	<div class="container bar">
		<button class="icon only-mobile" onclick={onmenu} aria-label="Abrir menu">
			<Icon name="menu" size={22} />
		</button>

		<a class="logo" href={resolve('/')} aria-label="{STORE.name} — página inicial">
			<img src={staticUrl('logo.png')} alt="" width="174" height="174" />
			<span class="logo-text">
				<span class="brand">Ana Modas</span>
				<span class="sub">Uniformes SESI</span>
			</span>
		</a>

		<nav class="only-desktop" aria-label="Categorias">
			{#each nav as c (c.slug)}
				<a
					class="nav-link link-underline"
					href={resolve('/[categoria]', { categoria: c.slug })}
					aria-current={isCurrent(c.slug) ? 'page' : undefined}>{c.name}</a
				>
			{/each}
		</nav>

		<div class="actions">
			<a class="prices only-desktop link-underline" href={resolve('/tabela-de-precos')}>Tabela de preços</a>
			<button class="icon bag" onclick={() => (cart.isOpen = true)} aria-label={bagLabel}>
				<Icon name="bag" size={22} />
				{#if cart.ready && cart.count > 0}<span class="count" aria-hidden="true">{cart.count}</span>{/if}
			</button>
		</div>
	</div>
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 50;
		background: color-mix(in srgb, var(--bg) 94%, transparent);
		backdrop-filter: blur(10px);
		border-bottom: 1px solid transparent;
		transition: border-color 0.2s;
	}
	header.scrolled {
		border-color: var(--line);
	}
	.bar {
		height: var(--header-h);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		transition: height 0.25s var(--ease);
	}
	.scrolled .bar {
		height: var(--header-h-compact);
	}
	.logo {
		justify-self: center;
		display: flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
	}
	.logo img {
		width: 44px;
		height: 44px;
		transition:
			width 0.25s var(--ease),
			height 0.25s var(--ease);
	}
	.scrolled .logo img {
		width: 38px;
		height: 38px;
	}
	.logo-text {
		display: none;
		line-height: 1.1;
	}
	.brand {
		display: block;
		font-stretch: var(--stretch-display);
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		font-size: 0.95rem;
	}
	.sub {
		display: block;
		font-size: 0.6875rem;
		color: var(--ink-2);
		letter-spacing: 0.04em;
	}
	nav {
		gap: clamp(1rem, 2vw, 2rem);
		justify-content: center;
	}
	.nav-link,
	.prices {
		text-transform: uppercase;
		letter-spacing: var(--track-caps);
		font-size: var(--text-xs);
		font-weight: 500;
		white-space: nowrap;
	}
	.nav-link[aria-current='page'] {
		background-size: 100% 1px;
	}
	.prices {
		color: var(--ink-2);
		margin-right: 0.5rem;
	}
	.actions {
		justify-self: end;
		display: flex;
		align-items: center;
	}
	.icon {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		background: none;
		border: 0;
		cursor: pointer;
		color: var(--ink);
	}
	.only-mobile {
		margin-left: -10px;
	}
	.bag {
		position: relative;
		margin-right: -10px;
	}
	.count {
		position: absolute;
		top: 5px;
		right: 3px;
		min-width: 18px;
		height: 18px;
		padding-inline: 4px;
		border-radius: 9px;
		background: var(--accent);
		color: var(--accent-ink);
		font-size: 11px;
		font-weight: 600;
		display: grid;
		place-items: center;
	}
	.only-desktop {
		display: none;
	}
	@media (min-width: 480px) {
		.logo-text {
			display: block;
		}
	}
	@media (min-width: 1080px) {
		.only-mobile {
			display: none;
		}
		.only-desktop {
			display: flex;
		}
		.bar {
			grid-template-columns: auto 1fr auto;
			gap: 2rem;
		}
		.logo {
			justify-self: start;
		}
	}
</style>
