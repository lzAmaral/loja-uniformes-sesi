<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { STORE } from '#lib/config.js';
	import { products, collectionBySlug } from '#lib/data/products.js';
	import { editorial, staticUrl } from '#lib/utils/images.js';
	import { reveal } from '#lib/actions/reveal.js';
	import ProductCard from '#lib/components/product/ProductCard.svelte';
	import Icon from '#lib/components/ui/Icon.svelte';

	const hero = [
		{ img: editorial('hero-1'), alt: 'Menina vestindo a jaqueta SESI cinza-chumbo com zíper' },
		{ img: editorial('hero-2'), alt: 'Menino vestindo a camiseta branca SESI com bermuda preta' },
		{ img: editorial('hero-3'), alt: 'Menina vestindo a blusa com capuz SESI' }
	];
	const tiles = ['camisetas', 'calcas-e-shorts', 'agasalhos'].map((s) => collectionBySlug(s)!);
	const looks = ['feminino', 'masculino'].map((s) => collectionBySlug(s)!);

	const steps = [
		{ n: '01', t: 'Escolha as peças', d: 'Selecione o tamanho de cada peça, do 4 ao GG, e coloque na sacola.' },
		{ n: '02', t: 'Envie pelo WhatsApp', d: 'A sacola vira uma mensagem pronta com as peças, os tamanhos e o total.' },
		{ n: '03', t: 'Pague e receba', d: `Pix à vista ou cartão em até ${STORE.maxInstallments}x sem juros. Combinamos a retirada ou a entrega.` }
	];

	const description = `Uniforme escolar SESI ${STORE.schoolYear}: camisetas, calças, shorts e agasalhos do tamanho 4 ao GG. Peça pelo WhatsApp e pague no Pix ou em até ${STORE.maxInstallments}x sem juros.`;
	const ld = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'ClothingStore',
		name: STORE.name,
		description,
		url: page.url.origin,
		logo: new URL(staticUrl('logo.png'), page.url.href).href,
		paymentAccepted: 'Pix, Cartão de crédito',
		currenciesAccepted: 'BRL'
	}).replace(/</g, '\\u003c');
</script>

<svelte:head>
	<title>Uniforme SESI {STORE.schoolYear} | {STORE.name}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={page.url.href} />
	<meta property="og:title" content="Uniforme SESI {STORE.schoolYear} | {STORE.name}" />
	<meta property="og:description" content={description} />
	<meta property="og:type" content="website" />
	<meta property="og:url" content={page.url.href} />
	<link rel="preload" as="image" href={hero[0].img.src} imagesrcset={hero[0].img.srcset} imagesizes="(min-width: 768px) 34vw, 100vw" fetchpriority="high" />
	{@html `<script type="application/ld+json">${ld}</scr` + `ipt>`}
</svelte:head>

<!-- HERO: tríptico full-bleed no desktop, uma foto no mobile -->
<section class="hero" aria-labelledby="hero-title">
	<div class="panels">
		{#each hero as h, i (i)}
			<img
				src={h.img.src}
				srcset={h.img.srcset}
				sizes="(min-width: 768px) 34vw, 100vw"
				alt={h.alt}
				width="600"
				height="800"
				loading={i === 0 ? 'eager' : 'lazy'}
				fetchpriority={i === 0 ? 'high' : 'auto'}
			/>
		{/each}
	</div>
	<div class="hero-copy container">
		<p class="eyebrow caps">Ano letivo {STORE.schoolYear}</p>
		<h1 id="hero-title" class="display">Uniforme<br />SESI</h1>
		<p class="lead">Do 4 ao GG. Escolha as peças, monte a sacola e envie o pedido pelo WhatsApp.</p>
		<div class="ctas">
			<a class="btn" href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })}>Ver todas as peças</a>
			<a class="link-arrow light" href={resolve('/tabela-de-precos')}>Tabela de preços <Icon name="arrow" size={16} /></a>
		</div>
	</div>
