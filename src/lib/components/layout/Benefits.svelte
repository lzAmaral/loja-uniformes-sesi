<script lang="ts">
	import Icon, { type IconName } from '#lib/components/ui/Icon.svelte';
	import { STORE } from '#lib/config.js';

	const items: { icon: IconName; title: string; text: string }[] = [
		{ icon: 'ruler', title: 'Do 4 ao GG', text: 'Tamanhos infantis, juvenis e adultos' },
		{ icon: 'chat', title: 'Pedido pelo WhatsApp', text: 'Monte a sacola e envie em um toque' },
		{ icon: 'card', title: `Pix ou ${STORE.maxInstallments}x sem juros`, text: 'À vista ou parcelado no cartão' },
		{ icon: 'shirt', title: `Modelo SESI ${STORE.schoolYear}`, text: 'Peças do uniforme do ano letivo' }
	];
</script>

<section class="benefits" aria-label="Por que comprar aqui">
	<ul class="container" role="list">
		{#each items as b (b.title)}
			<li>
				<Icon name={b.icon} size={26} />
				<div>
					<p class="t">{b.title}</p>
					<p class="d">{b.text}</p>
				</div>
			</li>
		{/each}
	</ul>
</section>

<style>
	.benefits {
		border-top: 1px solid var(--line);
		padding-block: var(--space-12);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8) var(--space-4);
	}
	li {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
	}
	.t {
		font-weight: 600;
		font-size: var(--text-sm);
	}
	.d {
		font-size: var(--text-sm);
		color: var(--ink-2);
	}
	@media (min-width: 1024px) {
		ul {
			grid-template-columns: repeat(4, 1fr);
		}
		li {
			flex-direction: row;
			align-items: flex-start;
		}
	}
</style>
