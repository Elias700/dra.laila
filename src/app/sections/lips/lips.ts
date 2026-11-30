import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { PUBLISHED_CASES } from '../../core/data/cases';
import {
  MirrorRevealDirective,
  MirrorShineDirective,
  RevealDirective,
  ScrollAnimationService,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { BeforeAfterReveal } from '../../shared/before-after-reveal/before-after-reveal';

/**
 * Preenchimento labial (layout editorial).
 * Lado A: espelho oval que se abre (appMirrorReveal) com brilho; dentro, uma ilustração ORIGINAL em linha fina
 * de lábios que se desenha com a rolagem (stroke-dashoffset, scrub). Sem foto de lábios autorizada até agora.
 * Se houver um caso de lábios publicado (consentConfirmed), ele substitui a ilustração (before-after-reveal).
 * Lado B: texto informativo (nome genérico, sem promessa nem preço), 4 pontos-chave em stagger com flutuação
 * lenta (só sem prefers-reduced-motion) e CTA de WhatsApp com a mensagem "lips".
 * Sem JS ou com reduced-motion: a ilustração aparece completa e nada flutua.
 */
@Component({
  selector: 'app-lips',
  imports: [WhatsappButton, BeforeAfterReveal, MirrorRevealDirective, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lips.html',
  styleUrl: './lips.scss',
})
export class Lips {
  protected readonly lipsCase = PUBLISHED_CASES.find((c) => /labial|lábio/i.test(c.procedure));
  protected readonly points = [
    { icon: 'contour', title: 'Contorno', text: 'Definição suave da borda, respeitando o desenho natural da sua boca.' },
    { icon: 'drop', title: 'Hidratação', text: 'O ácido hialurônico atrai água e pode melhorar o viço dos lábios.' },
    { icon: 'balance', title: 'Volume proporcional', text: 'Quando indicado, em harmonia com o restante do rosto.' },
    { icon: 'plan', title: 'Planejamento individual', text: 'Técnica e quantidade pensadas para você, na avaliação.' },
  ] as const;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(host, destroyRef, ({ gsap }) => {
        const strokes = host.querySelectorAll<SVGPathElement>('.lips__stroke');
        if (!strokes.length) return;
        // desenho do contorno acompanhando a rolagem (pathLength=1 => dasharray 1)
        gsap.fromTo(
          strokes,
          { strokeDasharray: 1, strokeDashoffset: 1 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: { trigger: host.querySelector('.lips__visual'), start: 'top 80%', end: 'center 55%', scrub: 0.6 },
          },
        );
      });
    });
  }
}
