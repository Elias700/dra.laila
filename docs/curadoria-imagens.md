# Curadoria das imagens de `public/` — Fase 0

Cada imagem foi aberta e analisada visualmente. Nenhuma decisão foi tomada pelo nome do arquivo.

## 1. Inventário

| Arquivo | Dimensões · formato | O que mostra | Enquadramento | Qualidade | Melhor uso no site |
| --- | --- | --- | --- | --- | --- |
| `Logo Dourado Laila Thomé Clinic.png` | 1774×887 · PNG com transparência · 817 KB | Monograma **LT** entrelaçado dentro de um círculo fino, sobre "LAILA THOMÉ" e "CLINIC" entre duas linhas. Dourado metálico em relevo (3D) | Horizontal, símbolo centralizado em cima | Boa resolução. **Atenção:** na pré-visualização aparece um halo avermelhado em volta das letras, provável resto de remoção de fundo (pixels semitransparentes). Pode aparecer como contorno sobre fundos claros. Conferir em Fase 1 | Intro, header (versão reduzida), footer, CTA final, favicon (só o monograma) |
| `Retrato Profissional em Clínica Estética.png` | 1122×1402 · PNG · 1,9 MB | **Laila** sentada à mesa, sorrindo, com blusa preta. Ao fundo, letreiro dourado "Laila Thomé **Estética Avançada**", luz quente de LED, flores, porta-retratos e notebook | Meio corpo, vertical, olhar para a câmera | Boa: nítida, bem iluminada, expressão acolhedora. O fundo tem itens de escritório (notebook, porta-retratos, canetas) e o letreiro com o **nome antigo** da marca | **Hero** (recorte no busto, dentro da moldura oval/arco, cortando letreiro e notebook) ou **Sobre**. É a única foto real de rosto próximo |
| `snapinsta-1795971405915.jpg` | 4096×3260 · JPEG · 790 KB | **Laila** em pé, com conjunto amarelo de bolinhas, apoiada num balcão de mármore. Ao fundo, letreiro circular iluminado "LT · Laila Thomé Clinic · Harmonização facial · Corporal · Longevidade · *ciência, estética e alma*", nichos com esculturas, luminária de globos e balões de inauguração | Corpo inteiro (até a coxa), horizontal, ambiente amplo | Muito boa resolução. Luz clara, espaço bonito (mármore e dourado). Os balões e o ar-condicionado aparente deixam a cena com cara de evento. Veio do Instagram (`snapinsta`), então é preciso confirmar o direito de uso. O letreiro cita **corporal** e **longevidade**, serviços não confirmados | **Novo espaço** (se for o Ed. Wall Street). Recortes de detalhe (letreiro, mármore, nichos) servem para a composição editorial que substitui os resultados enquanto não houver casos autorizados |
| `Retrato Profissional de Mulher com Ondas Glossy.png` | 1254×1254 · PNG com transparência · 2,1 MB | Mulher de cabelo ondulado com reflexos, gola alta preta, argolas douradas, fundo removido | Close (ombros para cima), quadrado | Tecnicamente excelente, mas pele uniforme demais e recorte perfeito. **Aparência de retrato gerado ou retocado por IA** | **Não usar até confirmar** (ver §3) |
| `Retrato Confiante com Joias Douradas.png` | 1086×1448 · PNG com transparência · 2,1 MB | **A mesma mulher** do arquivo acima, de braços cruzados, gola alta preta, bracelete e argolas douradas, fundo removido | Meio corpo, vertical | Igual ao anterior: aparência de IA | **Não usar até confirmar** (ver §3) |
| `Retrato Elegante com Blazer Branco.png` | 1254×1254 · PNG com transparência · 1,4 MB | Mulher de cabelo curto com mechas, blazer branco, mão no queixo, joias douradas, fundo removido | Meio corpo, quadrado | Excelente tecnicamente. Bordas do recorte com resíduos. Mesma aparência de IA | **Não usar até confirmar** (ver §3) |
| `exemplo1.png` | 1536×1024 · PNG · 2,5 MB | Composição antes/depois: **homem**, perfil 3/4 | Ver §2 | Ver §2 | Resultados (bloqueado) |
| `exemplo2.png` | 1536×1024 · PNG · 2,7 MB | Composição antes/depois: mulher, perfil 3/4 | Ver §2 | Ver §2 | Resultados (bloqueado) |
| `exemplo3.png` | 1536×1024 · PNG · 2,4 MB | Composição antes/depois: mulher, frontal | Ver §2 | Ver §2 | Resultados (bloqueado) |

