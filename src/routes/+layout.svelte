<script lang="ts">
	import '@fontsource-variable/archivo/wdth.css';
	import '#lib/styles/tokens.css';
	import '#lib/styles/global.css';

	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { cart } from '#lib/cart.svelte.js';
	import { STORE } from '#lib/config.js';
	import { staticUrl } from '#lib/utils/images.js';
	import AnnouncementBar from '#lib/components/layout/AnnouncementBar.svelte';
	import Header from '#lib/components/layout/Header.svelte';
	import MobileMenu from '#lib/components/layout/MobileMenu.svelte';
	import Benefits from '#lib/components/layout/Benefits.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import WhatsAppFab from '#lib/components/layout/WhatsAppFab.svelte';
	import CartDrawer from '#lib/components/cart/CartDrawer.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
	let menuOpen = $state(false);

	onMount(() => cart.hydrate());
	afterNavigate(() => (menuOpen = false));

	const ogImage = $derived(new URL(staticUrl('og.jpg'), page.url.href).href);
</script>

<svelte:head>
	<link rel="icon" type="image/png" href={staticUrl('favicon.png')} />
	<link rel="apple-touch-icon" href={staticUrl('apple-touch-icon.png')} />
	<meta property="og:site_name" content={STORE.name} />
	<meta property="og:locale" content="pt_BR" />
	<meta property="og:image" content={ogImage} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<AnnouncementBar />
<Header onmenu={() => (menuOpen = true)} />
<MobileMenu bind:open={menuOpen} />

<main id="conteudo">
	{@render children()}
</main>

<Benefits />
<Footer />
<WhatsAppFab />
<CartDrawer />

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -100px;
		z-index: 100;
		background: var(--ink);
		color: #fff;
		padding: 0.75rem 1rem;
	}
	.skip:focus {
		top: 1rem;
	}
	main {
		min-height: 60vh;
	}
</style>
