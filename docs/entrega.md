# Entrega — Landing page Laila Thomé Clinic

Status das Fases 1 a 4 do `PROMPT.md`. Dados reais pendentes estão na seção 8 (TODOs).

## 1. Como rodar e publicar

| Comando | O que faz |
| --- | --- |
| `npm start` | Desenvolvimento em `http://localhost:4200` (HMR desligado de propósito, ver seção 10) |
| `npm run build` | Gera o site **estático** em `dist/dra.laila/browser/` (HTML pré-renderizado com texto, metatags e JSON-LD) |
| `npm run preview` | Serve o build localmente em `http://localhost:4300` |
| `npm run images` | Regera as imagens otimizadas a partir dos originais de `public/` |
| `npm run seo:files -- https://dominio` | Gera `robots.txt` e `sitemap.xml` do lançamento |

**Hospedagem:** qualquer host estático (Vercel, Netlify, Cloudflare Pages, Hostinger). Publique a pasta `dist/dra.laila/browser/`. Não precisa de servidor Node.

Pré-visualizar os antes e depois (só em desenvolvimento): `http://localhost:4200/?casos=preview`. Aparece uma faixa amarela avisando que os casos não estão autorizados.

## 2. Paleta aplicada: Rosé Noir & Ouro

Definida em `src/styles/_tokens.scss`. Pode ser trocada pela Bordô & Champagne ou pela Malva editando só esse arquivo.

| Token | HEX | Uso | Contraste |
| --- | --- | --- | --- |
| `--c-noir` | `#0F0D10` | Seções escuras (hero, manifesto, jornada, CTA final, rodapé) | pérola sobre noir: 18.3:1 |
| `--c-pearl` | `#FBF8F6` | Seções claras | texto sobre pérola: 16.8:1 |
| `--c-nude` | `#F4E1DC` | Lábios, novo espaço | texto sobre nude: 14:1 |
| `--c-rose` | `#E2A3A0` | Destaque em itálico sobre escuro, botão principal | 9.2:1 sobre noir |
| `--c-rose-ink` | `#9E4A47` | Destaque como texto sobre claro | 5.6:1 sobre pérola |
| `--c-gold` | `#C9A253` | Linhas finas, molduras de espelho, selo (o dourado da logo) | 8.1:1 sobre noir; só decorativo no claro |

**Tipografia** (local, licença OFL): Cormorant Garamond nos títulos e Jost no texto (mínimo 15–17px).

## 3. Imagens por seção

Tabela completa em `docs/curadoria-imagens.md` §4. Resumo:

- **Hero:** foto da Laila na mesa, em arco de espelho.
- **Sobre:** foto da Laila na recepção.
- **Harmonização:** letreiro, recepção e mármore.
- **Novo espaço:** letreiro.
- **Lábios:** "espelho" rosé em CSS, porque não há foto de lábios.
- **Resultados (enquanto bloqueados):** composição editorial com detalhes.
- **Não usados:** os 3 retratos com fundo recortado (aparência de IA, sem confirmação de identidade).

## 4. Animações por seção

