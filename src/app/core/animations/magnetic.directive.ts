import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Botão magnético (port de initMagneticEffect do clone). Só desktop com mouse e sem reduced-motion.
 * Volta ao lugar com elastic.out (como no clone). Nenhum scale permanente.
 */
@Directive({ selector: '[appMagnetic]' })
export class MagneticDirective {
  /** Força em px no deslocamento máximo. */
  readonly appMagnetic = input(14, { transform: (v: unknown) => numberAttribute(v, 14) });

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.isDesktop) return;
      anim.animate(el, destroyRef, ({ gsap }) => {
        const strength = this.appMagnetic();
        const xTo = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power4.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power4.out' });
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * strength * 2);
          yTo(((e.clientY - r.top) / r.height - 0.5) * strength * 2);
        };
        const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1.2, ease: 'elastic.out(1, 0.35)', overwrite: true });
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });
    });
  }
}
