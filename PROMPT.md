# PROMPT.md — Landing page Laila Thomé Clinic

Você vai construir a landing page da **Laila Thomé Clinic**, clínica de harmonização facial de Laila Thomé (enfermeira, COREN-BA 427.828, e cirurgiã-dentista, CRO-BA 030145) em Salvador, neste projeto Angular + TypeScript.

A cliente precisa se encantar à primeira vista. O site deve ter nível de marca de luxo: fotografia forte, tipografia protagonista, paleta viva e sofisticada e animações marcantes. Não entregue um site simples: nada de paleta marrom/bege apagada, eyebrows acima dos títulos, seções vazias ou fotos no lugar errado.

Antes de tudo, leia o `AGENTS.md` da raiz e siga todas as regras dele. **Se algo deste prompt contradizer o AGENTS.md, o AGENTS.md vence.** Na dúvida sobre dados reais, pergunte em vez de inventar. Pare nos pontos marcados com ⏸.

## Contexto

- **Clínica:** Laila Thomé Clinic.
- **Assinatura:** "Resgato a conexão entre a mulher e o seu reflexo."
- **Conceito visual:** o reflexo, o espelho (molduras de espelho, brilho de espelho, revelações espelhadas). Veja o AGENTS.md, seções 1 e 4.
- **Serviços:** harmonização facial e preenchimento labial.
- **Endereço (novo espaço):** Av. Luís Viana Filho, 6462 — Ed. Wall Street — Paralela, Salvador – BA, 41730-101.
- **Antes e depois:** `public/exemplo1.png` a `public/exemplo3.png`.
- **Favicon:** a partir da logo que está em `public/`.
- **Conversão:** agendar avaliação pelo WhatsApp (funciona mesmo sem número).
- **Referência de movimento:** `src/clone`. Aproveite os efeitos mais impactantes do clone, só o comportamento de movimento, nunca textos, imagens ou identidade.

## Como trabalhar

Siga as fases em ordem, com uma lista de tarefas. Ao fim de cada fase, rode `npm run build` e corrija os erros antes de seguir.

## Fase 0 — Análise, curadoria e perguntas (não escreva código do app ainda)

**Clone:**
- explore `src/clone` por completo (HTML, CSS, JS e bundles) e identifique as bibliotecas de animação e as versões;
- faça o inventário de cada animação (gatilho, duração, easing, stagger e comportamento no mobile);
- salve em `docs/clone-analysis.md` a tabela que mapeia cada animação para uma seção do novo site (lista da Fase 2) e para a diretiva Angular correspondente, incluindo onde entram `appMirrorReveal` e `appMirrorShine`.

**Curadoria das imagens:** abra e veja cada imagem de `public/` (não decida pelo nome) e monte `docs/curadoria-imagens.md` com: arquivo · o que mostra · enquadramento · qualidade · melhor uso no site.
- O hero precisa de uma foto forte e próxima da Laila (close ou meio corpo, bem iluminada).
- Evite repetir o mesmo tipo de foto em seções vizinhas.
- Se faltar uma foto essencial, diga exatamente qual foto pedir à cliente.

**Antes e depois:** abra `exemplo1.png`, `exemplo2.png` e `exemplo3.png` e diga o formato de cada uma (composição lado a lado? só uma foto?), o procedimento que parecem mostrar e se o alinhamento antes/depois está bom. Proponha o recorte em `-antes`/`-depois` (AGENTS.md, seção 6).

**Logo e favicon:** localize a logo em `public/` (formato, se tem símbolo separado, se há SVG) e diga como vai gerar o favicon.

**Paletas:** crie `docs/paletas.html` (fora do bundle) com 3 opções de paleta derivadas da logo (ponto de partida no AGENTS.md, seção 5), cada uma aplicada num mini-mockup do hero + um card + um botão, usando a foto real escolhida para o hero e a logo. Mostre os HEX e o contraste de cada combinação.

⏸ **Pare e me mostre** o resumo da análise, a curadoria de imagens, a análise dos antes e depois e a página de paletas, com estas perguntas:

1. Qual paleta eu prefiro?
2. As imagens exemplo1–3 são casos reais da própria Laila, com autorização por escrito das pacientes e sem edição/filtro/IA? Que procedimento cada uma mostra?
3. Quais outros procedimentos ela realiza, além de harmonização facial e preenchimento labial?
4. Ela tem especialidade registrada (ex.: Harmonização Orofacial no CRO)? Qual registro?
5. WhatsApp, Instagram, horário, CNPJ e responsável técnica da clínica.
6. Formação e trajetória da Laila (o que pode ser dito).
7. Há depoimentos reais?
8. Já existe domínio?

## Fase 1 — Base do projeto

