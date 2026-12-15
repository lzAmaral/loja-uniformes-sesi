<script lang="ts" module>
	const PATHS = {
		menu: 'M3 6h18M3 12h18M3 18h18',
		close: 'M6 6l12 12M18 6L6 18',
		bag: 'M5 8h14l-1 12H6L5 8zM9 8V6a3 3 0 0 1 6 0v2',
		arrow: 'M4 12h15M13 6l6 6-6 6',
		chevron: 'M6 9l6 6 6-6',
		plus: 'M12 5v14M5 12h14',
		minus: 'M5 12h14',
		ruler: 'M3 17l14-14 4 4L7 21zM7 13l2 2M10 10l2 2M13 7l2 2',
		chat: 'M4 5h16v11H9l-5 4V5z',
		card: 'M3 6h18v12H3zM3 10h18M7 15h4',
		shirt: 'M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z',
		check: 'M5 12l5 5L20 7',
		pix: 'M12 3l9 9-9 9-9-9zM8 12l4-4 4 4-4 4z'
	} as const;
	export type IconName = keyof typeof PATHS;
</script>

<script lang="ts">
	let { name, size = 20 }: { name: IconName; size?: number } = $props();
</script>

<svg
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="1.5"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path d={PATHS[name]} />
</svg>
