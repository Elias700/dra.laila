import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { MirrorRevealDirective, MirrorShineDirective, ScrollAnimationService } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Hero cinematográfico.
 * Opções de título avaliadas: "Naturalidade que reflete quem você é." (escolhida) ·
 * "Beleza que se reconhece no espelho." · "O seu reflexo, com mais de você."
 * Entrada: CSS (desde o 1º paint). Scroll: camadas em velocidades diferentes + zoom da moldura (port do
 * initTranistionFlow do clone) e o selo girando com o scroll (port do initLogo).
 */
@Component({
  selector: 'app-hero',
  imports: [NgOptimizedImage, WhatsappButton, MirrorRevealDirective, MirrorShineDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  private readonly anim = inject(ScrollAnimationService);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.anim.animate(host, destroyRef, ({ gsap }) => {
        const section = host.querySelector<HTMLElement>('.hero');
        if (!section) return;
        const st = { trigger: section, start: 'top top', end: 'bottom top', scrub: 0.5 };

        // selo gira com o scroll (para quando o scroll para — sem movimento automático)
        gsap.to('.hero__seal-ring', { rotation: 300, ease: 'none', scrollTrigger: { ...st, end: 'bottom+=60% top' } });

        if (!this.anim.isDesktop) return;
        // camadas: título sobe mais rápido que a moldura; moldura cresce de leve (zoom)
        gsap.to('.hero__copy', { yPercent: -18, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__visual', { yPercent: 10, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__mirror img', { scale: 1.12, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__glow', { opacity: 0, scale: 1.3, ease: 'none', scrollTrigger: st });
      });
    });
  }

  protected toResults(event: Event): void {
    event.preventDefault();
    this.anim.scrollToAnchor('resultados');
  }
}