</section>

<!-- CATEGORIAS -->
<section class="section container" aria-labelledby="cat-title">
	<h2 id="cat-title" class="visually-hidden">Categorias</h2>
	<ul class="tiles" role="list">
		{#each tiles as c (c.slug)}
			{@const img = editorial(c.image.replace('editorial/', ''))}
			<li>
				<a class="tile" href={resolve('/[categoria]', { categoria: c.slug })}>
					<img src={img.src} srcset={img.srcset} sizes="(min-width: 768px) 33vw, 50vw" alt="" width="600" height="800" loading="lazy" />
					<span class="tile-label">
						<span class="display">{c.name}</span>
						<Icon name="arrow" size={20} />
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<!-- TODAS AS PEÇAS -->
<section class="container pieces" aria-labelledby="pieces-title" use:reveal>
	<div class="section-head">
		<div>
			<h2 id="pieces-title" class="display section-title">Peças do uniforme</h2>
			<p class="muted count">{products.length} peças · preços por faixa de tamanho</p>
		</div>
		<a class="link-arrow" href={resolve('/tabela-de-precos')}>Tabela de preços <Icon name="arrow" size={16} /></a>
	</div>
	<div class="grid-products">
		{#each products as p (p.slug)}
			<ProductCard product={p} />
		{/each}
	</div>
</section>

<!-- FEMININO / MASCULINO -->
<section class="section container" aria-labelledby="looks-title" use:reveal>
	<h2 id="looks-title" class="display section-title looks-title">Compre por uniforme</h2>
	<ul class="looks" role="list">
		{#each looks as c (c.slug)}
			{@const img = editorial(c.image.replace('editorial/', ''))}
			<li>
				<a class="look" href={resolve('/[categoria]', { categoria: c.slug })}>
					<img src={img.src} srcset={img.srcset} sizes="(min-width: 768px) 50vw, 100vw" alt="" width="600" height="800" loading="lazy" />
					<span class="look-copy">
						<span class="display">{c.name}</span>
						<span class="link-arrow">Ver peças <Icon name="arrow" size={16} /></span>
					</span>
				</a>
			</li>
		{/each}
	</ul>
</section>

<!-- COMO PEDIR -->
<section class="how" aria-labelledby="how-title" use:reveal>
	<div class="container how-inner">
		<div>
			<p class="caps muted">Sem cadastro, sem complicação</p>
			<h2 id="how-title" class="display section-title">Como pedir</h2>
		</div>
		<ol class="steps">
			{#each steps as s (s.n)}
				<li>
					<span class="n display">{s.n}</span>
					<h3>{s.t}</h3>
					<p class="muted">{s.d}</p>
				</li>
			{/each}
		</ol>
		<a class="link-arrow" href={resolve('/como-comprar')}>Dúvidas sobre o pedido <Icon name="arrow" size={16} /></a>
	</div>
</section>

<style>
	/* ---------- hero ---------- */
	.hero {
		position: relative;
		height: calc(100svh - var(--announce-h) - var(--header-h));
		min-height: 520px;
		max-height: 960px;
		overflow: hidden;
		background: var(--photo);
		color: #fff;
	}
	.panels {
		position: absolute;
		inset: 0;
		display: grid;
		grid-template-columns: 1fr;
	}
	.panels img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 20%;
	}
	.panels img:not(:first-child) {
		display: none;
	}
	.hero::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(0 0 0 / 0.62) 0%, rgb(0 0 0 / 0.25) 38%, transparent 60%);
		pointer-events: none;
	}
	.hero-copy {
		position: absolute;
		inset: auto 0 0 0;
		z-index: 1;
		padding-bottom: clamp(1.75rem, 5vw, 4rem);
	}
	.eyebrow {
		margin-bottom: var(--space-3);
		font-weight: 600;
	}
	h1 {
		font-size: var(--text-hero);
		margin-bottom: var(--space-4);
	}
	.lead {
		max-width: 34ch;
		font-size: clamp(1rem, 1.6vw, 1.15rem);
		margin-bottom: var(--space-6);
		text-wrap: pretty;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4) var(--space-8);
	}
	.light {
		color: #fff;
	}
	@media (min-width: 768px) {
		.panels {
			grid-template-columns: repeat(3, 1fr);
		}
		.panels img:not(:first-child) {
			display: block;
		}
		.panels img {
			object-position: 50% 30%;
		}
	}

	/* ---------- tiles ---------- */
	.tiles {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}
	.tiles li:first-child {
		grid-column: 1 / -1;
	}
	.tiles li:first-child .tile {
		aspect-ratio: 4 / 3;
	}
	.tile {
		position: relative;
		display: block;
		aspect-ratio: 3 / 4;
		overflow: hidden;
		background: var(--photo);
		color: #fff;
		text-decoration: none;
	}
	.tile img,
	.look img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.7s var(--ease);
	}
	.tile::after,
	.look::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(0 0 0 / 0.5), transparent 45%);
	}
	.tile-label {
		position: absolute;
		inset: auto 0 0 0;
		z-index: 1;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: var(--space-4);
		font-size: clamp(1.25rem, 2.6vw, 2rem);
	}
	@media (hover: hover) {
		.tile:hover img,
		.look:hover img {
			transform: scale(1.04);
		}
	}
	@media (min-width: 768px) {
		.tiles {
			grid-template-columns: repeat(3, 1fr);
			gap: 1rem;
		}
		.tiles li:first-child {
			grid-column: auto;
		}
		.tiles li:first-child .tile {
			aspect-ratio: 3 / 4;
		}
		.tile-label {
			padding: var(--space-6);
		}
	}

	/* ---------- peças ---------- */
	.pieces {
		padding-bottom: var(--space-section);
	}
	.count {
		font-size: var(--text-sm);
		margin-top: var(--space-2);
	}
	.section-head .link-arrow {
		display: none;
	}
	@media (min-width: 640px) {
		.section-head .link-arrow {
			display: inline-flex;
		}
	}

	/* ---------- looks ---------- */
	.looks-title {
		margin-bottom: var(--space-8);
	}
	.looks {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.75rem;
	}
	.look {
		position: relative;
		display: block;
		aspect-ratio: 3 / 4;
		overflow: hidden;
		background: var(--photo);
		color: #fff;
		text-decoration: none;
	}
	.look-copy {
		position: absolute;
		inset: auto 0 0 0;
		z-index: 1;
		display: grid;
		gap: var(--space-3);
		justify-items: start;
		padding: var(--space-4);
	}
	.look-copy .display {
		font-size: clamp(1.5rem, 4vw, 3.5rem);
	}
	@media (min-width: 768px) {
		.looks {
			gap: 1rem;
		}
		.look-copy {
			padding: var(--space-8);
		}
	}

	/* ---------- como pedir ---------- */
	.how {
		background: var(--surface);
		padding-block: var(--space-section);
	}
	.how-inner {
		display: grid;
		gap: var(--space-8);
	}
	.steps {
		list-style: none;
		padding: 0;
		display: grid;
		gap: var(--space-8);
		counter-reset: none;
	}
	.steps li {
		border-top: 1px solid var(--ink);
		padding-top: var(--space-4);
	}
	.n {
		display: block;
		font-size: 2.5rem;
		color: var(--accent);
		margin-bottom: var(--space-3);
	}
	.steps h3 {
		font-size: var(--text-lg);
		font-weight: 600;
		margin-bottom: var(--space-2);
	}
	.how .link-arrow {
		justify-self: start;
	}
	@media (min-width: 900px) {
		.steps {
			grid-template-columns: repeat(3, 1fr);
			gap: var(--space-8);
		}
	}
</style>
