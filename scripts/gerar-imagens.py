"""Gera as imagens otimizadas do site a partir das fotos originais e do catálogo PDF.

Uso: python build_images.py <pasta_fotos> <pasta_pdfimg> <pasta_static>
"""
import json
import os
import sys
from PIL import Image, ImageFilter

SRC, PDF, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
BG = (210, 209, 209)  # cinza do estúdio das fotos
F = os.path.join(SRC, 'Feminino')
M = os.path.join(SRC, 'Masculino')
G = 'Gemini_Generated_Image_'

def m(name):
    return os.path.join(M, G + name + '.jpeg')

def pdf(color, mask):
    return ('pdf', os.path.join(PDF, f'i-{color:03d}.png'), os.path.join(PDF, f'i-{mask:03d}.png'))

PRODUCTS = {
    'camiseta-manga-curta': [
        f'{F}/Camiseta/Camiseta-TotalFrente.webp', f'{F}/Camiseta/Camiseta-Frente.webp',
        m('necztnecztnecztn'), f'{F}/Camiseta/Camiseta-Costas.webp', m('necztnecztnecztn (1)'),
        f'{F}/Camiseta/Camiseta-lateral.webp', m('necztnecztnecztn (2)'), pdf(4, 5),
    ],
    'regata': [pdf(6, 7)],
    'camiseta-manga-longa': [
        f'{F}/Camiseta-Longa/MangaLonga-TotalFrente.webp', f'{F}/Camiseta-Longa/MangaLonga-Frente.webp',
        f'{F}/Camiseta-Longa/MangaLonga-costas.webp', f'{F}/Camiseta-Longa/MangaLonga-Latera.webp', pdf(8, 9),
    ],
    'bermuda': [m('necztnecztnecztn (3)'), pdf(14, 15), m('necztnecztnecztn (1)')],
    'calca': [
        f'{F}/Calca/Calca-TotalFrente.webp', m('pn06f2pn06f2pn06 (4)'), f'{F}/Calca/Calca-Frente.webp',
        f'{F}/Calca/Calca-Costas.webp', f'{F}/Calca/calca-latera.webp', pdf(12, 13),
    ],
    'shorts-saia': [pdf(21, 22)],
    'legging-flanelada': [pdf(23, 24)],
    'shorts-ciclista': [pdf(28, 29)],
    'blusa-capuz': [
        f'{F}/Blusao/Blusao-totalFrente.webp', f'{F}/Blusao/Blusao-Frente.webp',
        f'{F}/Blusao/Blusao-Costs.webp', f'{F}/Blusao/Blusao-Lateral.webp', pdf(37, 38),
    ],
    'jaqueta': [
        f'{F}/Blusa/Frente-Total.jpeg', m('pn06f2pn06f2pn06'), f'{F}/Blusa/Frente.jpeg',
        f'{F}/Blusa/Costas.jpeg', m('pn06f2pn06f2pn06 (2)'), f'{F}/Blusa/Lateral.jpeg',
        m('pn06f2pn06f2pn06 (3)'), pdf(33, 34), pdf(35, 36),
    ],
}

# Imagens editoriais (hero, categorias, looks)
EDITORIAL = {
    'hero-1': f'{F}/Blusa/Frente-Total.jpeg',
    'hero-2': m('necztnecztnecztn'),
    'hero-3': f'{F}/Blusao/Blusao-totalFrente.webp',
    'cat-camisetas': m('necztnecztnecztn (2)'),
    'cat-calcas-e-shorts': f'{F}/Calca/calca-latera.webp',
    'cat-agasalhos': f'{F}/Blusao/Blusao-Lateral.webp',
    'look-feminino': f'{F}/Camiseta-Longa/MangaLonga-TotalFrente.webp',
    'look-masculino': m('pn06f2pn06f2pn06 (1)'),
}

def crop34(im):
    w, h = im.size
    if w / h > 0.75:
        nw = round(h * 0.75)
        x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w / 0.75)
    y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))

