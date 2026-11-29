import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

export const MIRROR_REVEALED_EVENT = 'mirror:revealed';

/**
 * Brilho de espelho: um reflexo diagonal (gradiente translúcido em ::after, translateX −120% → 120%)
 * que percorre o elemento UMA vez ao entrar na tela e no hover. Nunca em loop. ~0.8s.
 * A animação é CSS (classe .is-shining), então custa só transform. Ver styles/_motion.scss.
 * Também dispara quando um appMirrorReveal no mesmo elemento termina (evento mirror:revealed).
 */
@Directive({
  selector: '[appMirrorShine]',
  exportAs: 'mirrorShine',
  host: { class: 'mirror-shine', '(mouseenter)': 'onHover()' },
})
export class MirrorShineDirective {
  /** enter: ao entrar na tela · hover: só no hover · both · manual: só via play() ou evento */
  readonly appMirrorShine = input<'enter' | 'hover' | 'both' | 'manual' | ''>('both');

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly anim = inject(ScrollAnimationService);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (this.anim.reducedMotion) return;
      const onRevealed = () => this.play();
      this.el.addEventListener(MIRROR_REVEALED_EVENT, onRevealed);
      let io: IntersectionObserver | undefined;
      const mode = this.appMirrorShine() || 'both';
      if (mode === 'enter' || mode === 'both') {
        io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              this.play(250);
              io?.disconnect();
            }
          },
          { threshold: 0.45 },
        );
        io.observe(this.el);
      }
      destroyRef.onDestroy(() => {
        io?.disconnect();
        this.el.removeEventListener(MIRROR_REVEALED_EVENT, onRevealed);
        clearTimeout(this.timer);
      });
    });
  }

  onHover(): void {
    const mode = this.appMirrorShine() || 'both';
    if ((mode === 'hover' || mode === 'both') && this.anim.isDesktop) this.play();
  }

  /** Reinicia o brilho (uma passada). */
  play(delayMs = 0): void {
    if (!this.anim.isBrowser || this.anim.reducedMotion) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.el.classList.remove('is-shining');
      void this.el.offsetWidth; // reinicia a animação CSS
      this.el.classList.add('is-shining');
    }, delayMs);
  }
}