| Seção | Animação | Origem |
| --- | --- | --- |
| Intro | Logo com brilho de espelho + cortina que sobe com a borda em arco. ≤ 1s, 1ª visita da sessão, **CSS puro** (não depende do JS) | Clone (arco do preloader), encurtado de ~4s |
| Header | Muda de cor conforme a seção (`data-theme`), blur ao rolar, sublinhado dourado no hover, menu em tela cheia que desce em cortina | Clone (initThemeChange, menu) |
| Hero | Título linha a linha (máscara), moldura de espelho que abre de uma linha fina + zoom-out (CSS desde o 1º paint). No scroll: camadas em velocidades diferentes, zoom da foto e **selo "Novo espaço" girando com o scroll** | Clone (transição do hero, selo girante) + `appMirrorReveal` |
| Manifesto | Palavras acendendo no scroll (15% → 100%) e brilho de espelho em "reflexo" | Novo (`appTextHighlight`) |
| Harmonização | Título em linhas; lista: hover/foco troca a imagem com máscara diagonal + brilho | Clone (animateSlide) + `appMirrorShine` |
| Lábios | Espelho CSS com parallax e brilho; título em linhas; painel com reveal escalonado | Clone (parallax) + novo |
| Marquee | Tipografia gigante; velocidade e sentido seguem o scroll; pausa no hover | Novo (lógica do selo do clone) |
| Resultados | Galeria horizontal em pin (≤ 150% da tela), card central maior, cursor "Veja", antes/depois com linha de espelho. No celular: carrossel com swipe | Clone (scroll horizontal, floating tip) + novo |
| Sobre | Nome letra a letra; retrato com `appMirrorReveal` (espelhamento que se desfaz) + parallax | Clone (texto "a/h") + novo |
| Jornada | Pin curto (130%), números em contorno que se preenchem e linha de progresso | Clone (barra de progresso) + novo |
| Novo espaço | Título em linhas, foto em arco com mirror reveal, mapa carregado só ao chegar (`@defer`) | Novo |
| FAQ | Acordeão nativo (`<details>`), abre com animação de altura | Clone (acordeão), reescrito sem JS |
| CTA final | Título em linhas, foto oval com mirror reveal, botão magnético | Clone (magnético) |
| Botões | Preenchimento que sobe no hover + efeito magnético (desktop) | Clone |

**Regras atendidas:**

- **Ritmo:** entradas de 0.8–0.9s (`expo.out` e as curvas do clone), disparadas em `top 85%` com `once`.
- **Celular:** sem cursor, sem efeito magnético e sem pins.
- **Reduced motion:** tudo estático e visível.
- **Sem JS:** o conteúdo inteiro aparece.
- **Impressão:** as entradas são concluídas antes de imprimir.
- **Desempenho:** o GSAP carrega só depois do `load`, com o navegador ocioso e em tarefas curtas.

## 5. Antes e depois

| Caso | Recortado | Alinhamento | Status |
| --- | --- | --- | --- |
| exemplo1 (homem, 3/4) | Sim, 2 × 759×1024 (sem a faixa branca) | Bom | **Bloqueado**: barba e cabelo diferentes no depois (edição/IA?); procedimento não confirmado |
| exemplo2 (mulher, 3/4) | Sim, 2 × 757×1024 | Bom | **Bloqueado**: pele e luz diferentes; procedimento não confirmado |
| exemplo3 (mulher, frontal) | Sim, 2 × 752×1024 | Muito bom | **Bloqueado**: pele uniformizada; procedimento não confirmado |

Para liberar um caso: em `src/app/core/data/cases.ts`, preencha `procedure` e `caption` com dados confirmados e mude `consentConfirmed` para `true`, **somente com autorização por escrito e fotos sem edição**.

O componente foi testado com mouse, toque, teclado e leitor de tela:

- **Mouse:** a linha de espelho revela o depois em 0.7s e, no modo comparação, segue o cursor.
- **Toque:** botão "Ver depois"/"Ver antes".
- **Teclado:** o foco revela, Enter/Espaço alternam e as setas movem a linha.
- **Leitor de tela:** `role="slider"` e `aria-live`.

## 6. WhatsApp

- **Número e mensagens:** `src/app/core/data/site-content.ts` → `WHATSAPP.number` (só dígitos, com DDI e DDD, ex.: `5571999999999`) e `WHATSAPP.messages`.
- **Links:** todos são gerados por `core/contact/whatsapp.service.ts`.
- **Botões (12), cada um com `data-cta="whatsapp-<local>"`:** header, menu, hero, harmonização, lábios, resultados (e cada card de caso), sobre, novo espaço, FAQ, CTA final, rodapé e o botão flutuante.
- **Teste feito:** sem número, abrem `https://wa.me/?text=...`; com um número de teste, os 12 links e o telefone do schema mudaram juntos. O número voltou para `''`.

