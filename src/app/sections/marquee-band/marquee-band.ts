import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MarqueeDirective } from '../../core/animations';

/** Faixa em tipografia gigante reagindo à velocidade do scroll. Decorativa (o texto está no HTML para leitores). */
@Component({
  selector: 'app-marquee-band',
  imports: [MarqueeDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="band theme-dark" data-theme="dark" appMarquee="36">
      <p class="sr-only">{{ words.join(', ') }}</p>
      <div class="band__track" data-marquee-track aria-hidden="true">
        @for (copy of [0, 1]; track copy) {
          <div class="band__group">
            @for (w of words; track w; let odd = $odd) {
              <span class="band__word" [class.is-italic]="odd">{{ w }}</span>
              <span class="band__dot"></span>
            }
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './marquee-band.scss',
})
export class MarqueeBand {
  protected readonly words = ['Harmonização facial', 'Preenchimento labial', 'Naturalidade', 'Autoestima'];
}
