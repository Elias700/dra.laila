import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Manifesto "reflexo": as palavras acendem conforme o scroll (opacidade 25% → 100% do tom escuro, scrub; fundo claro).
 * Elementos com .text-shine dentro do texto ganham o brilho de espelho quando a frase termina de acender.
 * Sem JS ou com reduced-motion, o texto fica 100% visível.
 */
@Directive({ selector: '[appTextHighlight]' })
export class TextHighlightDirective {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap, SplitText, ScrollTrigger }) => {
        const split = SplitText.create(el, { type: 'words', wordsClass: 'hl-word' });
        const shines = Array.from(el.querySelectorAll<HTMLElement>('.text-shine'));
        gsap.fromTo(
          split.words,
          { opacity: 0.25 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 42%', scrub: 0.6 },
          },
        );
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'bottom 46%',
          once: true,
          onEnter: () => shines.forEach((s) => s.classList.add('is-shining')),
        });
        return () => {
          st.kill();
          split.revert();
        };
      });
    });
  }
}
