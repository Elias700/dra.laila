import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FAQ } from '../../core/data/site-content';
import { RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Dúvidas frequentes. Acordeão nativo (<details>/<summary>): acessível por teclado e leitor de tela,
 * e as respostas ficam no HTML mesmo fechadas (SEO). Schema FAQPage gerado pelo SeoService.
 * TODO: revisão da Laila em todas as respostas (core/data/site-content.ts → FAQ).
 */
@Component({
  selector: 'app-faq',
  imports: [RevealDirective, SplitTextDirective, WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="duvidas" class="faq theme-light section" data-theme="light" aria-labelledby="faq-title">
      <div class="container faq__grid">
        <div class="faq__aside">
          <h2 id="faq-title" class="t-h2" appSplitText>Dúvidas <em class="t-accent">frequentes</em></h2>
          <p class="t-muted" appReveal>Não encontrou a sua? Pergunte direto para a Laila.</p>
          <div appReveal><app-whatsapp-button location="faq" label="Tirar uma dúvida" variant="outline-dark" size="sm" /></div>
        </div>

        <div class="faq__list" appReveal [appRevealChildren]="true">
          @for (item of faq; track item.q; let i = $index) {
            <details class="faq__item" [attr.name]="'faq'">
              <summary class="faq__q">
                <span>{{ item.q }}</span>
                <span class="faq__icon" aria-hidden="true"></span>
              </summary>
              <div class="faq__a">
                <p>{{ item.a }}</p>
              </div>
            </details>
          }
        </div>
      </div>
    </section>
  `,
  styleUrl: './faq.scss',
})
export class Faq {
  protected readonly faq = FAQ;
}
