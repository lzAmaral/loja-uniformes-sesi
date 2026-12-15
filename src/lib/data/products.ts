/**
 * Catálogo da loja — a "fonte da verdade" do site.
 * Preços em CENTAVOS, copiados do catálogo "Uniformes escolares SESI — Ano letivo 2026".
 * Para mudar um preço: edite o número aqui (ex.: 2200 = R$ 22,00).
 */
import imageManifest from './images.json';

/* ---------- Tamanhos ---------- */

export const SIZE_GROUPS = [
	{ id: 'infantil', label: '4 a 8', sizes: ['4', '6', '8'] },
	{ id: 'juvenil', label: '10 a 12', sizes: ['10', '12'] },
	{ id: 'teen', label: '14 a 16', sizes: ['14', '16'] },
	{ id: 'adulto', label: 'P, M e G', sizes: ['P', 'M', 'G'] },
	{ id: 'gg', label: 'GG', sizes: ['GG'] }
] as const;

export const ALL_SIZES: string[] = SIZE_GROUPS.flatMap((g) => [...g.sizes]);

/** Preço por faixa, na ordem de SIZE_GROUPS: [4–8, 10–12, 14–16, P/M/G, GG] */
export type Prices = readonly [number, number, number, number, number];

export const groupIndexOf = (size: string) => SIZE_GROUPS.findIndex((g) => (g.sizes as readonly string[]).includes(size));

/* ---------- Tipos ---------- */

export type CategorySlug = 'camisetas' | 'calcas-e-shorts' | 'agasalhos';
export type Gender = 'feminino' | 'masculino';

export type Fabric = { name: string; prices: Prices };

export type ProductImage = {
	/** caminho sem extensão, relativo a /static (ex.: 'produtos/regata/1') */
	base: string;
	widths: number[];
	alt: string;
	mockup: boolean;
};

export type Product = {
	slug: string;
	name: string;
	category: CategorySlug;
	genders: Gender[];
	/** 1 tecido = sem seletor; 2+ = cliente escolhe (cada um com seu preço) */
	fabrics: Fabric[];
	images: ProductImage[];
	description: string;
	details: string[];
};

type Manifest = Record<string, { n: number; widths: number[]; mockup: boolean }[]>;

function images(slug: string, name: string, alts: string[]): ProductImage[] {
	const list = (imageManifest as unknown as Manifest)[slug] ?? [];
	return list.map((img, i) => ({
		base: `produtos/${slug}/${img.n}`,
		widths: img.widths,
		mockup: img.mockup,
		alt: alts[i] ?? (img.mockup ? `${name} — foto da peça` : name)
	}));
}

/* ---------- Produtos (ordem = relevância na vitrine) ---------- */

function product(p: Omit<Product, 'images'>, alts: string[]): Product {
	return { ...p, images: images(p.slug, p.name, alts) };
}

