<script lang="ts">
	import { resolve } from '$app/paths';
	import { STORE } from '#lib/config.js';
	import { collectionBySlug, NAV_COLLECTIONS } from '#lib/data/products.js';
	import { staticUrl } from '#lib/utils/images.js';
	import { waLink, greeting } from '#lib/utils/whatsapp.js';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';

	const nav = NAV_COLLECTIONS.map((s) => collectionBySlug(s)!).filter(Boolean);
	const year = new Date().getFullYear();
</script>

<footer>
	<div class="container cols">
		<div class="brand">
			<img src={staticUrl('logo.png')} alt={STORE.name} width="174" height="174" loading="lazy" />
			<p class="muted">Uniformes escolares SESI do tamanho 4 ao GG. Pedidos pelo WhatsApp.</p>
		</div>

		<nav aria-labelledby="f-loja">
			<h2 id="f-loja" class="caps">Loja</h2>
			<ul role="list">
				{#each nav as c (c.slug)}
					<li><a class="link-underline" href={resolve('/[categoria]', { categoria: c.slug })}>{c.name}</a></li>
				{/each}
			</ul>
		</nav>

		<nav aria-labelledby="f-ajuda">
			<h2 id="f-ajuda" class="caps">Ajuda</h2>
			<ul role="list">
				<li><a class="link-underline" href={resolve('/como-comprar')}>Como comprar</a></li>
				<li><a class="link-underline" href={resolve('/tabela-de-precos')}>Tabela de preços</a></li>
				<li><a class="link-underline" href={resolve('/sacola')}>Minha sacola</a></li>
			</ul>
		</nav>

		<div>
			<h2 class="caps">Atendimento</h2>
			<ul role="list">
				<li>
					<a class="wa link-underline" href={waLink(greeting())} target="_blank" rel="noopener">
						<WhatsAppLogo size={16} /> WhatsApp
					</a>
				</li>
				{#if STORE.hours}<li class="muted">{STORE.hours}</li>{/if}
				{#if STORE.address}<li class="muted">{STORE.address}</li>{/if}
				{#if STORE.instagram}
					<li><a class="link-underline" href={STORE.instagram} target="_blank" rel="noopener">Instagram</a></li>
				{/if}
			</ul>
		</div>
	</div>

	<div class="container base">
		<p class="pay"><span class="tag">Pix</span><span class="tag">Cartão em até {STORE.maxInstallments}x sem juros</span></p>
		<p class="legal">
			© {year}
			{STORE.name}{#if STORE.legal.razao}&nbsp;· {STORE.legal.razao}{/if}{#if STORE.legal.cnpj}&nbsp;· CNPJ {STORE.legal.cnpj}{/if}
		</p>
		<p class="legal">SESI é marca do Serviço Social da Indústria.</p>
	</div>
</footer>

<style>
	footer {
		background: var(--surface);
		padding-top: var(--space-12);
		font-size: var(--text-sm);
	}
	.cols {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: var(--space-8) var(--space-6);
		padding-bottom: var(--space-12);
	}
	.brand {
		grid-column: 1 / -1;
		display: flex;
		align-items: center;
		gap: var(--space-4);
		max-width: 360px;
	}
	.brand img {
		width: 72px;
		height: 72px;
		flex: none;
	}
	h2 {
		font-weight: 600;
		margin-bottom: var(--space-4);
	}
	ul {
		display: grid;
		gap: var(--space-2);
	}
	a {
		text-decoration: none;
	}
	.wa {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}
	.base {
		border-top: 1px solid var(--line);
		padding-block: var(--space-6);
		display: grid;
		gap: var(--space-2);
	}
	.pay {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
		margin-bottom: var(--space-2);
	}
	.tag {
		border: 1px solid var(--line);
		background: var(--bg);
		padding: 0.25rem 0.6rem;
		font-size: var(--text-xs);
	}
	.legal {
		font-size: var(--text-xs);
		color: var(--ink-2);
	}
	@media (min-width: 1024px) {
		.cols {
			grid-template-columns: 2fr 1fr 1fr 1fr;
		}
		.brand {
			grid-column: auto;
			flex-direction: column;
			align-items: flex-start;
		}
		.brand img {
			width: 88px;
			height: 88px;
		}
	}
</style>
