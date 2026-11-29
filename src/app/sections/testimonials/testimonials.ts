import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TESTIMONIALS } from '../../core/data/testimonials';
import { RevealDirective } from '../../core/animations';

/** Depoimentos: só renderiza com TESTIMONIALS.enabled e textos reais. Sem estrelas/notas. */
@Component({
  selector: 'app-testimonials',
  imports: [RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (data.enabled && data.items.length) {
      <section class="testi theme-nude section" data-theme="light" aria-labelledby="testi-title">
        <div class="container">
          <h2 id="testi-title" class="t-h2">Palavras de quem se <em class="t-accent">reencontrou</em></h2>
          <ul class="testi__list" role="list" appReveal [appRevealChildren]="true">
            @for (t of data.items; track t.text) {
              <li>
                <blockquote>
                  <p>“{{ t.text }}”</p>
                  <footer>{{ t.author }}</footer>
                </blockquote>
              </li>
            }
          </ul>
        </div>
      </section>
    }
  `,
  styles: `
    .testi__list { display: grid; gap: 24px; margin-top: var(--space-l); }
    @media (min-width: 768px) { .testi__list { grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); } }
    blockquote { margin: 0; display: grid; gap: 16px; padding: 28px; background: var(--c-pearl); border-top: 1px solid var(--c-gold); }
    blockquote p { font-family: var(--f-serif); font-size: 1.5rem; line-height: 1.3; }
    footer { font-weight: 500; color: var(--c-rose-ink); }
  `,
})
export class Testimonials {
  protected readonly data = TESTIMONIALS;
}