## 2. Antes e depois

As três imagens seguem o **mesmo formato**: uma composição única de 1536×1024 com o ANTES à esquerda e o DEPOIS à direita, separados por uma faixa branca vertical fina no centro (~10px, perto de x ≈ 765). **Não há rótulos "antes/depois" gravados**, então o recorte pode ser limpo.

| Caso | O que parece mostrar | Alinhamento | Observações |
| --- | --- | --- | --- |
| `exemplo1` | Homem, 3/4. Contorno de **mandíbula e mento** mais definido | Razoável: cabeça na mesma posição, mas o rosto do "depois" parece um pouco maior e girado | **A barba está visivelmente mais cheia e o cabelo com mais volume no depois.** Nenhum procedimento facial explica isso: indica imagem editada ou gerada. O público do site é feminino |
| `exemplo2` | Mulher, 3/4. **Mandíbula/papada** mais definida, lábios levemente mais volumosos | Bom: rosto, orelha e brinco no mesmo lugar | Pele mais lisa e brilhante, cabelo mais volumoso e iluminação diferente no depois. Pode ser tratamento de imagem |
| `exemplo3` | Mulher, frontal. **Olheiras**, sulco nasogeniano e **textura da pele** | Muito bom: olhos, nariz e boca quase sobrepostos | A pele do depois está uniformizada (poros e manchas somem), o que sugere filtro ou retoque. Olheiras e qualidade da pele não estão entre os serviços confirmados |

**Conclusão:** nenhuma das três mostra claramente **preenchimento labial** isolado, e as diferenças de pele, cabelo e barba indicam edição ou IA. O CFO (Res. 196/2019) e o AGENTS.md (§6) proíbem imagens editadas. **Até a confirmação por escrito, os 3 casos ficam com `consentConfirmed: false`** e a seção Resultados mostra a composição editorial no lugar.

### Recorte proposto (Fase 1, sem sobrescrever os originais)
1. Detectar com script (sharp) a coluna exata da faixa branca central.
2. Recortar as duas metades com **a mesma largura** (≈ 760×1024 cada), descartando a faixa branca e 2–4px de margem para não sobrar borda.
3. Conferir o alinhamento pelos olhos e, se preciso, aplicar um deslocamento igual nos dois lados, **sem redimensionar só um deles**.
4. Gerar `exemploN-antes.webp` e `exemploN-depois.webp` (+ AVIF) em `public/cases/`, com as mesmas dimensões por par.

## 3. Alerta sobre os três "Retratos" com fundo removido

`Ondas Glossy`, `Joias Douradas` e `Blazer Branco` têm nomes típicos de ferramentas de geração de imagem e aparência de IA (pele sem textura, joias e cabelo perfeitos, fundo recortado). **Não consigo confirmar se retratam a Laila.** Os dois primeiros são da mesma pessoa, com traços diferentes da Laila nas fotos reais. O do blazer lembra a Laila da foto da recepção, mas é muito diferente da foto da mesa.

Num site de harmonização facial, mostrar o rosto da profissional alterado por IA, ou uma modelo como se fosse ela, é enganoso para a paciente e pode ferir as normas de publicidade do CFO e do Cofen. **Proposta:** usar apenas as fotos reais até você confirmar a origem.

## 4. Distribuição FINAL (implementada na Fase 2)

Arquivos gerados por `npm run images` (`scripts/process-images.mjs`) em `public/img/`, em WebP e em várias larguras. Os originais ficam intactos.

