import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Revelação de imagem por máscara diagonal (port de animateSlide do clone):
 * clip-path em polígono + imagem interna de scale 1.12 → 1 (termina em scale(1): clearProps).
 */
@Directive({ selector: '[appImageMask]' })
export class ImageMaskDirective {
  readonly maskDelay = input(0);
  readonly appImageMask = input<'diagonal' | 'up' | ''>('diagonal');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap }) => {
        // Só escala o elemento marcado (não conflita com appParallax aplicado na <img>).
        const inner = el.querySelector<HTMLElement>('[data-mask-inner]');
        const from =
          this.appImageMask() === 'up'
            ? 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)'
            : 'polygon(100% 0%, 100% 0%, 100% 100%, 125% 100%)';
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true }, delay: this.maskDelay() });
        tl.fromTo(el, { clipPath: from }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', duration: 1, ease: 'inOut', clearProps: 'clipPath' });
        if (inner) tl.fromTo(inner, { scale: 1.12 }, { scale: 1, duration: 1.1, ease: 'inOut', clearProps: 'transform' }, 0);
      });
    });
  }
}
