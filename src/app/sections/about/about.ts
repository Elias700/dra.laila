import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFESSIONAL } from '../../core/data/site-content';
import {
  MirrorRevealDirective,
  MirrorShineDirective,
  RevealDirective,
  ScrollAnimationService,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { SIGNATURE_PATH, SIGNATURE_VIEWBOX } from '../../shared/icons/signature-path';

/**
 * "Laila Thomé" (ajustes v2): retrato em moldura de espelho em arco (appMirrorReveal + brilho), detalhe do espaço
 * sobreposto e selo circular girando devagar (CSS, parado com prefers-reduced-motion).
 * Sem dados inventados: formação e cursos só aparecem quando PROFESSIONAL.education tiver itens;
 * "especialista" só com especialidade registrada (PROFESSIONAL.specialty).
 * A assinatura é tipografia cursiva livre convertida em curvas (não é a assinatura real) e se "escreve" no scroll.
 */
@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, WhatsappButton, MirrorRevealDirective, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly pro = PROFESSIONAL;
  protected readonly signaturePath = SIGNATURE_PATH;
  protected readonly signatureViewBox = SIGNATURE_VIEWBOX;
  protected readonly pillars = [
    { icon: 'listen', title: 'Escuta', text: 'Entender o que você sente diante do espelho antes de qualquer indicação.' },
    { icon: 'leaf', title: 'Naturalidade', text: 'Realçar traços que já são seus, sem padrão imposto.' },
    { icon: 'shield', title: 'Segurança', text: 'Avaliação criteriosa, técnica e acompanhamento em cada etapa.' },
  ] as const;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(host, destroyRef, ({ gsap }) => {
        const sig = host.querySelector<SVGElement>('.about__signature');
        if (!sig) return;
        gsap.fromTo(
          sig,
          { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0.4 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 1.8,
            ease: 'power2.inOut',
            clearProps: 'clipPath,opacity',
            scrollTrigger: { trigger: sig, start: 'top 88%', once: true },
          },
        );
      });
    });
  }
}
