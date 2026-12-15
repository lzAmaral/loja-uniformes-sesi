<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { STORE } from '#lib/config.js';
	import { products, SIZE_GROUPS } from '#lib/data/products.js';
	import { brl } from '#lib/utils/money.js';
	import { staticUrl } from '#lib/utils/images.js';

	// Uma linha por peça + tecido (Calça Helanca e Calça Flanelada aparecem separadas, como no catálogo).
	const rows = products.flatMap((p) =>
		p.fabrics.map((f) => ({
			p,
			label: p.fabrics.length > 1 ? `${p.name} (${f.name})` : p.name,
			prices: f.prices
		}))
	);
	const description = `Tabela de preços do uniforme SESI ${STORE.schoolYear} por faixa de tamanho: 4 a 8, 10 a 12, 14 a 16, P/M/G e GG.`;
</script>

<svelte:head>
	<title>Tabela de preços | Uniforme SESI {STORE.schoolYear} | {STORE.name}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={page.url.origin + page.url.pathname} />
</svelte:head>

<div class="container page">
	<p class="caps muted">Ano letivo {STORE.schoolYear}</p>
	<h1 class="display">Tabela de preços</h1>
	<p class="lead muted">
		O preço muda conforme a faixa de tamanho. Pix à vista ou cartão em até {STORE.maxInstallments}x sem juros.
	</p>

	<div class="scroll">
		<table>
			<caption id="t-cap" class="visually-hidden">Preço de cada peça por faixa de tamanho</caption>
			<thead>
				<tr>
					<th scope="col">Peça</th>
					{#each SIZE_GROUPS as g (g.id)}<th scope="col" class="num">{g.label}</th>{/each}
				</tr>
			</thead>
			<tbody>
				{#each rows as r (r.label)}
					<tr>
						<th scope="row">
							<a href={resolve('/produto/[slug]', { slug: r.p.slug })}>
								<img src={staticUrl(`${r.p.images[0].base}-600.webp`)} alt="" width="36" height="48" loading="lazy" />
								<span>{r.label}</span>
							</a>
						</th>
						{#each r.prices as cents, i (i)}<td class="num">{brl(cents)}</td>{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
	<p class="muted note">Tamanhos infantis e juvenis: 4, 6, 8, 10, 12, 14 e 16. Adulto: P, M, G e GG.</p>
</div>

<style>
	.page {
		padding-top: var(--space-8);
		padding-bottom: var(--space-section);
	}
	h1 {
		font-size: var(--text-2xl);
		margin: var(--space-2) 0 var(--space-4);
	}
	.lead {
		max-width: 60ch;
		margin-bottom: var(--space-8);
	}
	.scroll {
		overflow-x: auto;
		margin-inline: calc(var(--gutter) * -1);
		padding-inline: var(--gutter);
	}
	table {
		width: 100%;
		min-width: 720px;
		border-collapse: collapse;
		font-size: var(--text-sm);
	}
	th,
	td {
		padding: 0.6rem 0.75rem;
		border-bottom: 1px solid var(--line);
		text-align: left;
		font-weight: 400;
	}
	thead th {
		font-size: var(--text-xs);
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--ink-2);
		border-bottom-color: var(--ink);
	}
	tbody th {
		position: sticky;
		left: 0;
		background: var(--bg);
	}
	tbody th a {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		font-weight: 500;
	}
	tbody th img {
		width: 36px;
		height: 48px;
		object-fit: cover;
		background: var(--photo);
		flex: none;
	}
	.num {
		text-align: right;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}
	tbody tr:hover {
		background: var(--surface);
	}
	tbody tr:hover th {
		background: var(--surface);
	}
	.note {
		font-size: var(--text-sm);
		margin-top: var(--space-6);
	}
</style>
