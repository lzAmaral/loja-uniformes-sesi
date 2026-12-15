<script lang="ts">
	import { page } from '$app/state';
	import { bySlug } from '#lib/data/products.js';
	import { waLink, greeting, productMessage } from '#lib/utils/whatsapp.js';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';

	/** Na PDP, a mensagem já cita a peça. */
	const href = $derived.by(() => {
		const p = page.params.slug ? bySlug(page.params.slug) : undefined;
		return waLink(p ? productMessage(p.name, page.url.href) : greeting());
	});
	const onPdp = $derived(!!page.params.slug);
</script>

<a class="fab" class:raised={onPdp} {href} target="_blank" rel="noopener" aria-label="Falar no WhatsApp">
	<WhatsAppLogo size={28} />
</a>

<style>
	.fab {
		position: fixed;
		right: 16px;
		bottom: 16px;
		z-index: 40;
		width: 56px;
		height: 56px;
		border-radius: 50%;
		display: grid;
		place-items: center;
		background: var(--whatsapp);
		color: #fff;
		box-shadow: 0 6px 20px rgb(0 0 0 / 0.18);
		transition: transform 0.25s var(--ease);
	}
	.fab:hover {
		transform: scale(1.06);
	}
	/* sobe acima da barra fixa de compra da PDP no mobile */
	.raised {
		bottom: 88px;
	}
	@media (min-width: 1024px) {
		.raised {
			bottom: 16px;
		}
	}
</style>
