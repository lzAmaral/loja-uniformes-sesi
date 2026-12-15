<script lang="ts">
	import { SIZE_GROUPS } from '#lib/data/products.js';

	let {
		value = $bindable(null),
		error = false,
		name = 'tamanho'
	}: { value?: string | null; error?: boolean; name?: string } = $props();
</script>

<fieldset class="sizes" class:error>
	<legend>Tamanho{#if value}: <strong>{value}</strong>{/if}</legend>
	<div class="groups">
		{#each SIZE_GROUPS as g (g.id)}
			<div class="group">
				<span class="glabel" aria-hidden="true">{g.label}</span>
				<div class="opts">
					{#each g.sizes as s (s)}
						<label>
							<input type="radio" {name} value={s} bind:group={value} />
							<span>{s}</span>
						</label>
					{/each}
				</div>
			</div>
		{/each}
	</div>
	<p class="msg" aria-live="assertive">{error ? 'Escolha um tamanho para continuar' : ''}</p>
</fieldset>

<style>
	fieldset {
		border: 0;
		padding: 0;
		min-width: 0;
	}
	legend {
		font-size: var(--text-sm);
		margin-bottom: var(--space-3);
		padding: 0;
	}
	.groups {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3) var(--space-4);
	}
	.glabel {
		display: block;
		font-size: 0.6875rem;
		color: var(--ink-2);
		margin-bottom: 0.3rem;
		letter-spacing: 0.02em;
	}
	.opts {
		display: flex;
		gap: 0.375rem;
	}
	label {
		position: relative;
		cursor: pointer;
	}
	input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
		cursor: pointer;
	}
	span:not(.glabel) {
		display: grid;
		place-items: center;
		min-width: 44px;
		height: 44px;
		padding-inline: 0.5rem;
		border: 1px solid var(--line);
		border-radius: var(--radius);
		font-size: var(--text-sm);
		transition:
			border-color 0.15s,
			background 0.15s;
	}
	label:hover span {
		border-color: var(--ink);
	}
	input:checked + span {
		border-color: var(--ink);
		background: var(--ink);
		color: var(--bg);
	}
	input:focus-visible + span {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}
	.error .opts span {
		border-color: var(--accent);
	}
	.msg {
		min-height: 1.25rem;
		margin-top: var(--space-2);
		font-size: var(--text-xs);
		color: var(--accent);
		font-weight: 500;
	}
</style>