def mockup(color_path, mask_path):
    color = Image.open(color_path).convert('RGB')
    mask = Image.open(mask_path).convert('L')
    if mask.size != color.size:
        mask = mask.resize(color.size)
    bbox = mask.point(lambda v: 255 if v > 12 else 0).getbbox()
    color, mask = color.crop(bbox), mask.crop(bbox)
    W, H = 900, 1200
    scale = min(W * 0.74 / color.width, H * 0.66 / color.height)
    size = (round(color.width * scale), round(color.height * scale))
    color = color.resize(size, Image.LANCZOS)
    mask = mask.resize(size, Image.LANCZOS)
    canvas = Image.new('RGB', (W, H), BG)
    # sombra suave no chão para não parecer recortado
    shadow = Image.new('L', (W, H), 0)
    sx, sy = (W - size[0]) // 2, (H - size[1]) // 2
    shadow.paste(mask.point(lambda v: v * 0.22), (sx + 10, sy + 18))
    shadow = shadow.filter(ImageFilter.GaussianBlur(22))
    canvas.paste(Image.new('RGB', (W, H), (150, 149, 149)), (0, 0), shadow)
    canvas.paste(color, (sx, sy), mask)
    return canvas

def save_variants(im, dest_base, widths=(600, 1200)):
    os.makedirs(os.path.dirname(dest_base), exist_ok=True)
    out = []
    for w in widths:
        w = min(w, im.width)
        h = round(w / im.width * im.height)
        im.resize((w, h), Image.LANCZOS).save(f'{dest_base}-{w}.webp', 'WEBP', quality=80, method=6)
        out.append(w)
    return sorted(set(out))

def load(src):
    if isinstance(src, tuple):
        return mockup(src[1], src[2]), True
    return crop34(Image.open(src).convert('RGB')), False

manifest = {}
for slug, sources in PRODUCTS.items():
    manifest[slug] = []
    for i, src in enumerate(sources, start=1):
        im, is_mock = load(src)
        widths = save_variants(im, os.path.join(OUT, 'produtos', slug, str(i)))
        manifest[slug].append({'n': i, 'widths': widths, 'mockup': is_mock})
        print(slug, i, im.size, widths)

for name, src in EDITORIAL.items():
    im, _ = load(src)
    widths = save_variants(im, os.path.join(OUT, 'editorial', name), (600, 1000, 1400))
    manifest[name] = widths
    print(name, im.size, widths)

# Logo Ana Modas: a máscara do PDF vira logo monocromático (tinta e branco)
mask = Image.open(os.path.join(PDF, 'i-002.png')).convert('L')
mask = mask.crop(mask.point(lambda v: 255 if v > 20 else 0).getbbox())
for name, rgb in (('logo', (20, 20, 20)), ('logo-branco', (255, 255, 255))):
    logo = Image.new('RGBA', mask.size, rgb + (0,))
    logo.putalpha(mask)
    logo.save(os.path.join(OUT, f'{name}.png'), optimize=True)
fav = Image.new('RGBA', (mask.width + 24, mask.height + 24), (255, 255, 255, 255))
ink = Image.new('RGBA', mask.size, (20, 20, 20, 255))
fav.paste(ink, (12, 12), mask)
fav.resize((180, 180), Image.LANCZOS).save(os.path.join(OUT, 'apple-touch-icon.png'))
fav.resize((64, 64), Image.LANCZOS).save(os.path.join(OUT, 'favicon.png'))

# Imagem de compartilhamento (OG) 1200x630: três fotos lado a lado
og = Image.new('RGB', (1200, 630), BG)
for i, key in enumerate(('hero-1', 'hero-2', 'hero-3')):
    im, _ = load(EDITORIAL[key])
    im = im.resize((400, round(400 / im.width * im.height)), Image.LANCZOS)
    y = (im.height - 630) // 3
    og.paste(im.crop((0, y, 400, y + 630)), (i * 400, 0))
og.save(os.path.join(OUT, 'og.jpg'), quality=82)

with open(os.path.join(OUT, 'images.json'), 'w') as fh:
    json.dump(manifest, fh, indent=1)
print('ok')
