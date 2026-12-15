<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { STORE } from '#lib/config.js';
	import { waLink, greeting } from '#lib/utils/whatsapp.js';
	import WhatsAppLogo from '#lib/components/ui/WhatsAppLogo.svelte';

	const faq = [
		{
			q: 'Como faço o pedido?',
			a: 'Escolha a peça, o tamanho (e o tecido, quando houver) e toque em "Adicionar à sacola". Quando terminar, abra a sacola e toque em "Finalizar pelo WhatsApp": a mensagem com todas as peças, os tamanhos e o total já vai pronta.'
		},
		{
			q: 'Quais são as formas de pagamento?',
			a: `Pix à vista ou cartão de crédito em até ${STORE.maxInstallments}x sem juros. Combinamos o pagamento pela conversa do WhatsApp.`
		},
		{
			q: 'Por que o preço muda com o tamanho?',
			a: 'Peças maiores usam mais tecido. Por isso o preço é por faixa: 4 a 8, 10 a 12, 14 a 16, P/M/G e GG. A tabela de preços mostra todos os valores.'
		},
		{
			q: 'Qual tamanho escolher?',
			a: 'Na dúvida, mande no WhatsApp a idade, a altura e o tamanho que o aluno usa hoje. A gente ajuda a escolher.'
		},
		{
			q: 'Como recebo o uniforme?',
			a: 'A retirada ou a entrega é combinada pelo WhatsApp depois que o pedido é confirmado.'
		},
		{
			q: 'Qual a diferença entre helanca, flanelada e moletom?',
			a: 'Helanca é um tecido leve, de secagem rápida. Flanelada é felpuda por dentro, mais quente para o inverno. Moletom é mais encorpado e é a opção mais quente da blusa com capuz.'
		}
	];
</script>

<svelte:head>
	<title>Como comprar | {STORE.name}</title>
	<meta
		name="description"
		content="Como comprar o uniforme SESI pela {STORE.name}: monte a sacola, envie pelo WhatsApp e pague no Pix ou em até {STORE.maxInstallments}x sem juros."
	/>
	<link rel="canonical" href={page.url.origin + page.url.pathname} />
</svelte:head>

<div class="container page">
	<h1 class="display">Como comprar</h1>
	<p class="lead muted">
		Sem cadastro e sem senha. Você monta a sacola no site e o pedido chega pronto no nosso WhatsApp.
	</p>

	<div class="faq">
		{#each faq as item, i (item.q)}
			<details open={i === 0}>
				<summary>{item.q}</summary>
				<p>{item.a}</p>
			</details>
		{/each}
	</div>

	<div class="ctas">
		<a class="btn" href={resolve('/[categoria]', { categoria: 'todas-as-pecas' })}>Ver todas as peças</a>
		<a class="btn btn--ghost" href={waLink(greeting())} target="_blank" rel="noopener">
			<WhatsAppLogo size={18} /> Falar no WhatsApp
		</a>
	</div>
</div>

<style>
	.page {
		padding-top: var(--space-8);
		padding-bottom: var(--space-section);
		max-width: 860px;
	}
	h1 {
		font-size: var(--text-2xl);
		margin-bottom: var(--space-4);
	}
	.lead {
		font-size: var(--text-lg);
		margin-bottom: var(--space-8);
		max-width: 52ch;
	}
	.faq {
		border-top: 1px solid var(--line);
	}
	details {
		border-bottom: 1px solid var(--line);
	}
	summary {
		cursor: pointer;
		padding: 1.1rem 0;
		font-weight: 500;
	}
	details p {
		padding-bottom: 1.25rem;
		color: var(--ink-2);
		max-width: 65ch;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
		margin-top: var(--space-12);
	}
</style>
