import { STORE } from '#lib/config.js';
import { variantLabel, type CartItem } from '#lib/cart.svelte.js';
import { brl, parcelas } from './money';

/** Link wa.me com a mensagem. Sem número configurado, o WhatsApp pede para escolher o contato. */
export const waLink = (text: string) =>
	`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;

export const greeting = () =>
	`Olá! Vim pelo site da ${STORE.name} e quero tirar uma dúvida sobre o uniforme SESI.`;

export const productMessage = (name: string, url: string) =>
	`Olá! Tenho interesse na peça *${name}* do uniforme SESI.\n${url}\n\nPode me ajudar com o tamanho e a disponibilidade?`;

/** Mensagem do pedido completo, enviada ao finalizar a sacola. */
export function orderMessage(items: CartItem[], subtotal: number, productUrl: (slug: string) => string) {
	const { n, valor } = parcelas(subtotal);
	return [
		`Olá! Quero fazer um pedido de uniforme SESI ${STORE.schoolYear}:`,
		'',
		...items.map(
			(i) =>
				`• ${i.qty}x ${i.name} (${variantLabel(i)}) — ${brl(i.priceCents * i.qty)}\n  ${productUrl(i.slug)}`
		),
		'',
		`*Total: ${brl(subtotal)}*`,
		n > 1 ? `(à vista no Pix ou ${n}x de ${brl(valor)} sem juros)` : '',
		'',
		'Nome do aluno(a): ',
		'Retirada ou entrega: '
	]
		.filter((l, idx, arr) => !(l === '' && arr[idx - 1] === ''))
		.join('\n');
}