| Seção | Imagem (arquivo gerado) | Origem | Observação |
| --- | --- | --- | --- |
| Intro, header, rodapé | `logo-320/640.webp`, `monograma-160.webp` | Logo | Logo limpa (pixels de alfa ~0 zerados) |
| **Hero** | `laila-hero-{432,480,648,866}.webp` | Foto da mesa | Busto em arco de espelho; corta o letreiro antigo e o notebook. Única com `priority` (LCP) |
| Manifesto | — | — | Só tipografia |
| Harmonização (lista interativa) | `espaco-letreiro`, `espaco-recepcao`, `espaco-marmore` (ajustes v2: recortes 4:5) | `snapinsta` | Recortes no formato exato da moldura, com a composição inteira (sem zoom nem corte) |
| Preenchimento labial | — (ilustração SVG original em linha fina) | — | **Falta foto de lábios** (ver §5). O contorno de lábios se desenha com a rolagem dentro do espelho oval |
| Resultados (sem casos autorizados) | `espaco-nicho-escultura` (nichos inteiros), `detalhe-flores` (arranjo com o vaso) | `snapinsta`, foto da mesa | aspect-ratio = proporção real do recorte; larguras máximas pequenas (originais de baixa resolução) |
| Resultados (com autorização) | `cases/exemploN-{antes,depois}-*.webp` | `exemplo1–3` | Bloqueados (`consentConfirmed: false`) |
| Sobre | `laila-retrato-{480,800,1100}.webp` + detalhe `espaco-letreiro-480` | `Retrato Elegante com Blazer Branco.png` | Ajustes v2: o usuário confirmou que o retrato é a Laila. 4:5 com folga transparente no topo, sobre fundo blush |
| Novo espaço | `espaco-predio-{480,676}.webp` | `public/img/local-da-clinica.jpeg` | Fachada do Wall Street Empresarial, inteira. Original de só 676×747 e com aparência de filtro/pintura: pedir foto real em alta |
| CTA final | `laila-hero` (recorte oval menor) | Foto da mesa | Retoma o hero, como pede o prompt |
| Compartilhamento | `og-image.jpg` 1200×630 | Logo + foto da mesa | — |

Os três retratos com fundo recortado **não foram usados** (ver §3).

## 5. Fotos para pedir à cliente

| Prioridade | Foto | Especificação |
| --- | --- | --- |
| **1** | **Retrato de hero da Laila** | Close ou meio corpo, fundo neutro e limpo (parede clara ou mármore do novo espaço), luz natural ou de estúdio suave, roupa sóbria (preto, branco ou off-white). **Vertical 4:5, ≥ 2400px na maior dimensão**, sem filtro de pele. Uma com olhar para a câmera e outra olhando para um espelho (para o conceito "reflexo") |
| **2** | **Novo espaço no Ed. Wall Street** | Fachada ou lobby do edifício, recepção sem balões, sala de atendimento (sem agulhas nem procedimento em andamento), detalhes (letreiro, mármore, espelho). Horizontais e verticais, ≥ 2400px |
| **3** | **Segunda foto da Laila para o "Sobre"** | Em atendimento: conversando com uma paciente, avaliando diante do espelho ou com prancheta. Sem seringa e sem procedimento |
| **4** | **Lábios** | Detalhe editorial de lábios naturais (pode ser da própria Laila ou de modelo com autorização de uso de imagem, **sem ser apresentado como resultado**) |
| **5** | **Casos reais de antes e depois** | Da própria Laila, com termo de autorização por escrito, **sem edição, filtro ou IA**, mesma luz, posição e distância nas duas fotos. Pelo menos 1 caso de preenchimento labial e 1 de harmonização facial |
| **6** | **Logo em SVG** (ou PDF/AI vetorial) | Versão chapada (uma cor) do monograma LT para o favicon e o header |

## 6. Logo e favicon

- **Arquivo:** um único PNG 1774×887 com transparência. **Não há SVG nem símbolo separado.**
- **Símbolo:** o monograma LT no círculo ocupa o topo central (aprox. x 600–1150, y 20–580) e pode ser recortado isoladamente.
- **Geração (Fase 1):**
  1. Recortar o monograma num quadrado com margem.
  2. `apple-touch-icon.png` 180×180, `icon-192.png`, `icon-512.png` e `icon-maskable-512.png` (área segura de 80%) com o monograma dourado **sobre o fundo escuro da paleta** (o dourado some em fundo branco).
  3. `favicon.ico` com 16, 32 e 48px.
  4. `site.webmanifest` + links com `?v=1`.
- **Limitação:** o relevo 3D e o círculo fino viram uma mancha em 16–32px. Sem redesenhar a logo, o ideal é receber a **versão vetorial chapada**. Com ela, gero também o `favicon.svg` com variação para modo escuro.
- O halo avermelhado precisa ser limpo (remover pixels de alfa baixo) antes de gerar os ícones.
