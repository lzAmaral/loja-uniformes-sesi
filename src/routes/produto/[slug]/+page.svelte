<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { cart } from '#lib/cart.svelte.js';
	import { STORE } from '#lib/config.js';
	import { SIZE_GROUPS, groupIndexOf, minPrice, maxPrice, priceFor } from '#lib/data/products.js';
	import { brl, parcelaLabel } from '#lib/utils/money.js';
	import { imgSet, staticUrl } from '#lib/utils/images.js';
	import { waLink, productMessage } from '#lib/utils/whatsapp.js';
	import SizePicker from '#lib/components/product/SizePicker.svelte';
	import ProductCard from '#lib/components/product/ProductCard.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.product);

	let fabricIndex = $state(0);
	let size = $state<string | null>(null);
	let sizeError = $state(false);
	let added = $state(false);
	let activeSlide = $state(0);
	let ctaVisible = $state(true);
	let picker: HTMLElement;
	let cta: HTMLElement;
	let track: HTMLElement;

	// Ao trocar de produto (navegação entre PDPs), zera as escolhas.
	$effect(() => {
		void p.slug;
		fabricIndex = 0;
		size = null;
		sizeError = false;
		activeSlide = 0;
		track?.scrollTo({ left: 0 });
	});
	$effect(() => {
		if (size) sizeError = false;
	});

	const multiFabric = $derived(p.fabrics.length > 1);
	const fabric = $derived(p.fabrics[fabricIndex] ?? p.fabrics[0]);
	const price = $derived(size ? priceFor(p, fabricIndex, size) : null);
	const lowest = $derived(multiFabric ? fabric.prices[0] : minPrice(p));
	const activeGroup = $derived(size ? groupIndexOf(size) : -1);
	const images = $derived(p.images.map((img) => ({ ...img, ...imgSet(img.base, img.widths) })));

	function add() {
		if (!size) {
			sizeError = true;
			picker.scrollIntoView({ block: 'center', behavior: 'smooth' });
			picker.querySelector('input')?.focus({ preventScroll: true });
			return;
		}
		cart.add({
			slug: p.slug,
			name: p.name,
			image: p.images[0].base,
			priceCents: priceFor(p, fabricIndex, size),
			size,
			fabric: multiFabric ? fabric.name : undefined
		});
		added = true;
		setTimeout(() => (added = false), 2000);
	}

	function onTrackScroll() {
		const w = track.clientWidth;
		activeSlide = Math.round(track.scrollLeft / w);
	}

	// Barra fixa de compra no mobile quando o CTA principal sai da tela.
	// (checagem por posição, não IntersectionObserver: um salto de scroll de "abaixo" para
	// "acima" da tela não muda o estado de interseção e o observer não dispararia)
	$effect(() => {
		// 64px ≈ header fixo: atrás dele o botão já não está visível
		const check = () => (ctaVisible = cta.getBoundingClientRect().bottom > 64);
		check();
		addEventListener('scroll', check, { passive: true });
		return () => removeEventListener('scroll', check);
	});

	const url = $derived(page.url.origin + page.url.pathname);
	const description = $derived(
		`${p.name}: ${p.description} Do tamanho 4 ao GG, a partir de ${brl(minPrice(p))}. Peça pelo WhatsApp.`
	);
	const ld = $derived(
		JSON.stringify({
			'@context': 'https://schema.org',
			'@type': 'Product',
			name: p.name,
			sku: p.slug,
			image: p.images.slice(0, 3).map((i) => new URL(staticUrl(`${i.base}-${i.widths.at(-1)}.webp`), page.url.href).href),
			description: p.description,
			brand: { '@type': 'Brand', name: 'SESI' },
			offers: {
				'@type': 'AggregateOffer',
				priceCurrency: 'BRL',
				lowPrice: (minPrice(p) / 100).toFixed(2),
				highPrice: (maxPrice(p) / 100).toFixed(2),
				offerCount: SIZE_GROUPS.length * p.fabrics.length,
				availability: 'https://schema.org/InStock',
				seller: { '@type': 'Organization', name: STORE.name }
			}
		}).replace(/</g, '\\u003c')
	);