## 7. Como lançar

1. Preencha os dados reais em `site-content.ts` (seção 8).
2. Em `site-content.ts`: `SITE.launched = true` e `SITE.domain = 'https://seudominio.com.br'`. Isso libera o `index, follow`, o canonical, o `og:url` e as URLs absolutas no JSON-LD e na imagem de compartilhamento.
3. Rode `npm run seo:files -- https://seudominio.com.br` (gera `robots.txt` liberado e `sitemap.xml`).
4. `npm run build` e publique `dist/dra.laila/browser/`.
5. Envie o sitemap no Google Search Console.

Simulação feita: com `launched = true`, o SEO do Lighthouse vai a **100**.

## 8. TODOs (nenhum aparece na tela; campos vazios ficam ocultos)

| Dado | Onde preencher |
| --- | --- |
| WhatsApp | `site-content.ts` → `WHATSAPP.number` |
| Instagram | `SOCIAL.instagram` e `SOCIAL.instagramHandle` |
| Horário | `OPENING_HOURS` |
| E-mail | `CLINIC.email` |
| CNPJ, responsável técnica, inscrição da clínica nos conselhos | `CLINIC.cnpj`, `technicalLead`, `councilRegistration` |
| Especialidade registrada (senão, segue "Atuação em harmonização facial") | `PROFESSIONAL.specialty` |
| Outros procedimentos (nomes genéricos) | `CONFIRMED_FACIAL_PROCEDURES` |
| Formação e cursos | `PROFESSIONAL.education` |
| Coordenadas do edifício (schema) | `ADDRESS.geo` |
| Autorização dos 3 casos + procedimento | `cases.ts` |
| Depoimentos reais | `testimonials.ts` |
| Domínio e lançamento | `SITE.domain`, `SITE.launched` + `npm run seo:files` |
| Revisão das respostas do FAQ e dos textos em 1ª pessoa (Manifesto, Sobre) pela Laila | `site-content.ts` → `FAQ`; `sections/about`, `sections/manifesto` |
| Política de privacidade: revisão jurídica, DPO e e-mail | `pages/privacy` |
| Formulário de contato (opcional no AGENTS.md) | **Não implementado**; o site usa só o WhatsApp, o que dispensa coleta de dados no site |
| Direito de uso da foto do Instagram (`snapinsta`) e confirmação de que é o novo espaço | — |
| Logo em vetor (SVG) para um favicon mais nítido | `public/` + `npm run images` |

## 9. Fotos para pedir à cliente

1. **Retrato para o hero:** close ou meio corpo, fundo neutro (parede clara ou mármore do novo espaço), luz suave, sem filtro de pele, vertical 4:5, ≥ 2400px. Uma variação olhando para um espelho.
2. **Novo espaço no Ed. Wall Street:** fachada ou lobby, recepção **sem balões nem decoração de Natal**, sala de atendimento (sem agulhas), detalhes (letreiro, mármore, espelho). ≥ 2400px.
3. **Laila em atendimento:** conversando ou avaliando diante do espelho, sem procedimento.
4. **Lábios:** detalhe editorial (da própria Laila ou de modelo com autorização, nunca apresentado como resultado).
5. **Casos reais de antes e depois**, com termo assinado, sem edição, mesma luz, posição e distância. Pelo menos 1 de lábios e 1 de harmonização.
6. **Logo em SVG/PDF** (versão chapada do monograma).

## 10. Verificação (Fase 4)

