import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Parallax com scrub (port de initAllParallax do clone: yPercent −15 → 15, scrub .5).
 * Aplique no elemento interno (ex.: a <img>) dentro de um wrapper com overflow: hidden.
 * No celular fica desligado, a não ser que `parallaxMobile` seja true.
 */
@Directive({ selector: '[appParallax]' })
export class ParallaxDirective {
  /** Amplitude em yPercent (o elemento vai de -amount a +amount). */
  readonly appParallax = input(12, { transform: (v: unknown) => numberAttribute(v, 12) });
  readonly parallaxMobile = input(false);
  /** Escala base para não aparecer borda durante o movimento. */
  readonly parallaxScale = input(1.18);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!anim.isDesktop && !this.parallaxMobile()) return;
      anim.animate(el, destroyRef, ({ gsap }) => {
        const amount = this.appParallax();
        const trigger = el.parentElement ?? el;
        gsap.fromTo(
          el,
          { yPercent: -amount, scale: this.parallaxScale() },
          { yPercent: amount, scale: this.parallaxScale(), ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
        );
      });
    });
  }
}