export const products: Product[] = [
	product(
		{
			slug: 'camiseta-manga-curta',
			name: 'Camiseta Manga Curta SESI',
			category: 'camisetas',
			genders: ['feminino', 'masculino'],
			fabrics: [{ name: 'Padrão', prices: [2200, 2400, 2600, 3000, 3000] }],
			description:
				'A peça do dia a dia. Camiseta branca de manga curta com o logo SESI no peito e na manga, no modelo do ano letivo 2026.',
			details: ['Cor branca', 'Logo SESI no peito e na manga', 'Modelo unissex']
		},
		[
			'Menina vestindo a camiseta branca de manga curta SESI com calça jeans, corpo inteiro',
			'Camiseta branca de manga curta SESI vestida, vista de frente',
			'Menino vestindo a camiseta de manga curta SESI com bermuda preta',
			'Camiseta de manga curta SESI vista de costas',
			'Menino vestindo a camiseta de manga curta SESI, vista de costas',
			'Camiseta de manga curta SESI vista de lado, com logo na manga',
			'Menino vestindo a camiseta de manga curta SESI, vista de lado',
			'Camiseta branca de manga curta SESI — foto da peça'
		]
	),
	product(
		{
			slug: 'regata',
			name: 'Regata SESI',
			category: 'camisetas',
			genders: ['feminino', 'masculino'],
			fabrics: [{ name: 'Padrão', prices: [2000, 2200, 2400, 2800, 2800] }],
			description:
				'Regata branca com o logo SESI no peito. Mais fresca para os dias quentes e para a educação física.',
			details: ['Cor branca', 'Logo SESI no peito', 'Modelo unissex']
		},
		['Regata branca SESI com logo no peito — foto da peça']
	),
	product(
		{
			slug: 'camiseta-manga-longa',
			name: 'Camiseta Manga Longa SESI',
			category: 'camisetas',
			genders: ['feminino', 'masculino'],
			fabrics: [{ name: 'Padrão', prices: [2500, 2700, 3000, 3500, 3500] }],
			description:
				'Camiseta branca de manga longa com o logo SESI no peito e na manga. Boa para as manhãs frias sem precisar do agasalho.',
			details: ['Cor branca', 'Logo SESI no peito e na manga', 'Modelo unissex']
		},
		[
			'Menina vestindo a camiseta branca de manga longa SESI com calça jeans, corpo inteiro',
			'Camiseta de manga longa SESI vestida, vista de frente',
			'Camiseta de manga longa SESI vista de costas',
			'Camiseta de manga longa SESI vista de lado, com logo na manga',
			'Camiseta branca de manga longa SESI — foto da peça'
		]
	),
	product(
		{
			slug: 'bermuda',
			name: 'Bermuda Masculina SESI',
			category: 'calcas-e-shorts',
			genders: ['masculino'],
			fabrics: [{ name: 'Padrão', prices: [3200, 3600, 4000, 4800, 5200] }],
			description:
				'Bermuda preta com elástico na cintura e logo SESI na perna. Combina com a camiseta de manga curta ou com a regata.',
			details: ['Cor preta', 'Cós com elástico', 'Logo SESI na perna']
		},
		[
			'Menino vestindo a bermuda preta SESI com a camiseta branca, corpo inteiro',
			'Bermuda preta SESI — foto da peça',
			'Menino com a bermuda preta SESI, vista de costas'
		]
	),
	product(
		{
			slug: 'calca',
			name: 'Calça SESI',
			category: 'calcas-e-shorts',
			genders: ['feminino', 'masculino'],
			fabrics: [
				{ name: 'Helanca', prices: [4500, 4800, 5000, 5500, 6000] },
				{ name: 'Flanelada', prices: [5000, 5300, 5500, 6500, 7000] }
			],
			description:
				'Calça preta com elástico na cintura e logo SESI na perna. Em helanca, mais leve, ou flanelada, felpuda por dentro para o inverno.',
			details: [
				'Cor preta',
				'Helanca: tecido leve, de secagem rápida',
				'Flanelada: felpuda por dentro, mais quente',
				'Cós com elástico'
			]
		},
		[
			'Menina vestindo a calça preta SESI com camiseta branca, corpo inteiro',
			'Menino vestindo a calça preta SESI com a jaqueta, corpo inteiro',
			'Calça preta SESI vestida, vista de frente',
			'Calça preta SESI vista de costas',
			'Calça preta SESI vista de lado, com logo na perna',
			'Calça preta SESI — foto da peça'
		]
	),
	product(
		{
			slug: 'shorts-saia',
			name: 'Shorts Saia SESI',
			category: 'calcas-e-shorts',
			genders: ['feminino'],
			fabrics: [{ name: 'Padrão', prices: [3200, 3600, 4000, 4800, 5000] }],
			description:
				'Saia preta com shorts por baixo e logo SESI na barra. Liberdade para brincar e para a educação física.',
			details: ['Cor preta', 'Shorts embutido', 'Cós com elástico']
		},
		['Shorts saia preto SESI — foto da peça']
	),
	product(
		{
			slug: 'legging-flanelada',
			name: 'Legging Flanelada SESI',
			category: 'calcas-e-shorts',
			genders: ['feminino'],
			fabrics: [{ name: 'Flanelada', prices: [4500, 4800, 5000, 5500, 6000] }],
			description:
				'Legging preta flanelada, felpuda por dentro, com logo SESI no quadril. Justa, quente e confortável.',
			details: ['Cor preta', 'Felpuda por dentro', 'Cós com elástico']
		},
		['Legging preta flanelada SESI — foto da peça']
	),
	product(
		{
			slug: 'shorts-ciclista',
			name: 'Shorts Ciclista SESI',
			category: 'calcas-e-shorts',
			genders: ['feminino'],
			fabrics: [{ name: 'Padrão', prices: [3200, 3600, 4000, 4800, 5000] }],
			description:
				'Shorts ciclista preto com logo SESI na perna. Justo e firme, ideal para a educação física.',
			details: ['Cor preta', 'Modelagem justa', 'Cós com elástico']
		},
		['Shorts ciclista preto SESI — foto da peça']
	),
	product(
		{
			slug: 'blusa-capuz',
			name: 'Blusa Fechada com Capuz SESI',
			category: 'agasalhos',
			genders: ['feminino', 'masculino'],
			fabrics: [
				{ name: 'Helanca', prices: [8500, 9000, 9500, 10000, 11000] },
				{ name: 'Moletom', prices: [9000, 9500, 10000, 11000, 12000] }
			],
			description:
				'Blusa fechada cinza-chumbo com capuz, bolso canguru e logo SESI no peito e na manga. Em helanca ou moletom.',
			details: [
				'Cor cinza-chumbo',
				'Capuz e bolso canguru',
				'Helanca: mais leve',
				'Moletom: mais encorpado e quente'
			]
		},
		[
			'Menina vestindo a blusa com capuz SESI cinza-chumbo e calça jeans, corpo inteiro',
			'Blusa com capuz SESI vestida, vista de frente',
			'Blusa com capuz SESI vista de costas',
			'Blusa com capuz SESI vista de lado, com logo na manga',
			'Blusa fechada com capuz SESI — foto da peça'
		]
	),
	product(
		{
			slug: 'jaqueta',
			name: 'Jaqueta SESI',
			category: 'agasalhos',
			genders: ['feminino', 'masculino'],
			fabrics: [{ name: 'Padrão', prices: [8500, 9000, 9500, 10000, 12000] }],
			description:
				'Jaqueta cinza-chumbo com zíper, gola alta e logo SESI grande nas costas. A peça que forma o conjunto com a calça.',
			details: ['Cor cinza-chumbo', 'Zíper frontal e gola alta', 'Logo SESI no peito e nas costas']
		},
		[
			'Menina vestindo a jaqueta SESI cinza-chumbo com zíper, corpo inteiro',
			'Menino vestindo o conjunto jaqueta e calça SESI, corpo inteiro',
			'Jaqueta SESI vestida, vista de frente',
			'Jaqueta SESI vista de costas, com logo SESI grande',
			'Menino com a jaqueta SESI, vista de costas',
			'Jaqueta SESI vista de lado',
			'Menino com a jaqueta SESI, vista de lado',
			'Jaqueta SESI — foto da peça, frente',
			'Jaqueta SESI — foto da peça, costas'
		]
	)
];