</script>

<svelte:head>
	<title>{p.name} | {STORE.name}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content="product" />
	<meta property="og:title" content={p.name} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={new URL(images[0].src, page.url.href).href} />
	{@html `<script type="application/ld+json">${ld}</scr` + `ipt>`}
</svelte:head>

<div class="container pdp">
	<nav class="crumbs" aria-label="Você está em">
		<a href={resolve('/')}>Início</a> <span aria-hidden="true">/</span>
		<a href={resolve('/[categoria]', { categoria: data.category.slug })}>{data.category.name}</a>
		<span aria-hidden="true">/</span> <span aria-current="page">{p.name}</span>
	</nav>

	<div class="layout">
		<!-- GALERIA -->
		<section class="gallery" aria-label="Fotos de {p.name}">
			<div class="track" bind:this={track} onscroll={onTrackScroll} class:single={images.length === 1}>
				{#each images as img, i (img.base)}
					<figure class:mock={img.mockup}>
						<img
							src={img.src}
							srcset={img.srcset}
							sizes="(min-width: 1024px) 28vw, 100vw"
							alt={img.alt}
							width="600"
							height="800"
							loading={i === 0 ? 'eager' : 'lazy'}
							fetchpriority={i === 0 ? 'high' : 'auto'}
						/>
					</figure>
				{/each}
			</div>
			{#if images.length > 1}
				<div class="dots" aria-hidden="true">
					{#each images as img, i (img.base)}<span class:on={i === activeSlide}></span>{/each}
				</div>
				<p class="visually-hidden">{images.length} fotos. Deslize para ver as outras.</p>
			{/if}
		</section>

		<!-- PAINEL DE COMPRA -->
		<section class="panel" aria-labelledby="p-title">
			<p class="caps muted kicker">Uniforme SESI {STORE.schoolYear}</p>
			<h1 id="p-title">{p.name}</h1>

			<div class="price-block" aria-live="polite">
				{#if price !== null}
					<p class="price">{brl(price)}</p>
					<p class="muted parc">À vista no Pix {parcelaLabel(price)}</p>
				{:else}
					<p class="price"><span class="from">a partir de</span> {brl(lowest)}</p>
					<p class="muted parc">Escolha o tamanho para ver o preço exato</p>
				{/if}
			</div>

			{#if multiFabric}
				<fieldset class="fabrics">
					<legend>Tecido: <strong>{fabric.name}</strong></legend>
					<div class="opts">
						{#each p.fabrics as f, i (f.name)}
							<label>
								<input type="radio" name="tecido" value={i} bind:group={fabricIndex} />
								<span>{f.name}<small>a partir de {brl(f.prices[0])}</small></span>
							</label>
						{/each}
					</div>
				</fieldset>
			{/if}

			<div bind:this={picker}>
				<SizePicker bind:value={size} error={sizeError} />
			</div>

			<div class="cta" bind:this={cta}>
				<button class="btn btn--block add" onclick={add} class:ok={added}>
					{#if added}<Icon name="check" size={18} /> Adicionado à sacola{:else}<Icon name="bag" size={18} /> Adicionar à sacola{/if}
				</button>
				<a class="btn btn--ghost btn--block" href={waLink(productMessage(p.name, url))} target="_blank" rel="noopener">
					<WhatsAppLogo size={18} /> Tirar dúvida no WhatsApp
				</a>
			</div>

			<div class="info">
				<details open>
					<summary>Descrição <Icon name="chevron" size={18} /></summary>
					<div class="body">
						<p>{p.description}</p>
						<ul>
							{#each p.details as d (d)}<li>{d}</li>{/each}
						</ul>
					</div>
				</details>
				<details>
					<summary>Preços por tamanho <Icon name="chevron" size={18} /></summary>
					<div class="body">
						<table>
							<caption class="visually-hidden">Preço de {p.name} por faixa de tamanho</caption>
							<thead>
								<tr>
									<th scope="col">Tamanho</th>
									{#each p.fabrics as f (f.name)}<th scope="col">{multiFabric ? f.name : 'Preço'}</th>{/each}
								</tr>
							</thead>
							<tbody>
								{#each SIZE_GROUPS as g, gi (g.id)}
									<tr class:active={gi === activeGroup}>
										<th scope="row">{g.label}</th>
										{#each p.fabrics as f (f.name)}<td>{brl(f.prices[gi])}</td>{/each}
									</tr>
								{/each}
							</tbody>
						</table>
					</div>
				</details>
				<details>
					<summary>Pagamento e entrega <Icon name="chevron" size={18} /></summary>
					<div class="body">
						<p>Pix à vista ou cartão em até {STORE.maxInstallments}x sem juros.</p>
						<p>Ao finalizar a sacola, o pedido chega pronto no nosso WhatsApp. Por lá combinamos o pagamento e a retirada ou entrega.</p>
						<p><a href={resolve('/como-comprar')}>Como comprar</a></p>
					</div>
				</details>
			</div>
		</section>
	</div>
</div>

<!-- RELACIONADOS -->
<section class="related" aria-labelledby="rel-title">
	<div class="container">
		<h2 id="rel-title" class="display section-title">Complete o uniforme</h2>
	</div>
	<div class="rail rail-wrap">
		{#each data.related as r (r.slug)}
			<ProductCard product={r} />
		{/each}
	</div>
</section>

<!-- BARRA FIXA (mobile) -->
<div class="sticky-buy" class:show={!ctaVisible} aria-hidden={ctaVisible}>
	<div>
		<p class="s-name">{p.name}</p>
		<p class="s-price">{price !== null ? brl(price) : `a partir de ${brl(lowest)}`}</p>
	</div>
	<button class="btn" onclick={add} tabindex={ctaVisible ? -1 : 0}>
		{added ? 'Adicionado' : 'Adicionar'}
	</button>
</div>

<style>
	.pdp {
		padding-top: var(--space-4);
		padding-bottom: var(--space-12);
	}
	.crumbs {
		font-size: var(--text-xs);
		color: var(--ink-2);
		margin-bottom: var(--space-4);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.crumbs a {
		color: inherit;
	}
	.layout {
		display: grid;
		gap: var(--space-6);
	}

	/* galeria: carrossel no mobile, grade 2 col no desktop */
	.gallery {
		margin-inline: calc(var(--gutter) * -1);
		min-width: 0;
	}
	.track {
		display: grid;
		grid-auto-flow: column;
		grid-auto-columns: 100%;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scrollbar-width: none;
	}
	.track::-webkit-scrollbar {
		display: none;
	}
	figure {
		scroll-snap-align: start;
		aspect-ratio: 3 / 4;
		background: var(--photo);
		margin: 0;
	}
	figure img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.dots {
		display: flex;
		justify-content: center;
		gap: 6px;
		padding-top: var(--space-3);
	}
	.dots span {
		width: 16px;
		height: 2px;
		background: var(--line);
		transition: background 0.2s;
	}
	.dots span.on {
		background: var(--ink);
	}

	/* painel */
	.kicker {
		margin-bottom: var(--space-2);
	}
	h1 {
		font-size: var(--text-xl);
		font-weight: 500;
		line-height: 1.2;
		margin-bottom: var(--space-4);
	}
	.price-block {
		margin-bottom: var(--space-6);
		min-height: 3.5rem;
	}
	.price {
		font-size: 1.5rem;
		font-weight: 600;
	}
	.from {
		font-size: var(--text-sm);
		font-weight: 400;
		color: var(--ink-2);
	}
	.parc {
		font-size: var(--text-sm);
	}
	.fabrics {
		border: 0;
		padding: 0;
		margin-bottom: var(--space-6);
	}
	.fabrics legend {
		font-size: var(--text-sm);
		margin-bottom: var(--space-3);
		padding: 0;
	}
	.fabrics .opts {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-2);
	}
	.fabrics label {
		position: relative;
		cursor: pointer;
	}
	.fabrics input {
		position: absolute;
		inset: 0;
		opacity: 0;
		margin: 0;
		cursor: pointer;
	}
	.fabrics span {
		display: grid;
		gap: 0.1rem;
		padding: 0.7rem 0.9rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		font-size: var(--text-sm);
		font-weight: 500;
	}
	.fabrics small {
		font-weight: 400;
		color: var(--ink-2);
		font-size: var(--text-xs);
	}
	.fabrics label:hover span {
		border-color: var(--ink);
	}
	.fabrics input:checked + span {
		border-color: var(--ink);
		box-shadow: inset 0 0 0 1px var(--ink);
	}
	.fabrics input:focus-visible + span {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.cta {
		display: grid;
		gap: var(--space-3);
		margin-top: var(--space-2);
	}
	.add.ok {
		background: var(--ink);
		border-color: var(--ink);
	}
	.info {
		margin-top: var(--space-8);
		border-top: 1px solid var(--line);
	}
	details {
		border-bottom: 1px solid var(--line);
	}
	summary {
		list-style: none;
		display: flex;
		justify-content: space-between;
		align-items: center;
		min-height: 52px;
		cursor: pointer;
		font-size: var(--text-sm);
		font-weight: 500;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	summary :global(svg) {
		transition: transform 0.25s var(--ease);
	}
	details[open] summary :global(svg) {
		transform: rotate(180deg);
	}
	.body {
		padding-bottom: var(--space-6);
		font-size: var(--text-sm);
		color: var(--ink-2);
		display: grid;
		gap: var(--space-3);
	}
	.body ul {
		padding-left: 1.1rem;
		display: grid;
		gap: 0.2rem;
	}
	table {
		width: 100%;
		border-collapse: collapse;
		color: var(--ink);
	}
	th,
	td {
		text-align: left;
		padding: 0.55rem 0.5rem;
		border-bottom: 1px solid var(--line);
		font-weight: 400;
	}
	thead th {
		font-size: var(--text-xs);
		color: var(--ink-2);
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}
	td {
		font-variant-numeric: tabular-nums;
	}
	tr.active {
		background: var(--surface);
		font-weight: 600;
	}
	tr.active th,
	tr.active td {
		font-weight: 600;
	}

	/* relacionados */
	.related {
		padding-block: var(--space-12) var(--space-section);
		border-top: 1px solid var(--line);
	}
	.related h2 {
		margin-bottom: var(--space-6);
	}
	.rail-wrap {
		max-width: var(--container);
		margin-inline: auto;
	}

	/* barra fixa */
	.sticky-buy {
		position: fixed;
		inset: auto 0 0 0;
		z-index: 45;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		padding: 0.6rem var(--gutter);
		padding-bottom: max(0.6rem, env(safe-area-inset-bottom));
		background: var(--bg);
		border-top: 1px solid var(--line);
		transform: translateY(100%);
		transition: transform 0.3s var(--ease);
	}
	.sticky-buy.show {
		transform: none;
	}
	.sticky-buy > div {
		min-width: 0;
	}
	.s-name {
		font-size: var(--text-xs);
		color: var(--ink-2);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.s-price {
		font-weight: 600;
		font-size: var(--text-sm);
	}
	.sticky-buy .btn {
		min-height: 46px;
		flex: none;
	}

	@media (min-width: 1024px) {
		.pdp {
			padding-top: var(--space-6);
		}
		.layout {
			grid-template-columns: minmax(0, 11fr) minmax(0, 8fr);
			gap: clamp(2rem, 4vw, 4rem);
			align-items: start;
		}
		.gallery {
			margin-inline: 0;
		}
		.track {
			grid-auto-flow: row;
			grid-template-columns: 1fr 1fr;
			grid-auto-columns: auto;
			gap: 0.5rem;
			overflow: visible;
		}
		.track.single {
			grid-template-columns: 1fr;
			max-width: 640px;
		}
		.dots {
			display: none;
		}
		.panel {
			position: sticky;
			top: calc(var(--header-h-compact) + var(--space-6));
			max-width: 480px;
		}
		.sticky-buy {
			display: none;
		}
	}
</style>
