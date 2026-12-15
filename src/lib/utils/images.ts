import { asset } from '$app/paths';

type AnyAsset = Parameters<typeof asset>[0];

/** URL de um arquivo em /static, respeitando o base path (ex.: GitHub Pages). */
export const staticUrl = (path: string) => asset(path as AnyAsset);

/** src + srcset para uma imagem gerada em várias larguras (`<base>-<w>.webp`). */
export function imgSet(base: string, widths: number[]) {
	const sorted = [...widths].sort((a, b) => a - b);
	return {
		src: staticUrl(`${base}-${sorted[0]}.webp`),
		srcset: sorted.map((w) => `${staticUrl(`${base}-${w}.webp`)} ${w}w`).join(', ')
	};
}

/** Larguras geradas pelo script de imagens para as fotos editoriais. */
export const EDITORIAL_WIDTHS: Record<string, number[]> = {
	'hero-1': [600, 1000, 1400],
	'hero-2': [600, 1000, 1400],
	'hero-3': [600, 765],
	'cat-camisetas': [600, 1000, 1400],
	'cat-calcas-e-shorts': [600, 768],
	'cat-agasalhos': [600, 765],
	'look-feminino': [600, 768],
	'look-masculino': [600, 1000, 1400]
};

export const editorial = (name: string) =>
	imgSet(`editorial/${name}`, EDITORIAL_WIDTHS[name] ?? [600]);
