import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONFIRMED_FACIAL_PROCEDURES, FACIAL_PILLARS } from '../../core/data/site-content';
import {
  DESKTOP_QUERY,
  MirrorShineDirective,
  RevealDirective,
  ScrollAnimationService,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Harmonização facial.
 * Desktop: a lista e a imagem ficam fixas (pin) e o SCROLL avança um pilar por vez — Avaliação global →
 * Planejamento individual → Naturalidade. A imagem troca com máscara + brilho de espelho; clicar num pilar rola
 * até o trecho dele. O mouse não troca mais o pilar (só o scroll, o clique e o foco do teclado).
 * Celular: sem pin; cada pilar mostra a própria imagem (planos abertos em 5:4, inteiros).
 * Sem JS ou com prefers-reduced-motion: sem pin; lista completa e a imagem do pilar ativo (clique/teclado trocam).
 * Procedimentos específicos só aparecem depois de confirmados (CONFIRMED_FACIAL_PROCEDURES).
 */
@Component({
  selector: 'app-facial',
  imports: [NgOptimizedImage, WhatsappButton, RevealDirective, SplitTextDirective, MirrorShineDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './facial.html',
  styleUrl: './facial.scss',
})
export class Facial {
  protected readonly pillars = FACIAL_PILLARS;
  protected readonly procedures = CONFIRMED_FACIAL_PROCEDURES;
  protected readonly active = signal(0);
  private readonly shine = viewChild(MirrorShineDirective);
  private readonly anim = inject(ScrollAnimationService);
  /** Trecho de scroll do pin (px absolutos), para o clique rolar até o pilar. */
  private range: { start: number; end: number } | null = null;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      this.anim.animate(host, destroyRef, ({ gsap, ScrollTrigger }) => {
        const mm = gsap.matchMedia();
        mm.add(DESKTOP_QUERY, () => {
          const body = host.querySelector<HTMLElement>('.facial__body');
          if (!body) return;
          const steps = this.pillars.length;
          const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 88;
          host.classList.add('is-pinned');

          const st = ScrollTrigger.create({
            trigger: body,
            // centraliza o bloco na área abaixo do header
            start: () => `top top+=${Math.max(headerH() + 16, (innerHeight + headerH() - body.offsetHeight) / 2)}`,
            // ~60% da altura da tela por pilar (3 pilares ≈ 120%, dentro do limite de pins curtos)
            end: () => `+=${innerHeight * 0.6 * (steps - 1) + innerHeight * 0.2}`,
            pin: true,
            pinSpacing: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => this.select(Math.min(steps - 1, Math.floor(self.progress * steps))),
            onRefresh: (self) => (this.range = { start: self.start, end: self.end }),
          });
          this.range = { start: st.start, end: st.end };

          return () => {
            host.classList.remove('is-pinned');
            this.range = null;
          };
        });
        return () => mm.revert();
      });
    });
  }

  protected select(i: number): void {
    if (i === this.active()) return;
    this.active.set(i);
    this.shine()?.play(120);
  }

  /** Clique: com o pin ativo, rola até o meio do trecho do pilar (o scroll faz a troca); sem pin, troca direto. */
  protected goTo(i: number): void {
    const r = this.range;
    if (!r) {
      this.select(i);
      return;
    }
    const steps = this.pillars.length;
    this.anim.scrollToY(r.start + ((i + 0.5) / steps) * (r.end - r.start));
  }
}
