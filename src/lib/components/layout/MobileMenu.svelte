<script lang="ts">
	import { resolve } from '$app/paths';
	import { collectionBySlug, NAV_COLLECTIONS } from '#lib/data/products.js';
	import { editorial } from '#lib/utils/images.js';
	import { waLink, greeting } from '#lib/utils/whatsapp.js';
	import Icon from '#lib/components/ui/Icon.svelte';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';

	let { open = $bindable(false) }: { open?: boolean } = $props();
	let dlg: HTMLDialogElement;

	const nav = NAV_COLLECTIONS.map((s) => collectionBySlug(s)!).filter(Boolean);

	$effect(() => {
		if (open && !dlg.open) dlg.showModal();
		else if (!open && dlg.open) dlg.close();
	});
	const close = () => (open = false);
</script>

<dialog
	bind:this={dlg}
	class="menu"
	aria-label="Menu"
	onclose={close}
	onclick={(e) => e.target === dlg && close()}
>
	<div class="inner">
		<div class="top">
			<span class="caps">Menu</span>
			<button class="x" onclick={close} aria-label="Fechar menu"><Icon name="close" size={22} /></button>
		</div>
		<nav aria-label="Categorias">
			<ul role="list">
				{#each nav as c (c.slug)}
					{@const img = editorial(c.image.replace('editorial/', ''))}
					<li>
						<a href={resolve('/[categoria]', { categoria: c.slug })} onclick={close}>
							<img src={img.src} alt="" width="48" height="64" loading="lazy" />
							<span>{c.name}</span>
							<Icon name="arrow" size={18} />
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<ul class="secondary" role="list">
			<li><a href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })} onclick={close}>Todas as peças</a></li>
			<li><a href={resolve('/tabela-de-precos')} onclick={close}>Tabela de preços</a></li>
			<li><a href={resolve('/como-comprar')} onclick={close}>Como comprar</a></li>
		</ul>
		<a class="btn btn--ink btn--block wa" href={waLink(greeting())} target="_blank" rel="noopener">
			<WhatsAppLogo size={18} /> Falar no WhatsApp
		</a>
	</div>
</dialog>

<style>
	.menu {
		margin: 0 auto 0 0;
		height: 100dvh;
		max-height: none;
		width: min(400px, 92vw);
		border: 0;
		padding: 0;
		background: var(--bg);
		transform: translateX(-100%);
		transition:
			transform 0.35s var(--ease),
			overlay 0.35s allow-discrete,
			display 0.35s allow-discrete;
	}
	.menu[open] {
		transform: none;
	}
	@starting-style {
		.menu[open] {
			transform: translateX(-100%);
		}
	}
	.menu::backdrop {
		background: rgb(0 0 0 / 0.35);
	}
	.inner {
		display: flex;
		flex-direction: column;
		min-height: 100%;
		padding: 0 var(--space-6) var(--space-6);
	}
	.top {
		height: var(--header-h);
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: 1px solid var(--line);
	}
	.x {
		width: 44px;
		height: 44px;
		display: grid;
		place-items: center;
		background: none;
		border: 0;
		margin-right: -10px;
		cursor: pointer;
	}
	nav a {
		display: grid;
		grid-template-columns: 48px 1fr auto;
		align-items: center;
		gap: var(--space-4);
		padding: var(--space-3) 0;
		border-bottom: 1px solid var(--line);
		text-decoration: none;
		font-stretch: var(--stretch-display);
		font-weight: 600;
		text-transform: uppercase;
		font-size: 1.35rem;
	}
	nav img {
		width: 48px;
		height: 64px;
		object-fit: cover;
		background: var(--photo);
	}
	.secondary {
		margin: var(--space-6) 0;
		display: grid;
		gap: var(--space-3);
	}
	.secondary a {
		text-decoration: none;
		color: var(--ink-2);
	}
	.wa {
		margin-top: auto;
	}
</style>
