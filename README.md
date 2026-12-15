# Ana Modas — Uniformes SESI

Loja virtual dos uniformes escolares SESI (ano letivo 2026): vitrine, página de cada peça com preço por tamanho, sacola e pedido enviado pelo WhatsApp.

Feita com SvelteKit 3 + Svelte 5, CSS próprio (sem biblioteca de UI) e 100% estática: não precisa de servidor nem de banco de dados.

## Rodar no computador

```bash
npm install
npm run dev        # desenvolvimento: http://localhost:5173
npm run build      # gera o site estático em /build
npm run preview    # testa o build em http://localhost:4173
npm run check      # checagem de tipos e acessibilidade
```

## O que editar no dia a dia

| Quero mudar…                                 | Arquivo                                    |
| -------------------------------------------- | ------------------------------------------ |
| **Número do WhatsApp**, parcelamento, avisos | `src/lib/config.ts`                        |
| Preços, descrições, peças                    | `src/lib/data/products.ts`                 |
| Cores, fontes, espaçamentos                  | `src/lib/styles/tokens.css`                |
| CNPJ, Instagram, endereço, horário           | `src/lib/config.ts` (aparecem no rodapé)   |

Os preços estão em **centavos**: `2200` = R$ 22,00. A ordem é sempre `[4 a 8, 10 a 12, 14 a 16, P/M/G, GG]`.

> Enquanto `whatsapp` estiver vazio em `config.ts`, os botões abrem o WhatsApp e pedem para escolher o contato. Preencha com DDI + DDD + número, só dígitos (ex.: `5515999998888`).

## Como funciona o pedido

1. A cliente escolhe a peça, o tecido (quando há) e o tamanho; o preço muda conforme a faixa.
2. A sacola fica salva no navegador (sobrevive a recarregar a página).
3. "Finalizar pelo WhatsApp" abre a conversa com a mensagem pronta: peças, tamanhos, links, total e parcelamento.

## Fotos

As imagens em `static/produtos` e `static/editorial` são geradas pelo script `scripts/gerar-imagens.py` a partir das fotos originais (pasta `Feminino/` e `Masculino/`) e das imagens do catálogo PDF: recorte 3:4, WebP em 2 tamanhos. Peças sem foto com modelo (regata, shorts saia, legging, shorts ciclista) usam a imagem do catálogo sobre o fundo cinza do estúdio.

```bash
python3 -m venv .venv && .venv/bin/pip install pillow
pdfimages -png "Uniformes escolares SESI.pdf" pdfimg/i      # poppler
.venv/bin/python scripts/gerar-imagens.py <pasta-das-fotos> pdfimg static
```

Depois de rodar, atualize `src/lib/data/images.json` com o arquivo gerado.

## Publicar

O site é estático; qualquer hospedagem serve (Vercel, Netlify, Cloudflare Pages, GitHub Pages).

- **Domínio próprio na raiz** (ex.: `anamodas.com.br`): `SITE_URL=https://anamodas.com.br npm run build` e publique a pasta `build/`.
- **GitHub Pages**: o workflow `.github/workflows/deploy.yml` já gera o site com `BASE_PATH=/loja-uniformes-sesi`. Ative em *Settings → Pages → Source: GitHub Actions* e rode o workflow.

SESI é marca do Serviço Social da Indústria.
