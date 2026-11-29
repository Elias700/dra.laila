import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

export type SplitMode = 'lines' | 'chars' | 'words';

/**
 * Texto dividido com reveal (port de animateTextP / animateTextH do clone).
 * lines: linhas mascaradas subindo (yPercent 110 → 0) · chars: letras girando (rotateX) · words: palavras subindo.
 * O SplitText mantém o texto acessível (aria-label no elemento, partes com aria-hidden).
 */
@Directive({ selector: '[appSplitText]' })
export class SplitTextDirective {
  readonly appSplitText = input<SplitMode | ''>('lines');
  readonly splitDelay = input(0);
  /** 'scroll' (padrão) ou 'immediate' (ao hidratar, para títulos já visíveis). */
  readonly splitTrigger = input<'scroll' | 'immediate'>('scroll');

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap, SplitText }) => {
        const mode = this.appSplitText() || 'lines';
        const scrollTrigger = this.splitTrigger() === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined;

        const split = SplitText.create(el, {
          type: mode === 'chars' ? 'words,chars' : mode === 'words' ? 'words' : 'lines',
          mask: mode === 'chars' ? undefined : mode,
          linesClass: 'split-line',
          wordsClass: 'split-word',
          charsClass: 'split-char',
          autoSplit: mode === 'lines',
          onSplit: (self) => {
            if (mode === 'chars') {
              return gsap.from(self.chars, {
                opacity: 0, yPercent: 60, rotateX: -80, transformOrigin: '50% 100%',
                duration: 0.8, ease: 'out', stagger: 0.025, delay: this.splitDelay(), scrollTrigger,
              });
            }
            const parts = mode === 'words' ? self.words : self.lines;
            return gsap.from(parts, {
              yPercent: 110, duration: 0.85, ease: 'out', stagger: 0.07, delay: this.splitDelay(), scrollTrigger,
            });
          },
        });
        return () => split.revert();
      });
    });
  }
}
