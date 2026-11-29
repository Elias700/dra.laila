import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { BeforeAfterCase } from '../../core/data/cases';
import { PROFESSIONAL } from '../../core/data/site-content';
import { MirrorShineDirective, ScrollAnimationService } from '../../core/animations';

/**
 * Antes e depois com "linha de espelho".
 * - Mostra o ANTES por padrão.
 * - Mouse: ao entrar, a linha percorre a imagem (~0.7s) revelando o DEPOIS; depois, com o mouse parado
 *   sobre a imagem, a posição do cursor controla a linha (gsap.quickTo). Ao sair, volta ao ANTES.
 * - Toque: botão visível "Ver depois"/"Ver antes" (sem loop automático).
 * - Teclado: o foco revela; Enter/Espaço alternam; setas movem a linha (role="slider" + aria-live).
 * - prefers-reduced-motion: troca instantânea.
 */
@Component({
  selector: 'app-before-after-reveal',
  imports: [NgOptimizedImage, MirrorShineDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './before-after-reveal.html',
  styleUrl: './before-after-reveal.scss',
})
export class BeforeAfterReveal {
  readonly item = input.required<BeforeAfterCase>();
  readonly sizes = input('(min-width: 992px) 34vw, 86vw');

  protected readonly credential = `${PROFESSIONAL.name} — ${PROFESSIONAL.cro} · ${PROFESSIONAL.coren}`;
  protected readonly showingAfter = signal(false);
  protected readonly announce = signal('');

  private readonly frame = viewChild.required<ElementRef<HTMLElement>>('frame');
  private readonly shine = viewChild.required(MirrorShineDirective);
  private readonly anim = inject(ScrollAnimationService);

  private pos = 0;
  private gsapRef?: typeof gsap;
  private quick?: gsap.QuickToFunc;
  private tween?: gsap.core.Tween;
  /** Estado do modo comparação (quickTo). Separado das transições para não competir com elas. */
  private readonly followState = { p: 0 };
  private sweeping = false;
  private following = false;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      this.render(0);
      this.anim.kit().then(({ gsap }) => {
        this.gsapRef = gsap;
        const state = this.followState;
        this.quick = gsap.quickTo(state, 'p', {
          duration: 0.35,
          ease: 'power3.out',
          onUpdate: () => this.render(state.p),
        });
        destroyRef.onDestroy(() => {
          gsap.killTweensOf(state);
          this.tween?.kill();
        });
      });
    });
  }

  // ---------- Mouse ----------
  protected onPointerEnter(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    this.following = false;
    this.animateTo(100, 0.7, () => (this.following = true));
  }

  protected onPointerMove(e: PointerEvent): void {
    if (e.pointerType !== 'mouse' || !this.following || this.sweeping) return;
    const r = this.frame().nativeElement.getBoundingClientRect();
    const p = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    if (this.quick && !this.anim.reducedMotion) this.quick(p);
    else this.render(p);
  }

  protected onPointerLeave(e: PointerEvent): void {
    if (e.pointerType !== 'mouse') return;
    this.following = false;
    this.animateTo(0, 0.5);
  }

  // ---------- Toque / botão ----------
  protected toggle(): void {
    this.animateTo(this.pos > 50 ? 0 : 100, 0.7);
  }

  // ---------- Teclado ----------
  protected onFocus(): void {
    if (this.pos < 50) this.animateTo(100, 0.7);
  }

  protected onKeydown(e: KeyboardEvent): void {
    const step = e.shiftKey ? 25 : 10;
    switch (e.key) {
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.toggle();
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        e.preventDefault();
        this.animateTo(Math.max(0, this.pos - step), 0.25);
        break;
      case 'ArrowRight':
      case 'ArrowUp':
        e.preventDefault();
        this.animateTo(Math.min(100, this.pos + step), 0.25);
        break;
      case 'Home':
        e.preventDefault();
        this.animateTo(0, 0.4);
        break;
      case 'End':
        e.preventDefault();
        this.animateTo(100, 0.4);
        break;
    }
  }

  private animateTo(target: number, duration: number, done?: () => void): void {
    const g = this.gsapRef;
    if (!g || this.anim.reducedMotion) {
      this.render(target);
      done?.();
      return;
    }
    if (target === 100 && this.pos < 5) this.shine().play();
    this.sweeping = true;
    // interrompe o modo comparação para não competir com esta transição
    g.killTweensOf(this.followState);
    const state = { p: this.pos };
    this.tween?.kill();
    this.tween = g.to(state, {
      p: target,
      duration,
      ease: 'inOut',
      onUpdate: () => this.render(state.p),
      onComplete: () => {
        this.sweeping = false;
        this.followState.p = state.p; // o próximo quickTo parte daqui
        done?.();
      },
    });
  }

  /** Atualiza a máscara e os atributos ARIA direto no DOM (sem change detection por frame). */
  private render(p: number): void {
    this.pos = p;
    const el = this.frame().nativeElement;
    el.style.setProperty('--pos', `${p}%`);
    const rounded = Math.round(p);
    el.setAttribute('aria-valuenow', String(rounded));
    el.setAttribute('aria-valuetext', rounded <= 2 ? 'Mostrando antes' : rounded >= 98 ? 'Mostrando depois' : `${rounded}% do depois visível`);
    const after = p >= 50;
    if (after !== this.showingAfter()) {
      this.showingAfter.set(after);
      this.announce.set(after ? 'Mostrando o depois' : 'Mostrando o antes');
    }
  }
}
