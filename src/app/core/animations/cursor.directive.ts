import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Cursor personalizado (ex.: "Veja") que segue o mouse sobre o elemento, com atraso suave
 * (inspirado no initFloatingTips do clone). Só desktop com mouse. Decorativo (aria-hidden).
 */
@Directive({ selector: '[appCursor]' })
export class CursorDirective {
  readonly appCursor = input('Veja');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.isDesktop) return;
      anim.animate(el, destroyRef, ({ gsap }) => {
        const dot = document.createElement('div');
        dot.className = 'cursor-label';
        dot.setAttribute('aria-hidden', 'true');
        dot.textContent = this.appCursor();
        document.body.appendChild(dot);
        gsap.set(dot, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
        const xTo = gsap.quickTo(dot, 'x', { duration: 0.5, ease: 'power3' });
        const yTo = gsap.quickTo(dot, 'y', { duration: 0.5, ease: 'power3' });

        const move = (e: PointerEvent) => {
          xTo(e.clientX);
          yTo(e.clientY);
        };
        const enter = (e: PointerEvent) => {
          gsap.set(dot, { x: e.clientX, y: e.clientY });
          gsap.to(dot, { scale: 1, opacity: 1, duration: 0.45, ease: 'out', overwrite: 'auto' });
        };
        const leave = () => gsap.to(dot, { scale: 0, opacity: 0, duration: 0.35, ease: 'in', overwrite: 'auto' });

        el.addEventListener('pointermove', move);
        el.addEventListener('pointerenter', enter);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerenter', enter);
          el.removeEventListener('pointerleave', leave);
          dot.remove();
        };
      });
    });
  }
}
