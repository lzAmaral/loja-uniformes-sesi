/** Fade-in sutil ao entrar na tela. Use em seções abaixo da dobra, nunca no hero. */
export function reveal(node: HTMLElement) {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	const r = node.getBoundingClientRect();
	if (r.top < innerHeight) return; // já visível: não esconde
	node.classList.add('reveal');
	const io = new IntersectionObserver(
		([e]) => {
			if (e.isIntersecting) {
				node.classList.add('in');
				io.disconnect();
			}
		},
		{ threshold: 0.12 }
	);
	io.observe(node);
	return { destroy: () => io.disconnect() };
}