- Instale e configure o SSR/prerender (`ng add @angular/ssr`, se faltar) com prerender da rota `/`.
- Exclua `src/clone` do build e confirme que não está em assets/styles.
- Crie os design tokens com a paleta aprovada, a tipografia (serifada editorial grande + sans limpa, fontes locais com licença livre), os espaçamentos e tamanhos fluidos com `clamp()` e os easings.
- Crie os dados:
  - `site-content.ts`: clínica, registros, assinatura, endereço e serviços preenchidos; `WHATSAPP` com `number: ''`; `SITE.launched = false`;
  - `cases.ts`: os 3 casos, com `consentConfirmed` conforme a minha resposta;
  - `testimonials.ts`: `enabled: false`.
- Recorte os antes e depois (AGENTS.md, seção 6), sem sobrescrever os originais, e gere as versões WebP com o mesmo tamanho por par.
- Gere o favicon a partir da logo de `public/` (AGENTS.md, seção 5).
- Crie o `WhatsappService`, o `whatsapp-button` (SVG nítido) e o `whatsapp-fab` (AGENTS.md, seção 7).
- Configure o noindex pela flag `launched` e garanta que nenhum placeholder aparece na tela.
- Instale as libs de animação que o clone usa e crie `ScrollAnimationService` + as diretivas, incluindo `appMirrorReveal`, `appMirrorShine`, `appTextHighlight` e `appMagnetic` (AGENTS.md, seção 4).

## Fase 2 — Seções (cada uma com composição própria, sem eyebrows)

**Intro** (≤ 1s, uma vez por sessão): a logo aparece com o brilho de espelho e uma cortina se abre revelando o hero. Não atrasa o LCP.

**Header:**
- transparente sobre o hero, ganha fundo com blur ao rolar;
- logo (com aria-label), âncoras (Harmonização, Lábios, Resultados, Sobre, Novo espaço, Dúvidas) e o CTA "Agendar avaliação" (WhatsApp);
- menu mobile em tela cheia, elegante e acessível.

**Hero** (tela cheia, cinematográfico):
- foto forte da Laila dentro de uma moldura de espelho (oval/arco) com `appMirrorReveal`, sobre a base da paleta, com parallax em camadas ao rolar;
- título enorme com reveal por linha/letra. Proponha 2–3 opções e use a melhor, por exemplo "Naturalidade que reflete quem você é." Evite apelos comuns em publicidade estética, como "sua melhor versão", "rejuvenesça" e "resultado imediato";
- `<h1>` "Harmonização facial em Salvador" (pode ser o título visual ou ficar logo abaixo dele, sem eyebrow acima);
- CTA principal sólido (WhatsApp) e link secundário "Ver resultados";
- um selo elegante "Novo espaço · Ed. Wall Street, Paralela";
- no celular, tudo cabe em 100svh.

**Manifesto "reflexo":** fundo escuro da paleta; a assinatura "Resgato a conexão entre a mulher e o seu reflexo." em tipografia gigante, com as palavras acendendo no scroll e "reflexo" na cor de destaque com o brilho de espelho. Depois, um parágrafo curto sobre autoestima, naturalidade e respeito à individualidade de cada mulher (sem promessas).

**Harmonização facial:**
- o que é, a visão dela (avaliação global do rosto, planejamento individual, naturalidade) e para quem pode ser indicada, sempre com "a indicação é definida na avaliação";
- no desktop, lista interativa: os procedimentos confirmados em tipografia grande; o hover troca a imagem ao lado com máscara e brilho;
- nomes genéricos, nunca marcas. Estrutura pronta com TODO (oculto na tela) até eu confirmar os procedimentos.

**Preenchimento labial** (destaque próprio):
- composição diferente da seção anterior (ex.: foto grande com parallax + texto sobreposto);
- explicação informativa (ácido hialurônico, contorno, hidratação, volume natural e proporcional), sem promessa;
- o caso de antes e depois de lábios ao lado, se houver;
- CTA com a mensagem `lips`.

**Marquee:** faixa com tipografia gigante ("Harmonização facial · Preenchimento labial · Naturalidade · Autoestima ·") reagindo à velocidade do scroll.

**Resultados** (antes e depois, obrigatória):
- os 3 casos com o `before-after-reveal`: o ANTES por padrão; ao passar o mouse, a "linha de espelho" com brilho revela o DEPOIS; modo comparação com o cursor; toque, teclado e prefers-reduced-motion funcionando;
- no desktop, galeria horizontal em pin, com o card central maior e o cursor personalizado "Veja"; no celular, carrossel com swipe;
- cada card com o procedimento, a legenda informativa, a identificação profissional sobre a imagem e o CTA "Quero um resultado natural assim";
- título sugerido: "Resultados que refletem você", com o subtítulo "Passe o mouse para ver o depois. Resultados variam de pessoa para pessoa." (no celular: "Toque na imagem…");
- somente casos com `consentConfirmed: true`. Sem confirmação, a seção fica montada mas desativada, e eu sou avisado; nunca deixe a seção vazia na tela (troque por uma composição editorial com frase grande e fotos de detalhe enquanto isso).

