<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { cart } from '#lib/cart.svelte.js';
	import { brl, parcelaLabel } from '#lib/utils/money.js';
	import { waLink, orderMessage } from '#lib/utils/whatsapp.js';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';

	const href = $derived(
		waLink(
			orderMessage(cart.items, cart.subtotal, (slug) =>
				new URL(resolve('/produto/[slug]', { slug }), page.url.origin).href
			)
		)
	);
</script>

<div class="box">
	<p class="subtotal"><span>Total</span><strong>{brl(cart.subtotal)}</strong></p>
	<p class="muted parc">À vista no Pix {parcelaLabel(cart.subtotal)}</p>
	<a class="btn btn--block" {href} target="_blank" rel="noopener">
		<WhatsAppLogo size={18} /> Finalizar pelo WhatsApp
	</a>
	<p class="muted note">
		Você revisa o pedido na conversa e combinamos pagamento e retirada ou entrega.
	</p>
</div>

<style>
	.box {
		display: grid;
		gap: var(--space-2);
	}
	.subtotal {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		font-size: var(--text-base);
	}
	.subtotal strong {
		font-size: var(--text-lg);
	}
	.parc {
		font-size: var(--text-xs);
		margin-bottom: var(--space-2);
	}
	.note {
		font-size: var(--text-xs);
		text-align: center;
		margin-top: var(--space-1);
	}
</style>
