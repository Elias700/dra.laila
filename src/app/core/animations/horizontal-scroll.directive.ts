import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { DESKTOP_QUERY, ScrollAnimationService } from './scroll-animation.service';

/**
 * Galeria horizontal em pin (port da seção de scroll horizontal do clone).
 * Só no desktop. Pin curto: no máximo 150% da altura da tela.
 * O card mais próximo do centro fica maior (escala 0.88 → 1) e recebe .is-center.
 * Estrutura: host (seção) > [data-hscroll-track] > [data-hscroll-card]*
 */
@Directive({ selector: '[appHorizontalScroll]' })
export class HorizontalScrollDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap }) => {
        const mm = gsap.matchMedia();
        mm.add(DESKTOP_QUERY, () => {
          const track = el.querySelector<HTMLElement>('[data-hscroll-track]');
          if (!track) return;
          const cards = Array.from(track.querySelectorAll<HTMLElement>('[data-hscroll-card]'));
          const distance = () => Math.max(0, track.scrollWidth - el.clientWidth);
          if (distance() < 40) return;

          const focusCards = () => {
            const mid = innerWidth / 2;
            for (const c of cards) {
              const r = c.getBoundingClientRect();
              const d = Math.min(1, Math.abs(r.left + r.width / 2 - mid) / (innerWidth * 0.6));
              gsap.set(c, { scale: 1 - d * 0.12 });
              c.classList.toggle('is-center', d < 0.2);
            }
          };

          gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top top',
              end: () => `+=${Math.min(distance(), innerHeight * 1.5)}`,
              pin: true,
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: focusCards,
              onRefresh: focusCards,
            },
          });
          focusCards();
        });
        return () => mm.revert();
      });
    });
  }
}
