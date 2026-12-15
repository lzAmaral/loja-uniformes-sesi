/**
 * Dados de negócio da loja — um lugar só.
 * Mudou o WhatsApp, o parcelamento ou um aviso? Edite aqui e o site inteiro acompanha.
 */
export const STORE = {
	name: 'Ana Modas',
	tagline: 'Uniformes escolares SESI',
	schoolYear: 2026,

	/**
	 * WhatsApp que recebe os pedidos: DDI + DDD + número, só dígitos (ex.: '5515999998888').
	 * Enquanto estiver vazio, os botões abrem o WhatsApp para a pessoa escolher o contato.
	 */
	whatsapp: '',

	/** Parcelamento sem juros (catálogo 2026: "à vista ou em até 4 vezes sem juros"). */
	maxInstallments: 4,
	/** Parcela mínima em centavos. 0 = sempre mostra as 4 parcelas. */
	minInstallmentCents: 0,

	/** Opcionais: só aparecem no rodapé quando preenchidos. */
	legal: { razao: '', cnpj: '' },
	instagram: '',
	address: '',
	hours: '',

	announcements: [
		'Pedidos pelo WhatsApp',
		'Pix ou até 4x sem juros no cartão',
		'Do tamanho 4 ao GG · Ano letivo 2026'
	]
} as const;
