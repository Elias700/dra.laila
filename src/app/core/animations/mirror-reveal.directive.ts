import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';
import { MIRROR_REVEALED_EVENT } from './mirror-shine.directive';

/**
 * Assinatura da marca: a imagem surge dentro de uma moldura de espelho (oval/arco, definida no CSS do host)
 * que se abre de uma linha fina até a forma completa, com um leve espelhamento (cópia em scaleX(-1), opacidade baixa)
 * que se desfaz. No fim, dispara o brilho (appMirrorShine no mesmo elemento).
 *
 * mode 'scroll': GSAP + ScrollTrigger (seção "Sobre", "Novo espaço").
 * mode 'load': a abertura é feita por CSS desde o primeiro paint (hero: não depende do JS nem atrasa o LCP);
 *              a diretiva só soma o espelhamento e o brilho quando a animação CSS termina.
 */
@Directive({ selector: '[appMirrorReveal]' })
export class MirrorRevealDirective {
  readonly appMirrorReveal = input<'scroll' | 'load' | ''>('scroll');
  readonly mirrorDelay = input(0);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const mode = this.appMirrorReveal() || 'scroll';
      const done = () => el.dispatchEvent(new CustomEvent(MIRROR_REVEALED_EVENT));

      if (mode === 'load') {
        if (anim.reducedMotion) return;
        const onEnd = (e: AnimationEvent) => {
          if (e.target === el && e.animationName.startsWith('mirror-open')) {
            done();
            el.removeEventListener('animationend', onEnd);
          }
        };
        el.addEventListener('animationend', onEnd);
        destroyRef.onDestroy(() => el.removeEventListener('animationend', onEnd));
        return;
      }

      anim.animate(el, destroyRef, ({ gsap }) => {
        const img = el.querySelector<HTMLImageElement>('img');
        let ghost: HTMLImageElement | null = null;
        if (img) {
          ghost = img.cloneNode(false) as HTMLImageElement;
          ghost.removeAttribute('fetchpriority');
          ghost.removeAttribute('ng-img');
          ghost.alt = '';
          ghost.setAttribute('aria-hidden', 'true');
          ghost.className = 'mirror-ghost';
          el.appendChild(ghost);
        }

        const tl = gsap.timeline({
          delay: this.mirrorDelay(),
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onComplete: () => {
            ghost?.remove();
            done();
          },
        });
        tl.fromTo(
          el,
          { clipPath: 'inset(4% 49.6% 4% 49.6% round 999px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.05, ease: 'inOut', clearProps: 'clipPath' },
        );
        if (img) tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.3, ease: 'expo.out', clearProps: 'scale' }, 0.1);
        if (ghost) tl.fromTo(ghost, { scaleX: -1, opacity: 0.38 }, { scaleX: 1, opacity: 0, duration: 1.1, ease: 'out' }, 0.15);

        return () => ghost?.remove();
      });
    });
  }
}
