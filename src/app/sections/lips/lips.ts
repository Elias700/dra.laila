import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PUBLISHED_CASES } from '../../core/data/cases';
import { MirrorShineDirective, ParallaxDirective, RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { BeforeAfterReveal } from '../../shared/before-after-reveal/before-after-reveal';

/**
 * Preenchimento labial: composição própria — um "espelho" em CSS (arco rosé com contorno dourado e brilho,
 * com parallax) e o título gigante sobreposto. Sem foto de lábios até a clínica enviar uma (ver docs).
 * Se houver um caso de lábios publicado (com consentimento), ele aparece ao lado.
 */
@Component({
  selector: 'app-lips',
  imports: [WhatsappButton, BeforeAfterReveal, ParallaxDirective, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lips.html',
  styleUrl: './lips.scss',
})
export class Lips {
  protected readonly lipsCase = PUBLISHED_CASES.find((c) => /labial|lábio/i.test(c.procedure));
  protected readonly points = [
    { title: 'Contorno', text: 'Definição suave da borda dos lábios, respeitando o desenho natural da sua boca.' },
    { title: 'Hidratação', text: 'O ácido hialurônico atrai água e pode melhorar a hidratação e o viço dos lábios.' },
    { title: 'Volume proporcional', text: 'Quando indicado, volume em harmonia com o restante do rosto. Sem exagero.' },
  ];
}
