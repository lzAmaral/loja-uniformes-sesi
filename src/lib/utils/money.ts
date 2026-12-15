import { STORE } from '#lib/config.js';

export const brl = (cents: number) =>
	(cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Maior nº de parcelas sem juros respeitando a parcela mínima. */
export function parcelas(
	cents: number,
	max: number = STORE.maxInstallments,
	minCents: number = STORE.minInstallmentCents
) {
	const byMin = minCents > 0 ? Math.floor(cents / minCents) : max;
	const n = Math.max(1, Math.min(max, byMin));
	return { n, valor: Math.ceil(cents / n) };
}

export const parcelaLabel = (cents: number) => {
	const { n, valor } = parcelas(cents);
	return n > 1 ? `ou ${n}x de ${brl(valor)} sem juros` : '';
};
