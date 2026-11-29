import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

export type RevealVariant = 'up' | 'fade' | 'line' | 'line-x' | 'scale';

/**
 * Entrada no scroll (port de animateCtn / animateLine do clone).
 * up: sobe com fade · fade · line: linha fina se desenhando (clip-path vertical) · line-x: horizontal · scale.
 * `appRevealChildren` anima os filhos diretos em sequência (stagger curto).
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective {
  readonly appReveal = input<RevealVariant | ''>('up');
  readonly revealDelay = input(0);
  readonly appRevealChildren = input(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap }) => {
        const targets = this.appRevealChildren() ? Array.from(el.children) : [el];
        const variant = this.appReveal() || 'up';
        const from: gsap.TweenVars =
          variant === 'fade' ? { opacity: 0 }
          : variant === 'line' ? { clipPath: 'inset(0% 0% 100% 0%)' }
          : variant === 'line-x' ? { clipPath: 'inset(0% 100% 0% 0%)' }
          : variant === 'scale' ? { opacity: 0, scale: 0.92 }
          : { opacity: 0, y: 40 };
        const to: gsap.TweenVars =
          variant === 'line' || variant === 'line-x' ? { clipPath: 'inset(0% 0% 0% 0%)' } : { opacity: 1, y: 0, scale: 1 };

        gsap.fromTo(targets, from, {
          ...to,
          duration: variant.startsWith('line') ? 0.9 : 0.8,
          ease: 'out',
          delay: this.revealDelay(),
          stagger: 0.07,
          clearProps: 'transform,clipPath',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });
    });
  }
}
