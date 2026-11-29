# AGENTS.md — Laila Thomé Clinic

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. **Leia este arquivo inteiro antes de qualquer alteração.**

## 1. Visão geral do projeto

Landing page da **Laila Thomé Clinic**, clínica de harmonização facial de Laila Thomé em Salvador – BA.

| Item | Valor |
| --- | --- |
| Clínica | Laila Thomé Clinic |
| Profissional | Laila Thomé: enfermeira (COREN-BA 427.828) e cirurgiã-dentista (CRO-BA 030145) |
| Assinatura da marca | "Resgato a conexão entre a mulher e o seu reflexo." |
| Serviços confirmados | Harmonização facial · Preenchimento labial |
| Endereço (novo espaço) | Av. Luís Viana Filho, 6462 — Ed. Wall Street — Paralela, Salvador – BA, 41730-101 |
| Novidade | A clínica está em um novo espaço (Ed. Wall Street): comunicar isso com destaque elegante |
| WhatsApp | TODO (os botões funcionam sem número; ver a seção 7) |
| Instagram, horário, e-mail | TODO |
| Público | Mulheres que buscam harmonização facial com naturalidade, autoestima e cuidado |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Encantar à primeira vista, transmitir sofisticação, segurança e naturalidade, mostrar os resultados (antes e depois) e levar a cliente a agendar uma avaliação pelo WhatsApp |
| Tom | Feminino, sofisticado, acolhedor e confiante. Fala com a mulher sobre se reconhecer no espelho, sem padrão de beleza imposto, sem exagero e sem promessa |

### Conceito: "o reflexo"

A assinatura fala da mulher e do seu reflexo. A identidade e o movimento giram em torno do **espelho**:

- formas de espelho (oval/arco) como moldura das fotos principais;
- brilho de espelho: um reflexo de luz suave que percorre a imagem na diagonal ao revelar fotos e no hover;
- reflexão: títulos e imagens que surgem como se saíssem de um espelho (máscara + leve espelhamento que se desfaz);
- no antes e depois, a linha divisória é um "espelho" com um brilho fino (ver a seção 6).

O diferencial do projeto são as **animações de scroll**, vindas do site de referência clonado em `src/clone`, num nível premium e chamativo, sem abrir mão de desempenho, acessibilidade e SEO.

## 2. Stack e convenções

