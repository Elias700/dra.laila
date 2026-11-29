import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { JOURNEY } from '../../core/data/site-content';
import { DESKTOP_QUERY, RevealDirective, ScrollAnimationService, SplitTextDirective } from '../../core/animations';

/**
 * A jornada: números grandes em contorno que se preenchem (01–04) + linha de progresso.
 * Desktop: pin curto (≤ 130% da tela) com scrub. Celular: cada passo preenche ao entrar (sem pin).
 * Sem JS / reduced-motion: números já preenchidos, tudo visível.
 */
@Component({
  selector: 'app-journey',
  imports: [RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './journey.html',
  styleUrl: './journey.scss',
})
export class Journey {
  protected readonly steps = JOURNEY;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(host, destroyRef, ({ gsap }) => {
        const section = host.querySelector<HTMLElement>('.journey')!;
        const fills = gsap.utils.toArray<HTMLElement>('.journey__fill');
        const items = gsap.utils.toArray<HTMLElement>('.journey__step');
        const bar = host.querySelector<HTMLElement>('.journey__bar-fill');
        section.classList.add('is-animated');

        const mm = gsap.matchMedia();
        mm.add(DESKTOP_QUERY, () => {
          const tl = gsap.timeline({
            scrollTrigger: { trigger: section, start: 'top top', end: '+=130%', pin: true, scrub: 0.5 },
          });
          if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: items.length }, 0);
          items.forEach((item, i) => {
            tl.fromTo(fills[i], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 1 }, i);
            tl.fromTo(item, { opacity: 0.35 }, { opacity: 1, duration: 0.4 }, i);
          });
        });
        mm.add('not ' + DESKTOP_QUERY, () => {
          items.forEach((item, i) => {
            gsap.fromTo(
              fills[i],
              { clipPath: 'inset(100% 0% 0% 0%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'out', scrollTrigger: { trigger: item, start: 'top 80%', once: true } },
            );
          });
          if (bar) gsap.fromTo(bar, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top 60%', end: 'bottom 70%', scrub: true } });
        });
        return () => {
          mm.revert();
          section.classList.remove('is-animated');
        };
      });
    });
  }
}
