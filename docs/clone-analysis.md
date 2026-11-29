# Análise do clone (`src/clone`) — Fase 0

> Referência **somente de movimento**. Nenhum texto, imagem, fonte, logo ou layout do site original entra no projeto.

## 1. O que é

| Item | Valor |
| --- | --- |
| Origem | Espelho do site era-residence.com (residencial em Estepona), feito em Webflow e capturado pelo VibeCloner em 19/11/2026 |
| Arquivos | `index.html` (mirror rodável), `snapshot.html` (DOM estático, 1,9 MB), `mirror/` (164 recursos por host), `screenshots/` (16 prints), `DESIGN.md`, `PROMPT.md` (do VibeCloner), um `.zip` com a captura |
| Código de animação | Um único script minificado (Slater): `mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (59 KB). O `20164.qvntwj1.js` só faz o `import()` dele |
| Rastreadores | GTM, Facebook Pixel e DoubleClick. **Não** levar |
| `prefers-reduced-motion` | **Não é tratado** em nenhum ponto do clone. Precisamos implementar do zero |

## 2. Bibliotecas e versões

| Biblioteca | Versão | Uso no clone | Levar? |
| --- | --- | --- | --- |
| GSAP | 3.15 | Todas as animações | **Sim** |
| ScrollTrigger | 3.15 | Reveals, scrub, pin, scroll horizontal, troca de tema | **Sim** |
| SplitText | 3.15 | Divisão em letras, palavras e linhas (com `mask: "lines"`) | **Sim** (gratuito desde o GSAP 3.13) |
| CustomEase | 3.15 | Curvas próprias (abaixo) | **Sim** |
| Lenis | 1.3.21 | Smooth scroll global (`duration 1.2`) e local (`.6`) | **Sim**, só no desktop |
| Barba.js | core | Transição entre páginas | Não (página única) |
| Lottie | 5.12.2 | Logo dos créditos no hover | Não |
| Swiper | n/d | Carrossel com free mode | Não (scroll-snap nativo no celular) |
| Webflow runtime | n/d | Interações do Webflow | Não |

## 3. Constantes de movimento

| Constante | Valor no clone | Proposta para a Laila (AGENTS.md §4: entradas de 0.5–0.9s) |
| --- | --- | --- |
| `breakPoint` | 992px | 992px (desktop ≥ 992) |
| `durS` | 0.4s | 0.4s |
| `durM` | 0.8s | 0.6s |
| `durL` | 1.2s | 0.8s |
| `stagger` | 0.1s | 0.05–0.08s |
| `delayReveal` | 0.3s | 0–0.15s (nada importante espera > 0.3s) |

### Curvas (CustomEase)

| Nome | Curva | Uso |
| --- | --- | --- |
| `Out` | `0.25, 1, 0.5, 1` | Entradas (equivalente a um `quart.out`) |
| `InOut` | `0.75, 0, 0.25, 1` | Máscaras, slides, arco |
| `In` | `0.5, 0, 0.75, 0` | Saídas |
| `Ease` | `0.25, 0.1, 0.25, 1` | Hover de navegação, snap |
| `diveIn` | `0.6, 0, 0, 1` | Arco que "mergulha" no fim da intro |
| `horScroll` | `0.25, 0, 0.75, 1` | Scroll horizontal |
| `loaderEase` | path longo | Barra de progresso da intro. Não levar |

## 4. Inventário das animações

| # | Animação (função no clone) | Gatilho | Duração · easing · stagger | Comportamento | Mobile (< 992) |
| --- | --- | --- | --- | --- | --- |
| A1 | **Intro com arco** (`animatePreloaederIntro`/`Short`) | Load. Usa a versão curta se já houver `sessionStorage.hasVisited` | ~4s no total · `InOut` e `diveIn` | Máscara em arco (`--arch-w` 24vw→36vw, `--arch-y` 104vh→15vh→−100vh), cresce e "mergulha" para revelar o hero. A imagem do hero vai de `scale .75` para `1`. Trava o scroll | Arco 40vw→50vw, `scale 1.15→1` |
| A2 | **Texto "a"** (`animateTextA`) | ScrollTrigger `top bottom`, `once` | 1.2s · `Out` · 0.1 | Letras de `rotateX 90°`, `x +10rem`, `opacity 0` → 0 | Igual |
| A3 | **Texto "h"** (`animateTextH`) | Igual | 1.2s · `Out` · 0.05 | Letras de `yPercent 50`, `rotateY 90°` → 0 | Igual |
| A4 | **Linhas "p"** (`animateTextP`) | Igual | 1.2s · `Out` · 0.1 | SplitText em linhas com máscara: `yPercent 110 → 0` | Igual |
| A5 | **Bloco "ctn"** (`animateCtn`) | Igual | 1.2s · `Out` · 0.1 | `opacity 0`, `y 3.33rem → 0` | `y 11.54rem` |
| A6 | **Linha fina** (`animateLine`) | Igual | 1.2s · `Out` | `clip-path: inset(0 0 100% 0) → inset(0)` | Igual |
| A7 | **Slide de imagem** (`animateSlide`) | Troca de slide/aba | 1.2s · `InOut` | `clip-path` em polígono diagonal + imagem `scale 1.5, xPercent 25 → 1, 0` | Igual |
| A8 | **Saída do hero** (`initTranistionFlow`) | Scrub (`scrub: true`) | — | Camadas do hero sobem em velocidades diferentes e o fundo vai de `scale 1 → 2` | Só o `scale` |
| A9 | **Parallax** (`initAllParallax`) | Scrub 0.5 | — | `yPercent −15 → 15` (`img`), `0 → 20` (`img-out`) e `10 → −10` | Pode ser desligado por `data-mob="off"` |
| A10 | **Scroll horizontal com pin** (`loc-scroll-area`) | Scrub 0.25, `start 2.5% top`, `end 97.5% bottom` | `horScroll` | Altura do wrapper = `scrollWidth`. Trilho com `x: −(largura − viewport)`. Linhas do título com `xPercent` em sentidos opostos (`wrap([-5,25,-15])`). Reveals internos usam `containerAnimation` | **Só no desktop** |
| A11 | **Clip-path dentro do horizontal** | `left bottom`, `once` | 2.4s · `Out` | `inset(0 100% 0 0) → inset(0)` (imagem se "desenhando") | — |
| A12 | **Escala com scrub** (`loc-info-w`) | Scrub 0.5, `top 30%` | — | Bloco `scale .75 → 1` + reveal/hide de texto ao entrar e voltar | Igual |
| A13 | **Arco com polígonos** (`arch-intro-s`) | Scrub, `top bottom → 200% top` | — | Duas metades em `clip-path polygon` se abrindo, com flores laterais em parallax | Igual |
| A14 | **Espaçamento de palavras** (`benefits-intro-w`) | Scrub | — | `word-spacing 0 → 10rem` em texto circular | Igual |
| A15 | **Tema do header** (`initThemeChange`) | ScrollTrigger por seção `data-bg` | — | Classes `theme_on-light/dark/color` conforme a seção sob o header | Igual |
| A16 | **Snap entre seções** (`initSnapSections`) | Scroll parado por 40ms | 1.2s · `Ease` | `lenis.scrollTo` na seção > 50% visível | Só no desktop |
| A17 | **Botão magnético** (`initMagneticEffect`) | `mousemove` | 1.6s · `power4.out`; retorno `elastic.out(1, .3)` | Desloca o botão e o conteúdo interno em `em` | Desligado |
| A18 | **Hover de link** (`initLinkHover`) | `mouseenter`/`leave` | 0.8s · `Out` · 0.025 | Letras saem (`rotateY −90°`) e a cópia entra (`rotateY 90 → 0`). O sublinhado faz `scaleX 1 → 0` | Sem hover |
| A19 | **Hover de navegação** (`initNavItemHover`) | Hover | 0.8s · `Ease` | Letras sobem e a cópia entra por baixo, com stagger pela posição X | Sem hover |
| A20 | **Botão circular** (`initBtnCircleHover`) | Hover | 0.8s · `InOut` | `stroke-dasharray` do arco SVG cresce até meia volta | Sem hover |
| A21 | **Selo girando** (`initLogo`) | `gsap.ticker` + velocidade do Lenis | Contínuo | Gira a 30°/s e acelera com a velocidade do scroll, invertendo o sentido | Igual |
| A22 | **Barra de progresso** (`initScrollBar`) | ScrollTrigger global | — | `--progress` + contador 00–100 e barra arrastável | Só no desktop |
| A23 | **Hover de card** (`initCardParts`) | Hover | 0.4–1.2s | Revela título, texto e linha do card | Sem hover |
| A24 | **Acordeão** (`initAccordion`) | Clique | 1.2s · `Out` | `height 0 → auto` + ícone gira −45° + reveal das linhas | Igual |
| A25 | **Slider** (`initSlider`) | Autoplay de 6s + setas | 1.2s | Troca com A7 + reveal do texto e barra de progresso | Igual |
| A26 | **Modal e menu** (`initModalMenu`/`Cta`) | Clique | 0.8–1.2s | Menu em tela cheia com reveal de texto. Modal com `rotateX`, `scale` e `rotate` | Igual |
| A27 | **Tooltip que segue o cursor** (`initFloatingTips`) | `mousemove` | 2.4s · `power3` | Elemento segue o cursor com atraso | Só no desktop |
| A28 | **Keyframes CSS** | — | — | 2 `@keyframes` simples (pulso dos pins) | — |

### O que o AGENTS.md pede e o clone **não** tem (será criado)
Marquee reagindo à velocidade, cursor personalizado "Veja", antes e depois com linha de espelho, troca de imagem no hover da lista de serviços, brilho de espelho, palavras acendendo no scroll (scrub de opacidade) e números em contorno se preenchendo.

## 5. Mapeamento: animação → seção → diretiva

| Seção (Fase 2) | Efeito | Origem | Diretiva / serviço |
| --- | --- | --- | --- |
| **Intro** | Logo com brilho + cortina em **arco de espelho** que se abre e mergulha revelando o hero. **≤ 1s, uma vez por sessão**, sem travar o scroll. O hero já está no HTML (LCP não espera) | A1 (encurtado de ~4s para ≤ 1s) + brilho novo | `IntroComponent` + `appMirrorShine` |
| **Header** | Troca de tema claro/escuro conforme a seção. Fundo com blur ao rolar. Hover de letras nos links | A15, A19 | `appBgShift` (tema), `appLinkHover` |
| **Menu mobile** | Tela cheia com reveal de linhas e cruz girando | A26, A4 | `MobileMenuComponent` |
| **Hero** | Foto em **moldura de espelho** abrindo de linha fina até oval/arco + espelhamento que se desfaz. Título com letras/linhas (A3/A4). Zoom-out da foto, de `1.15` para `1`, ao fim da intro. Parallax em camadas ao rolar | A1 (escala), A3, A4, A8, A9 | **`appMirrorReveal`**, `appSplitText`, `appParallax` |
| **Manifesto "reflexo"** | Palavras acendendo de 15% a 100% (scrub). "reflexo" na cor de destaque com brilho | novo + A12 (scrub) | `appTextHighlight`, **`appMirrorShine`** |
| **Harmonização facial** | Lista com nomes grandes. O hover troca a imagem com polígono diagonal + scale | A7, A18 | `appImageMask`, `appSplitText`, **`appMirrorShine`** (na troca) |
| **Preenchimento labial** | Foto grande com parallax forte + texto sobreposto com reveal de linhas | A9, A4, A6 | `appParallax`, `appReveal` |
| **Marquee** | Tipografia gigante. Velocidade e sentido seguem o scroll (lógica de A21 aplicada a `x`). Pausa no hover | A21 (adaptado) | `appMarquee` |
| **Resultados** | Galeria horizontal em pin (desktop), card central maior, linhas do título em sentidos opostos, cursor "Veja". No celular, scroll-snap | A10, A11, A27 (cursor) | `appHorizontalScroll`, `appCursor`, `before-after-reveal` + **`appMirrorShine`** na linha |
| **Sobre a Laila** | Retrato em moldura de espelho + parallax. Linhas finas desenhando. Texto em linhas | A6, A9, A4 | **`appMirrorReveal`**, `appParallax`, `appReveal` |
| **A jornada** | Pin curto (≤ 150vh). Números 01–04 em contorno se preenchendo + linha de progresso | A22 (progresso), A12 | `appPinSection` |
| **Novo espaço** | Revelação de arco com polígonos (metades se abrindo) sobre a foto/tipografia do edifício + escala em scrub | A13, A12 | `appImageMask`, `appMirrorReveal` (variante arco) |
| **FAQ** | Acordeão com altura animada e linhas revelando | A24, A4 | `FaqComponent` (`<details>`/botões acessíveis) |
| **CTA final** | Título letra a letra + botão magnético com preenchimento | A2/A3, A17, A20 | `appSplitText`, `appMagnetic` |
| **Todos os botões** | Magnético (desktop) + preenchimento animado no hover | A17, A20 | `appMagnetic` |
| **Global** | Smooth scroll (desktop). Reveals de entrada (`top 85%`, `once`) | Lenis, A4–A6 | `ScrollAnimationService`, `appReveal` |

### Onde entram as diretivas da marca
- **`appMirrorReveal`**: hero (foto da Laila), seção "Sobre" e, na variante arco, "Novo espaço".
- **`appMirrorShine`**: intro (logo), palavra "reflexo" no manifesto, troca de imagem da lista de harmonização, linha do antes e depois, hover dos cards de resultado. Uma vez ao entrar e no hover, nunca em loop.

## 6. Ajustes obrigatórios em relação ao clone

| Clone | Laila Thomé Clinic |
| --- | --- |
| Intro de ~4s, com scroll travado | ≤ 1s, sem travar o scroll, só na 1ª visita da sessão. O conteúdo do hero já vem no HTML do SSR |
| Reveal em `top bottom` com `delayReveal .3` | `start: "top 85%"`, `once: true`, atraso ≤ 0.15s |
| Duração 1.2s | 0.5–0.9s (`expo.out`/`power4.out` ou o `Out` do clone) |
| Lenis também no toque | Lenis só no desktop. Nativo no celular |
| Snap entre seções | Não usar (atrapalha a leitura e o INP) |
| Sem `prefers-reduced-motion` | Tudo visível e estático, com fades curtos |
| Estado inicial escondido via CSS do Webflow | Estado escondido só depois da classe `.js-anim` (conteúdo visível sem JS) |
| Fontes Typekit (ambroise, sloop-script, Maison Neue) | Fontes livres e locais (proposta: Bodoni Moda ou Cormorant Garamond + Jost) |
| Eyebrows ("THE CONCEPT") | Proibido. O título abre a seção |
| Barba, Lottie, Swiper, Webflow | Fora |
| Arcos com flores (identidade do ERA) | Moldura de **espelho** oval/arco, sem flores, sem o layout do ERA |