- **Angular** (versão do `package.json`, sem downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo `strict`.
- Standalone components, signals, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e `OnPush`.
- **SSR e prerender** com `@angular/ssr` (`ng add @angular/ssr` se faltar) e prerender da rota `/`.
- Estilos em **SCSS**, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `NgOptimizedImage` (`ngSrc`, `srcset`/`sizes`, `priority` só no hero), em WebP/AVIF.
- Nomes de arquivos em kebab-case. Código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação só se o clone já usar a mesma.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   └── data/              # site-content.ts, cases.ts, testimonials.ts
│   ├── sections/              # hero, manifesto, services, lips, cases, about, journey, new-space, faq, contact
│   ├── shared/                # header, footer, whatsapp-button, whatsapp-fab, before-after-reveal, mirror-frame, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, fotos, exemplo1.png … exemplo3.png (antes e depois), favicon, og-image
docs/
├── clone-analysis.md          # gerado na Fase 0
├── curadoria-imagens.md       # gerado na Fase 0
└── paletas.html               # comparação de paletas (fora do bundle)
```

## 3. A pasta `src/clone` (referência)

- **Só para estudo.** Nunca importe, referencie ou empacote arquivos de `src/clone`. Garanta que ela fique fora do build:
  - em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
  - não inclua `src/clone` em `assets` nem em `styles`.
- Aproveite apenas o **comportamento** de movimento e de interação (pin, parallax, reveal, split text, máscaras, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, menu, hovers, cursor).
- **Não copie a identidade** do site original: nenhum texto, imagem, logo, fonte licenciada ou layout idêntico.
- Antes de programar, gere `docs/clone-analysis.md` (ver `PROMPT.md`, Fase 0).
- Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações (premium e chamativas, mas rápidas)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appMirrorReveal`, `appMirrorShine`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appMagnetic`, `appTextHighlight`, configuráveis por `input()`.

### Assinaturas da marca

- **`appMirrorReveal`**: a imagem surge dentro de uma moldura de espelho (oval ou arco) que se abre de uma linha fina até a forma completa, com um leve espelhamento (`scaleX(-1)` → `1` em opacidade baixa) que se desfaz. Use no hero e na seção "Sobre".
- **`appMirrorShine`**: um brilho diagonal (gradiente branco translúcido em `::after`, `translateX` de -120% a 120%) que percorre a imagem uma vez ao entrar na tela e no hover dos cards. Sutil, rápido (~0.8s), nunca em loop.
- **Manifesto "reflexo"**: a frase "Resgato a conexão entre a mulher e o seu reflexo." aparece com as palavras acendendo no scroll (de 15% a 100% de opacidade, scrub), e "reflexo" ganha a cor de destaque com o brilho de espelho.

### Efeitos premium (escolha os mais impactantes do clone e combine)

- **Intro** com a logo (≤ 1s, uma vez por sessão), abrindo o hero com uma cortina/máscara. Nunca atrasa o LCP.
- **Hero cinematográfico**: título com reveal por linha/letra (máscara de baixo para cima), foto com `appMirrorReveal` + leve zoom-out e parallax em camadas ao rolar.
- **Galeria horizontal em pin** para os resultados (desktop), com o card central maior e um cursor personalizado "Veja".
- **Marquee** em tipografia gigante ("Harmonização facial · Preenchimento labial · Naturalidade ·"), reagindo à velocidade do scroll e pausando no hover.
- **Lista interativa de serviços**: passar o mouse sobre o nome troca a imagem ao lado, com máscara.
- **Botões magnéticos** e com preenchimento animado (desktop); transições suaves de cor de fundo entre seções.

### Ritmo e regras

- Entradas de 0.5–0.9s com `expo.out`/`power4.out` e stagger curto. Nenhum conteúdo importante espera mais de ~0.3s.
- Gatilhos cedo (`start: "top 85%"`) e `once: true` nos reveals de entrada.
- Pins curtos (no máximo ~150% da altura da tela).
- Smooth scroll (Lenis, se houver) leve no desktop e desligado no celular.
- **Celular**: reveals e máscaras, sem pins longos, cursor ou efeitos magnéticos.
- Compatível com SSR: use `afterNextRender()`/`isPlatformBrowser()`, `NgZone.runOutsideAngular()` e limpeza com `gsap.context()` + `ctx.revert()`.
- **Conteúdo visível sem JS**: o estado "escondido" só é aplicado depois que o JS iniciar (classe `.js-anim`).
- Nenhuma seção pode ficar vazia sem a animação (JS desligado, `prefers-reduced-motion` ou print de página inteira).
- `prefers-reduced-motion`: tudo visível e estático, com fades curtos.
- **Desempenho**: anime só `transform`, `opacity` e `clip-path`; 60 fps num celular intermediário; sem CLS (`aspect-ratio`).
- **Âncoras**: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

## 5. Design (nível marca de luxo)

- **Direção de arte**: editorial de beleza de alto padrão. Fotografia grande e luminosa, tipografia protagonista, muito respiro, molduras de espelho, linhas finas e brilhos sutis. Cada seção tem uma composição própria (tela cheia, grid assimétrico, texto gigante sozinho, faixa horizontal). Nada da sequência repetitiva "foto à esquerda + texto à direita".
- **Sem eyebrows**: não use textos pequenos em caixa-alta acima dos títulos ("SOBRE", "RESULTADOS" etc.). O título abre a seção.
- **Paleta**: viva e sofisticada, nunca marrom com bege apagado. Extraia a base da logo em `public/` e proponha 3 opções em `docs/paletas.html` (ver `PROMPT.md`). Sugestões de partida (ajuste ao logo):
  - **Rosé Noir**: preto profundo `#0F0D10`, pérola `#FBF8F6`, rosé `#E2A3A0`, nude rosado `#F4E1DC`;
  - **Bordô & Champagne**: bordô `#4A0F24`, pérola `#FAF7F4`, champagne claro `#E9D3B0`, rosa vibrante `#D35C7E`;
  - **Malva Moderna**: malva escuro `#3B2240`, pérola `#FAF8F8`, lilás suave `#D9C4E0`, dourado claro `#E6C88F`.

  Use uma base escura forte em 2–3 seções-chave, alternando com pérola. O destaque aparece pouco e com intenção. Contraste ≥ 4.5:1 no texto.
- **Tipografia**: serifada editorial de alto contraste para títulos (ex.: Cormorant Garamond, Bodoni Moda, Playfair Display), grande e fluida (`clamp(3rem, 8vw, 7.5rem)` no hero desktop), com itálico na cor de destaque; sans limpa para o texto (ex.: Jost, Manrope, Inter), com no mínimo 16px. `font-display: swap` e fontes locais com licença livre.
- **Imagens**: use somente as de `public/`. **Abra e veja cada imagem** antes de decidir onde usar (não decida pelo nome). Nunca invente caminhos. Nada de agulhas, seringas, sangue, hematomas ou procedimento em andamento.

### Hero no celular (obrigatório)

- Toda a hero cabe na área visível: `min-height: 100svh` (fallback `100vh`), `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`, `viewport-fit=cover` e ~80–100px livres embaixo.
- Na hero mobile: título, uma frase curta e o CTA. Textos longos ficam na seção seguinte.
- Teste em 375×667, 390×844, 430×932 e 360×800.

### Favicon (a partir da logo em `public/`)

Encontre o arquivo de logo em `public/` e gere o conjunto a partir do símbolo/monograma (sem textos pequenos ilegíveis):

- `favicon.ico` (16/32/48), `favicon.svg` (se a logo for SVG; com variação para modo escuro se necessário);
- `apple-touch-icon.png` 180×180 com fundo da marca;
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`;
- `site.webmanifest` e links no `index.html` com `?v=1`.

Remova o favicon padrão do Angular. Se a logo for só PNG/JPG, use a maior resolução, recorte só o símbolo e avise que o SVG é o ideal. Não redesenhe a logo.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

## 6. Conteúdo, ética profissional e antes e depois

Laila Thomé tem **dois registros**: é enfermeira (COREN-BA 427.828) e cirurgiã-dentista (CRO-BA 030145). A divulgação segue:

- **Odontologia**: Código de Ética Odontológica (Res. CFO-118/2012), Res. CFO-196/2019 (imagens) e normas do CFO sobre Harmonização Orofacial;
- **Enfermagem**: Código de Ética dos Profissionais de Enfermagem (Cofen) e as normas do Cofen sobre atuação e publicidade em estética;
- Código de Defesa do Consumidor, LGPD e regras da Anvisa sobre propaganda de medicamentos.

Recomende ao usuário confirmar a comunicação com o CRO-BA e o COREN-BA.

### Identificação obrigatória (rodapé, seção "Sobre" e contato)

**Laila Thomé — Enfermeira COREN-BA 427.828 · Cirurgiã-Dentista CRO-BA 030145**, mais os dados da clínica (CNPJ, responsável técnica e inscrição da clínica nos conselhos: TODO).

### Proibido

- prometer resultado ("rejuvenesça 10 anos", "rosto perfeito", "resultado garantido", "sem dor") e superlativos ("a melhor de Salvador");
- usar o título "especialista" sem especialidade registrada (pergunte ao usuário; sem registro, use "Atuação em harmonização facial");
- citar marcas comerciais de medicamentos ou produtos ("Botox®" e marcas de preenchedores). Use os nomes genéricos (toxina botulínica, ácido hialurônico, bioestimulador de colágeno), em tom informativo;
- preços, descontos, promoções, "avaliação grátis", pacotes, sorteios e brindes;
- linguagem que reforce padrões de beleza ou trate características naturais como "defeitos";
- comparação com outros profissionais; imagens de procedimento, agulhas ou sangue.

### Serviços

- **Confirmados**: harmonização facial e preenchimento labial.
- Outros procedimentos (toxina botulínica, bioestimuladores, fios, skinbooster, rinomodelação, preenchimento de olheiras, mento, mandíbula etc.) entram **somente se o usuário confirmar**.

### Antes e depois (seção obrigatória)

As imagens da seção são `public/exemplo1.png`, `public/exemplo2.png` e `public/exemplo3.png`.

1. Primeiro, **abra e veja cada uma** para descobrir o formato:
   - **imagem única com antes e depois lado a lado** (composição): recorte cada uma em duas metades idênticas em tamanho (`<nome>-antes.webp` e `<nome>-depois.webp`), com um script (sharp, canvas ou ffmpeg), sem alterar o conteúdo e sem sobrescrever o original. Confira o alinhamento (rosto na mesma posição). Se a composição tiver rótulos "antes/depois" gravados, recorte sem eles quando possível, ou avise;
   - **imagem só do "depois" ou de outro tipo**: avise e proponha como exibir.
2. **Atenção ao nome "exemplo"**: pergunte ao usuário se são casos reais da própria Laila, com autorização por escrito das pacientes e sem edição, filtro ou IA. Casos de terceiros, de banco de imagens ou simulações **não podem** ser apresentados como resultados. Até a confirmação, monte a seção completa, mas com `consentConfirmed: false` e um aviso para mim.
3. Dados em `src/app/core/data/cases.ts` (`slug`, `procedure`, `before`, `after`, `width`, `height`, `altBefore`, `altAfter`, `caption`, `consentConfirmed`, `enabled`).
4. Cada imagem exibe **Laila Thomé — CRO-BA 030145 · COREN-BA 427.828** (discreto, em HTML/CSS, sem alterar o arquivo) e a legenda informativa ("Preenchimento labial com ácido hialurônico", só com dados confirmados) + "Resultados variam de pessoa para pessoa".

**Componente `before-after-reveal`:**

- mostra o **ANTES** por padrão;
- ao passar o mouse, o **DEPOIS** é revelado por uma "linha de espelho" vertical fina com um brilho (`appMirrorShine`), que percorre a imagem em ~0.7s;
- modo comparação: com o mouse parado, a posição do cursor controla a linha (`gsap.quickTo`);
- no toque, alterna com um botão visível "Ver depois"/"Ver antes" (sem loop automático; no máximo uma demonstração única ao entrar na tela);
- no teclado, o foco revela, Enter/Espaço alternam e as setas movem a linha (`role="slider"`, `aria-valuenow`, `aria-live`);
- com `prefers-reduced-motion`, a troca é instantânea;
- ANTES e DEPOIS com carregamento lazy conjunto, mesmo `aspect-ratio` e sem CLS.

### Dados que não podem ser inventados

Formação, especializações, anos de experiência, número de procedimentos ou clientes, prêmios, CNPJ, WhatsApp, Instagram, horário, procedimentos não confirmados, durabilidade, tempo de recuperação, valores e depoimentos. Centralize em `site-content.ts` com `TODO` no código.

### Placeholders nunca aparecem na tela

O visitante nunca vê "TODO", "XXXXX" ou telefones falsos: campos sem dado ficam ocultos (`@if`) ou com texto neutro ("em breve"). **No fim de cada tarefa, liste os TODOs pendentes.**

## 7. Botões de WhatsApp (obrigatório, mesmo sem número)

Botões em:

- header;
- hero;
- fim das seções principais;
- cada card de resultado ("Quero um resultado natural assim");
- seção do novo espaço;
- contato;
- rodapé;
- botão flutuante.

Centralize em `site-content.ts`:

```ts
export const WHATSAPP = {
  number: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5571999999999'
  messages: {
    default: 'Olá, Laila! Vim pelo site e gostaria de agendar uma avaliação.',
    facial: 'Olá, Laila! Tenho interesse em harmonização facial e gostaria de agendar uma avaliação.',
    lips: 'Olá, Laila! Tenho interesse em preenchimento labial e gostaria de agendar uma avaliação.',
  },
};
```

`core/contact/whatsapp.service.ts` gera os links:

- com número: `https://wa.me/<number>?text=<mensagem codificada>`;
- sem número: `https://wa.me/?text=<mensagem codificada>` + `console.warn` em desenvolvimento.

Nenhum componente monta o link sozinho. Trocar o número = editar uma linha.

**Visual nítido e profissional:**

- ícone em SVG inline (`fill="currentColor"`, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur`, sem sombra difusa demais e sem `scale` fracionado permanente;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop), sombra sutil, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparece depois do hero e não cobre CTAs;
- hover com leve elevação e rótulo deslizante no desktop ("Agendar avaliação");
- sem pulsação agressiva.

Teste em DPR 2 e 3.

`<a target="_blank" rel="noopener">`, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="whatsapp-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, **um único `<h1>`** (ex.: visual da assinatura + `<h1>` "Harmonização facial em Salvador — Laila Thomé Clinic"), hierarquia correta e HTML semântico.
- `SeoService` com title (até ~60 caracteres), description (140–160), canonical, robots e theme-color.
  - Title sugerido: `Harmonização Facial em Salvador | Laila Thomé Clinic`.
  - Description sugerida: "Harmonização facial e preenchimento labial com Laila Thomé, no novo espaço no Ed. Wall Street, Paralela, Salvador. Naturalidade e cuidado. Agende sua avaliação."
- Open Graph e Twitter Card com `og-image.jpg` (1200×630).
- **JSON-LD no SSR**:
  - `MedicalClinic` (ou `HealthAndBeautyBusiness`) "Laila Thomé Clinic" com endereço completo (`streetAddress: "Av. Luís Viana Filho, 6462 — Ed. Wall Street"`, `addressLocality: "Salvador"`, `addressRegion: "BA"`, `postalCode: "41730-101"`, `addressCountry: "BR"`), `areaServed` Salvador e, só com dados reais, telefone, horário, geo e `sameAs`;
  - `Person` (Laila Thomé, `jobTitle: "Enfermeira e Cirurgiã-Dentista"`, `identifier`: COREN-BA 427.828 e CRO-BA 030145, `knowsAbout`: harmonização facial, preenchimento labial);
  - `MedicalProcedure` para cada serviço confirmado;
  - `FAQPage` e `WebSite`.
  - Sem `AggregateRating`/`Review`.
- **SEO local**: NAP idêntico no site, no schema e no Google Business Profile (que deve ser atualizado para o novo endereço), mapa com carregamento lazy e "Como chegar".
- Palavras-chave naturais: "harmonização facial Salvador", "harmonização facial Paralela", "preenchimento labial Salvador", "harmonização facial natural", "clínica de harmonização facial Salvador", "Ed. Wall Street Paralela".
- Enquanto não houver domínio e dados reais: `noindex, nofollow` controlado por `SITE.launched = false`; `robots.txt` e `sitemap` sem domínio de exemplo. Ao lançar: `launched = true`.
- **Core Web Vitals**: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO (mobile).

## 9. Acessibilidade e LGPD

- **WCAG 2.2 AA**:
  - contraste ≥ 4.5:1 (atenção a rosé, nude e champagne em texto);
  - foco visível e navegação completa por teclado;
  - link "Pular para o conteúdo";
  - `aria-label` no logo do header ("Laila Thomé Clinic, início").
- Menu mobile acessível (`aria-expanded`, trap de foco, fechar com Esc). Carrosséis, `before-after-reveal` e FAQ acessíveis por teclado e leitor de tela.
- Respostas do FAQ renderizadas no HTML mesmo fechadas (para SEO).
- **Formulário opcional** (além do WhatsApp):
  - nome, telefone, interesse e melhor período, com consentimento LGPD;
  - sem upload de fotos do rosto nem histórico clínico;
  - envio desacoplado num `ContactService` com TODO e mensagem de sucesso/erro clara.
- Política de privacidade (dados de saúde e imagem) com texto-base TODO.

## 10. Definição de pronto

- [ ] `npm run build` termina sem erros; o HTML pré-renderizado tem todo o texto, as metatags e o JSON-LD.
- [ ] As animações são premium, rápidas e fluidas, são destruídas corretamente, respeitam `prefers-reduced-motion`, e nenhuma seção fica vazia sem elas.
- [ ] A hero cabe inteira na tela do celular.
- [ ] Não há eyebrows acima dos títulos.
- [ ] A seção de antes e depois funciona com mouse, toque, teclado e leitor de tela, e só mostra casos com `consentConfirmed: true`.
- [ ] Todos os botões de WhatsApp usam o serviço, estão nítidos e funcionam com e sem número.
- [ ] O favicon foi gerado a partir da logo de `public/`.
- [ ] Nenhum "TODO" ou dado falso aparece na tela, e o `noindex` está ativo até o lançamento.
- [ ] Nada de `src/clone` foi parar no bundle.
- [ ] O texto respeita a seção 6 (COREN e CRO visíveis, sem marcas, preço, promessa ou "especialista" sem registro).
- [ ] A lista de TODOs foi informada.
