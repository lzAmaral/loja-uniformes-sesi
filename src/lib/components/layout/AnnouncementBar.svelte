<script lang="ts">
	import { fade } from 'svelte/transition';
	import { STORE } from '#lib/config.js';

	const messages = STORE.announcements;
	let i = $state(0);

	$effect(() => {
		if (messages.length < 2) return;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		const t = setInterval(() => (i = (i + 1) % messages.length), 4500);
		return () => clearInterval(t);
	});
</script>

<div class="announce" role="region" aria-label="Avisos da loja">
	<!-- Desktop: todos os avisos lado a lado. Mobile: rotativo. -->
	<p class="all">
		{#each messages as m, idx (m)}
			{#if idx > 0}<span aria-hidden="true">·</span>{/if}{m}
		{/each}
	</p>
	<div class="rotating" aria-hidden="true">
		{#key i}<p in:fade={{ duration: 400 }}>{messages[i]}</p>{/key}
	</div>
</div>

<style>
	.announce {
		height: var(--announce-h);
		background: var(--ink);
		color: #fff;
		display: grid;
		place-items: center;
		font-size: 0.6875rem;
		text-transform: uppercase;
		letter-spacing: var(--track-caps);
		font-weight: 500;
		overflow: hidden;
	}
	.rotating {
		display: grid;
	}
	.rotating p {
		grid-area: 1 / 1;
		white-space: nowrap;
	}
	/* mobile: visualmente oculta, mas lida por leitores de tela */
	.all {
		gap: 1.25rem;
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	@media (min-width: 900px) {
		.all {
			position: static;
			width: auto;
			height: auto;
			clip-path: none;
			display: flex;
		}
		.rotating {
			display: none;
		}
	}
</style>
