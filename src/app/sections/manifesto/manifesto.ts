import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective, TextHighlightDirective } from '../../core/animations';

/** Manifesto "reflexo": a assinatura em tipografia gigante, com as palavras acendendo no scroll. */
@Component({
  selector: 'app-manifesto',
  imports: [TextHighlightDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="manifesto theme-blush section" data-theme="light" aria-labelledby="manifesto-title">
      <div class="container manifesto__inner">
        <h2 id="manifesto-title" class="manifesto__quote t-giant" appTextHighlight>
          Resgato a conexão entre a mulher e o seu <span class="text-shine">reflexo</span>.
        </h2>

        <div class="manifesto__body" appReveal>
          <span class="gold-rule" aria-hidden="true"></span>
          <p class="t-lead">
            Autoestima não nasce de um padrão. Nasce de se reconhecer no espelho. Cada mulher tem traços, história e
            expressões que são só dela, e o meu trabalho começa por respeitar tudo isso: escutar, observar o rosto como
            um todo e propor apenas o que faz sentido para você.
          </p>
          <p class="manifesto__sign">Laila Thomé</p>
        </div>
      </div>
    </section>
  `,
  styleUrl: './manifesto.scss',
})
export class Manifesto {}
