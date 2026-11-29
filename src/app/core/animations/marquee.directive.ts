import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input, numberAttribute } from '@angular/core';
import { ScrollAnimationService } from './scroll-animation.service';

/**
 * Faixa infinita em tipografia gigante. A velocidade e o sentido acompanham o scroll
 * (lógica do selo girante do clone — initLogo — aplicada ao eixo X). Pausa no hover.
 * O host precisa de um filho [data-marquee-track] contendo o conteúdo DUPLICADO (2 cópias iguais).
 */
@Directive({ selector: '[appMarquee]', host: { '(mouseenter)': 'hover(true)', '(mouseleave)': 'hover(false)' } })
export class MarqueeDirective {
  /** Segundos para percorrer uma cópia. */
  readonly appMarquee = input(32, { transform: (v: unknown) => numberAttribute(v, 32) });
  private tween?: gsap.core.Tween;
  private hovering = false;
  private gsapRef?: typeof gsap;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(el, destroyRef, ({ gsap, ScrollTrigger }) => {
        const track = el.querySelector<HTMLElement>('[data-marquee-track]');
        if (!track) return;
        this.gsapRef = gsap;
        const tween = gsap.to(track, { xPercent: -50, ease: 'none', duration: this.appMarquee(), repeat: -1, paused: true });
        tween.totalTime(tween.duration() * 500); // permite tocar ao contrário sem "travar" no início
        this.tween = tween;

        let dir = 1;
        let settle: ReturnType<typeof setTimeout> | undefined;
        const st = ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => (self.isActive ? tween.play() : tween.pause()),
          onUpdate: (self) => {
            if (this.hovering) return;
            const v = self.getVelocity();
            if (v !== 0) dir = v > 0 ? 1 : -1;
            gsap.to(tween, { timeScale: dir * (1 + Math.min(Math.abs(v) / 350, 5)), duration: 0.3, overwrite: true });
            clearTimeout(settle);
            settle = setTimeout(() => gsap.to(tween, { timeScale: dir, duration: 0.9, ease: 'out' }), 120);
          },
        });
        return () => {
          clearTimeout(settle);
          st.kill();
        };
      });
    });
  }

  hover(on: boolean): void {
    this.hovering = on;
    if (!this.tween || !this.gsapRef) return;
    const sign = Math.sign(this.tween.timeScale()) || 1;
    this.gsapRef.to(this.tween, { timeScale: on ? 0 : sign, duration: 0.6, ease: 'out', overwrite: true });
  }
}
