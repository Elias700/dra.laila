# Ajustes v2 — relatório

Branch `feat/ajustes-v2`, um commit por item. Prints em `docs/prints/ajustes-v2/`:
`antes-<seção>-<largura>.jpg` (build da `main`), `depois-…` (esta branch) e `comparativo-<seção>-<largura>.jpg` (lado a lado).
Seções: hero, manifesto, harmonizacao, labios, resultados, sobre, novo-espaco · larguras 1440 e 390.

## 1. Fundo claro (hero e manifesto)

| Elemento | Cor | Contraste |
| --- | --- | --- |
| Hero | pérola rosada `#FBF6F4` + brilho radial blush `#F6E1DE` atrás da foto | — |
| Manifesto | blush claro `#F8EAE7`, separado do hero por uma curva orgânica com linha dourada | — |
| Títulos e texto | ameixa `#2B1E22` | 14.9:1 (hero) · 13.7:1 (manifesto) |
| Itálico de destaque | rosé `#9E4A47` | 5.6:1 · 5.1:1 · 4.75:1 no blush `#F6E1DE` |
| Texto secundário | `#5B5357` | 7:1 · 6.4:1 |
| "Harmonização facial em Salvador" | dourado `#7A561F` | 6.2:1 |
| Botão primário | fundo `#9E4A47`, texto branco | 6:1 |

Também: header começa claro (logo e links escuros), selo "Novo espaço" branco com aro dourado, brilho de espelho
com núcleo mais opaco e borda champagne, manifesto acendendo de 25% a 100% do tom escuro, `theme-color`/manifest/intro em
`#FBF6F4`. O preto ficou só no CTA final; jornada, faixa marquee e rodapé usam o tom profundo `#3B2329`.
Lighthouse: auditoria `color-contrast` aprovada.

## 2. Causa do zoom nas imagens

| Seção | Causa | Correção |
| --- | --- | --- |
| Harmonização (desktop) | Foto de mármore 2.5:1 numa moldura 4:5 (`object-fit: cover`) e imagens inativas com `scale(1.25)` + transição de 1.1s na troca | Recortes refeitos em 4:5 com a composição inteira; troca só por `clip-path`; arco suave (o semicírculo cortava o topo do letreiro) |
| Harmonização (celular) | Contêiner 16:10 para fotos verticais (cortava ~40% da altura) | Thumb em 4:5, igual às fotos |
| "Cada rosto, uma história própria" | Recortes de áreas minúsculas (250–300px) exibidos ampliados | Novos recortes com o objeto inteiro; `aspect-ratio` = proporção real do arquivo |
| Antes e depois | Arco em semicírculo cortava testa/cabelo | Arco suave; antes e depois na mesma caixa e proporção do arquivo (`object-fit: contain`) |
| Sobre (antiga) | `appParallax` deixava a foto travada em `scale(1.18)` | Parallax removido das fotos de rosto; diretiva limitada a escala 1.08 |

Medido no navegador em 1440, 1024, 768 e 390px: `transform` final `none` e caixa = proporção natural em todas as imagens.

## 3–5. Imagens usadas

- **Preenchimento labial:** nenhuma foto de lábios em `public/` (os `exemplo1–3` não são de lábios e não têm consentimento).
  Usada uma ilustração original em linha fina (SVG) que se desenha com a rolagem. Pedir à cliente: close de lábios com luz
  natural, fundo neutro, sem filtro, de caso real autorizado por escrito (ou da própria Laila, sem ser apresentado como resultado).
- **Sobre:** `Retrato Elegante com Blazer Branco.png` (confirmado pelo usuário como sendo a Laila).
- **Novo espaço:** `public/img/local-da-clinica.jpeg` (fachada do Wall Street Empresarial). Tem só 676×747px e aparência de
  filtro/pintura: pedir foto real da fachada em alta (≥ 2400px), sem filtro.

## 6. Verificação

- Hero no celular (100svh, CTA + espaço livre): 375×667 → 81px livres · 390×844 → 135px · 430×932 → 178px · 360×800 → 123px.
  Antes já passava do limite (27px livres em 375×667): o link "Ver resultados" quebrava para uma 2ª linha; agora fica oculto no celular.
- `prefers-reduced-motion`: ilustração e assinatura completas, cards e selo parados, tudo visível.
- Lighthouse mobile (local, servidor estático, Edge; antes: 2 execuções, depois: 3 execuções, resultados idênticos entre execuções):

| | Performance | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Antes (`main`) | 89 | 100 | 100 | 66* | 3.0 s | 140–170 ms | 0.011 |
| Depois | 90 | 100 | 100 | 66* | 3.1 s | 70–90 ms | 0 |

\* SEO 66 só pela auditoria `is-crawlable`: `noindex` proposital enquanto `SITE.launched = false` (AGENTS.md §8).
Sem ela, todas as auditorias de SEO passam.

## Revisão (pedido do usuário)

- Hero: o subtítulo "Harmonização facial em Salvador" saiu da tela (continua no `<h1>` como texto só para leitores de tela/SEO).
- Lábios: hover nos cards (sobe 6px, sombra maior, borda dourada e ícone preenchido em rosé; só em dispositivos com mouse).
- Sobre: removida a imagem menor sobreposta (letreiro).
- Novo espaço: mapa removido; "Como chegar" (Google Maps e Waze) continua no card.