**Sobre a Laila:**
- retrato com `appMirrorReveal` e parallax;
- a história e a filosofia ("resgatar a conexão entre a mulher e o seu reflexo");
- a dupla formação (enfermeira e cirurgiã-dentista) como diferencial de cuidado e segurança, sem exagero;
- formação e cursos (TODO, ocultos até eu confirmar);
- identificação completa com COREN e CRO.

**A jornada:** passo a passo em pin curto, com números grandes em contorno que se preenchem (01–04): avaliação e escuta → planejamento individual → procedimento com segurança → acompanhamento e retorno. Uma linha de progresso acompanha. Sem prazos inventados.

**Novo espaço (Ed. Wall Street):**
- seção de destaque anunciando o novo endereço, com fotos do espaço (se houver; senão, composição tipográfica elegante com o nome do edifício);
- endereço completo, mapa com carregamento lazy, botões "Como chegar" (Google Maps e Waze) e horário (oculto até eu informar).

**Depoimentos:** somente se `testimonials.enabled` for true, com textos reais.

**Dúvidas frequentes (FAQ):** 6 a 8 perguntas, em acordeão acessível, com as respostas no HTML mesmo fechadas e schema FAQPage. Exemplos:
- "Harmonização facial deixa o rosto artificial?"
- "Preenchimento labial dói?"
- "Quanto tempo dura o preenchimento labial?" (genérico: "varia de pessoa para pessoa")
- "Quem pode fazer harmonização facial?"
- "Como é a primeira avaliação?"
- "Onde fica a clínica?"

Respostas prudentes, sem promessas, terminando em "cada caso é avaliado individualmente". Marque com TODO: revisão da Laila.

**CTA final:** seção escura de impacto, retomando a assinatura e a foto da Laila, com botão grande de WhatsApp e o Instagram (se houver).

**Footer:**
- logo, assinatura e identificação (Laila Thomé — Enfermeira COREN-BA 427.828 · Cirurgiã-Dentista CRO-BA 030145);
- endereço completo, links rápidos, redes, WhatsApp, política de privacidade e ano dinâmico.

Botão flutuante de WhatsApp (AGENTS.md, seção 7) e página ou modal de Política de Privacidade (LGPD) com texto-base TODO.

## Fase 3 — SEO

Implemente a seção 8 do AGENTS.md:
- `SeoService`, title e description sugeridos, canonical, Open Graph e Twitter Card;
- JSON-LD no SSR: `MedicalClinic` com o endereço completo + `Person` com COREN e CRO + `MedicalProcedure` + `FAQPage` + `WebSite`, sem avaliações;
- noindex enquanto `launched = false`;
- `robots.txt` e sitemap sem domínio de exemplo;
- favicons e `site.webmanifest`.

## Fase 4 — Verificação

- Revise o texto contra o AGENTS.md (seção 6): COREN e CRO visíveis, sem marcas, preço, promessa ou "especialista" sem registro, e nenhuma frase clichê como "sua melhor versão".
- Confira que não há eyebrows acima de nenhum título e que nenhum "TODO" aparece na tela (busque no HTML pré-renderizado).
- Confira que nenhuma seção fica vazia com o JS desligado, com prefers-reduced-motion e num print de página inteira.
- Teste a seção de antes e depois com mouse, toque, teclado e leitor de tela, e o alinhamento de cada par.
- Teste todos os botões de WhatsApp:
  - sem número, abrem `https://wa.me/?text=...` com a mensagem certa;
  - com um número de teste, tudo muda junto; depois volte para `''`;
  - confira a nitidez em DPR 2 e 3.
- Teste a hero no celular (375×667, 390×844, 430×932, 360×800) e a responsividade de 320 a 2560px.
- Teste as animações: fluidez a 60 fps, entradas rápidas, pins curtos, nenhum vazamento e celular sem efeitos pesados.
- Confira o favicon (aba clara e escura, atalho do iPhone e manifest).
- Salve prints de página inteira (desktop 1440px e mobile 390px) em `docs/prints/`.
- Rode o Lighthouse (mobile): ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO.

## Entrega final

Me envie:
- os prints de página inteira (desktop e mobile);
- a paleta aplicada e a tabela de imagens por seção;
- as animações usadas por seção (e quais vieram do clone);
- o status dos 3 casos de antes e depois (recortados? alinhados? aguardando autorização?);
- onde trocar o número e as mensagens do WhatsApp e como lançar (`launched = true`, domínio no robots e no sitemap);
- a lista de TODOs: WhatsApp, Instagram, horário, CNPJ e responsável técnica, especialidade, outros procedimentos, formação, autorizações dos casos, depoimentos, domínio, endpoint do formulário e política de privacidade;
- as fotos que devo pedir à cliente para o site ficar ainda melhor (ex.: fotos do novo espaço no Ed. Wall Street);
- os números do Lighthouse;
- próximos passos (ex.: atualizar o Google Business Profile para o novo endereço, link do site na bio do Instagram).