/* ---------- Coleções (rotas /[categoria]) ---------- */

export type Collection = {
	slug: string;
	name: string;
	title: string;
	description: string;
	image: string;
	filter: (p: Product) => boolean;
};

export const collections: Collection[] = [
	{
		slug: 'camisetas',
		name: 'Camisetas',
		title: 'Camisetas e regata',
		description: 'Camiseta de manga curta, manga longa e regata do uniforme SESI 2026.',
		image: 'editorial/cat-camisetas',
		filter: (p) => p.category === 'camisetas'
	},
	{
		slug: 'calcas-e-shorts',
		name: 'Calças e shorts',
		title: 'Calças e shorts',
		description: 'Calça, bermuda, legging, shorts saia e shorts ciclista do uniforme SESI.',
		image: 'editorial/cat-calcas-e-shorts',
		filter: (p) => p.category === 'calcas-e-shorts'
	},
	{
		slug: 'agasalhos',
		name: 'Agasalhos',
		title: 'Agasalhos',
		description: 'Jaqueta com zíper e blusa fechada com capuz do uniforme SESI.',
		image: 'editorial/cat-agasalhos',
		filter: (p) => p.category === 'agasalhos'
	},
	{
		slug: 'feminino',
		name: 'Feminino',
		title: 'Uniforme feminino',
		description: 'Todas as peças do uniforme SESI para meninas e mulheres, do 4 ao GG.',
		image: 'editorial/look-feminino',
		filter: (p) => p.genders.includes('feminino')
	},
	{
		slug: 'masculino',
		name: 'Masculino',
		title: 'Uniforme masculino',
		description: 'Todas as peças do uniforme SESI para meninos e homens, do 4 ao GG.',
		image: 'editorial/look-masculino',
		filter: (p) => p.genders.includes('masculino')
	},
	{
		slug: 'todas-as-pecas',
		name: 'Todas as peças',
		title: 'Todas as peças',
		description: 'O uniforme SESI completo: camisetas, calças, shorts e agasalhos, do 4 ao GG.',
		image: 'editorial/hero-1',
		filter: () => true
	}
];

export const NAV_COLLECTIONS = ['camisetas', 'calcas-e-shorts', 'agasalhos', 'feminino', 'masculino'];

/* ---------- Helpers ---------- */

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
export const inCollection = (c: Collection) => products.filter(c.filter);

/** Preço de uma combinação tecido + tamanho. */
export function priceFor(p: Product, fabricIndex: number, size: string) {
	const g = groupIndexOf(size);
	const fabric = p.fabrics[fabricIndex] ?? p.fabrics[0];
	return g === -1 ? fabric.prices[0] : fabric.prices[g];
}
/** Menor preço da peça (o "a partir de"). */
export const minPrice = (p: Product) => Math.min(...p.fabrics.map((f) => f.prices[0]));
export const maxPrice = (p: Product) => Math.max(...p.fabrics.map((f) => f.prices[4]));

/** Até n peças da mesma categoria, completando com outras. Determinístico (bom para prerender). */
export function related(p: Product, n = 6) {
	const same = products.filter((x) => x.slug !== p.slug && x.category === p.category);
	const others = products.filter((x) => x.slug !== p.slug && x.category !== p.category);
	return [...same, ...others].slice(0, n);
}