| Item | Resultado |
| --- | --- |
| `npm run build` | Sem erros nem avisos; 2 rotas pré-renderizadas (`/`, `/politica-de-privacidade`) |
| HTML pré-renderizado | Texto completo, 1 único `<h1>`, metatags, OG/Twitter e JSON-LD (MedicalClinic + HealthAndBeautyBusiness, Person com COREN/CRO, 2 MedicalProcedure, FAQPage, WebSite, sem avaliações) |
| `noindex` até o lançamento | Ativo (`<meta name="robots" content="noindex, nofollow">` + `robots.txt` com `Disallow: /`) |
| "TODO" na tela / marcas / preço / promessa / "especialista" / "sua melhor versão" | Nenhuma ocorrência no HTML |
| `src/clone` no bundle | 0 referências |
| Sem JS · reduced-motion · impressão | Página completa nos três casos |
| Hero no celular (375×667, 390×844, 430×932, 360×800) | Cabe inteira, com espaço livre embaixo |
| Rolagem horizontal (320 → 2560px) | Nenhuma |
| Testes de interação (18) | 18/18: antes/depois (mouse, comparação, teclado, toque, ARIA), menu (abre, trap de foco, Esc devolve o foco), 6 âncoras (caem exatamente sob o header: 88px desktop, 72px celular), FAQ por teclado, botão flutuante |
| Nitidez dos botões de WhatsApp em DPR 3 | SVG nítido |

### Lighthouse (build de produção servido com gzip, como num host estático)

| | Performance | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| **Mobile** | **89–90** (FCP 2.3–2.5s · LCP 3.0–3.1s · TBT 120–140ms · CLS 0.01) | **100** | **100** | 66 → **100 após o lançamento** |
| **Desktop** | **100** (FCP 0.5s · LCP 0.6s · TBT 50ms · CLS 0) | **100** | **100** | 66 → **100 após o lançamento** |

- **SEO 66:** é o `noindex` proposital. Com `launched = true`, o resultado medido foi 100.
- **Valores observados (reais) no mobile:** FCP e LCP ≈ 0.5s. Os números acima são simulados pelo Lighthouse (4G lento + CPU 4× mais lenta) nesta máquina Windows. No host final, com CDN e brotli, devem ficar iguais ou melhores.

### Decisões técnicas que vale conhecer

- **Site estático (`outputMode: "static"`):** o servidor Node do SSR do Angular 21 bloqueava hosts não cadastrados e devolvia a página vazia. Como todas as rotas são pré-renderizadas, o site é publicado como HTML puro.
- **Hidratação incremental (`@defer (hydrate on ...)`):** cada seção vem completa no HTML e só executa o JS quando chega perto da tela. Isso levou o Performance mobile de 48 para ~90.
- **HMR desligado no `ng serve`:** com hidratação incremental, o HMR duplicava as seções no modo de desenvolvimento (não afeta o site publicado).
- **`content-visibility: auto`** em seções longe da dobra (sem pin): menos trabalho no carregamento. As âncoras do menu corrigem a posição ao fim da rolagem. Ferramentas de "captura de página inteira" podem mostrar essas áreas em branco sem rolar; o site real e a impressão (Ctrl+P) mostram tudo. Para remover, apague o bloco no fim de `src/styles/_layout.scss` (custa ~3 pontos no Performance mobile).
- **Tailwind removido:** o AGENTS.md pede SCSS com tokens.
- **Sem Lottie, Barba ou Swiper:** só GSAP + Lenis, as mesmas bibliotecas do clone.

## 11. Próximos passos

1. Enviar os dados e as fotos das seções 8 e 9.
2. Confirmar com o CRO-BA e o COREN-BA a comunicação do site (dupla habilitação, antes e depois, textos).
3. Atualizar o **Google Business Profile** para o novo endereço, com o NAP idêntico ao do site: "Av. Luís Viana Filho, 6462 — Ed. Wall Street — Paralela, Salvador – BA, 41730-101".
4. Comprar o domínio, lançar (seção 7) e cadastrar no Search Console.
5. Colocar o link do site na bio do Instagram (com UTM, ex.: `?utm_source=instagram&utm_medium=bio`).
6. Se quiser medir conversões: um evento por clique em `[data-cta^="whatsapp-"]` (GA4 ou Plausible), com aviso de cookies se a ferramenta exigir.
