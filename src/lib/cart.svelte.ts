export type CartItem = {
	slug: string;
	name: string;
	/** caminho base da imagem (ex.: 'produtos/regata/1') */
	image: string;
	priceCents: number;
	qty: number;
	size: string;
	fabric?: string;
};

const KEY = 'anamodas:sacola:v1';
const MAX_QTY = 20;

export const keyOf = (i: Pick<CartItem, 'slug' | 'size' | 'fabric'>) =>
	`${i.slug}::${i.fabric ?? ''}::${i.size}`;

export const variantLabel = (i: Pick<CartItem, 'size' | 'fabric'>) =>
	[i.fabric, `Tam. ${i.size}`].filter(Boolean).join(' · ');

class Cart {
	items = $state<CartItem[]>([]);
	isOpen = $state(false);
	/** true depois de ler o localStorage (evita badge errado na hidratação) */
	ready = $state(false);

	count = $derived(this.items.reduce((s, i) => s + i.qty, 0));
	subtotal = $derived(this.items.reduce((s, i) => s + i.priceCents * i.qty, 0));

	/** Chame UMA vez no onMount do +layout.svelte raiz. */
	hydrate() {
		if (this.ready) return;
		try {
			const saved = JSON.parse(localStorage.getItem(KEY) ?? '[]');
			this.items = Array.isArray(saved) ? saved : [];
		} catch {
			this.items = [];
		}
		this.ready = true;
		$effect.root(() => {
			$effect(() => {
				try {
					localStorage.setItem(KEY, JSON.stringify(this.items));
				} catch {
					/* modo privado / armazenamento cheio: a sacola segue só na memória */
				}
			});
		});
	}

	add(item: Omit<CartItem, 'qty'>, qty = 1) {
		const found = this.items.find((x) => keyOf(x) === keyOf(item));
		if (found) found.qty = Math.min(found.qty + qty, MAX_QTY);
		else this.items.push({ ...item, qty });
		this.isOpen = true;
	}

	setQty(key: string, qty: number) {
		if (qty <= 0) return this.remove(key);
		const it = this.items.find((x) => keyOf(x) === key);
		if (it) it.qty = Math.min(qty, MAX_QTY);
	}

	remove(key: string) {
		this.items = this.items.filter((x) => keyOf(x) !== key);
	}

	clear() {
		this.items = [];
	}
}

export const cart = new Cart();
