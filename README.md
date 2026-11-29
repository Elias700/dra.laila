# Laila Thomé Clinic — landing page

Landing page da clínica de harmonização facial de Laila Thomé (Salvador – BA). Angular 21 + SCSS, pré-renderizada como site estático, com animações de scroll (GSAP + Lenis).

- **Regras do projeto:** [AGENTS.md](AGENTS.md) · **Briefing:** [PROMPT.md](PROMPT.md)
- **Entrega, TODOs e como lançar:** [docs/entrega.md](docs/entrega.md)
- **Análise do clone:** [docs/clone-analysis.md](docs/clone-analysis.md) · **Imagens:** [docs/curadoria-imagens.md](docs/curadoria-imagens.md) · **Paletas:** [docs/paletas.html](docs/paletas.html)

```bash
npm install
npm start          # desenvolvimento: http://localhost:4200
npm run build      # site estático em dist/dra.laila/browser/
npm run preview    # serve o build em http://localhost:4300
npm run images     # regera as imagens otimizadas a partir de public/
```

Dados reais (WhatsApp, Instagram, horário, CNPJ…) ficam todos em `src/app/core/data/site-content.ts`.
