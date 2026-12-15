<script lang="ts">
	import { resolve } from '$app/paths';
	import { cart } from '#lib/cart.svelte.js';
	import Icon from '#lib/components/ui/Icon.svelte';
	import CartLines from './CartLines.svelte';
	import CheckoutBox from './CheckoutBox.svelte';

	let dlg: HTMLDialogElement;

	$effect(() => {
		if (cart.isOpen && !dlg.open) dlg.showModal();
		else if (!cart.isOpen && dlg.open) dlg.close();
	});
	const close = () => (cart.isOpen = false);
</script>

<dialog
	bind:this={dlg}
	class="drawer"
	aria-labelledby="drawer-title"
	onclose={close}
	onclick={(e) => e.target === dlg && close()}
>
	<div class="inner">
		<header>
			<h2 id="drawer-title">Sacola ({cart.count})</h2>
			<button onclick={close} aria-label="Fechar sacola"><Icon name="close" size={22} /></button>
		</header>

		{#if cart.items.length === 0}
			<div class="empty">
				<Icon name="bag" size={40} />
				<p>Sua sacola está vazia.</p>
				<p class="muted">Escolha as peças e os tamanhos do uniforme e envie o pedido pelo WhatsApp.</p>
				<a class="btn btn--ink" href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })} onclick={close}>
					Ver todas as peças
				</a>
			</div>
		{:else}
			<div class="list">
				<CartLines onnavigate={close} />
			</div>
			<footer>
				<CheckoutBox />
				<a class="see link-underline" href={resolve('/sacola')} onclick={close}>Ver sacola completa</a>
			</footer>
		{/if}
	</div>
</dialog>

<style>
	.drawer {
		margin: 0 0 0 auto;
		height: 100dvh;
		max-height: none;
		width: min(440px, 100%);
		max-width: 100%;
		border: 0;
		padding: 0;
		background: var(--bg);
		transform: translateX(100%);
		transition:
			transform 0.35s var(--ease),
			overlay 0.35s allow-discrete,
			display 0.35s allow-discrete;
	}
	.drawer[open] {
		transform: none;
	}
	@starting-style {
		.drawer[open] {
			transform: translateX(100%);
		}
	}
	.drawer::backdrop {
		background: rgb(0 0 0 / 0.35);
	}
	.inner {
		display: flex;
		flex-direction: column;
		height: 100%;
	}
	header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: var(--header-h);
		padding-inline: var(--space-6);
		border-bottom: 1px solid var(--line);
		flex: none;
	}
	h2 {
		font-size: var(--text-sm);
		text-transform: uppercase;
		letter-spacing: var(--track-caps);
		font-weight: 600;
	}
	header button {
		width: 44px;
		height: 44px;
		margin-right: -10px;
		display: grid;
		place-items: center;
		background: none;
		border: 0;
		cursor: pointer;
	}
	.list {
		flex: 1;
		overflow-y: auto;
		padding: 0 var(--space-6);
	}
	footer {
		flex: none;
		border-top: 1px solid var(--line);
		padding: var(--space-6);
		display: grid;
		gap: var(--space-3);
	}
	.see {
		justify-self: center;
		font-size: var(--text-sm);
	}
	.empty {
		flex: 1;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		padding: var(--space-8);
		text-align: center;
	}
	.empty .muted {
		font-size: var(--text-sm);
		max-width: 30ch;
		margin-bottom: var(--space-4);
	}
</style>
