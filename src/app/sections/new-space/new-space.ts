import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ADDRESS, MAP_LINKS, OPENING_HOURS } from '../../core/data/site-content';
import { MirrorShineDirective, RevealDirective, ScrollAnimationService, SplitTextDirective } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { SafeUrlPipe } from '../../shared/safe-url.pipe';

/**
 * Novo espaço (Ed. Wall Street), ajustes v2.
 * - Foto da fachada inteira (sem recorte), revelada por máscara vertical de baixo para cima;
 *   parallax vertical leve no CONTÊINER (desktop), nunca na imagem.
 * - Card de informações (endereço = NAP do JSON-LD, horário oculto sem dado, Como chegar e WhatsApp) com deslize.
 * - Selo "Novo endereço" com brilho de espelho; mapa com carregamento lazy (@defer) e filtro de cor suave.
 * Sem JS ou com reduced-motion: tudo visível e estático.
 */
@Component({
  selector: 'app-new-space',
  imports: [NgOptimizedImage, WhatsappButton, SafeUrlPipe, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './new-space.html',
  styleUrl: './new-space.scss',
})
export class NewSpace {
  protected readonly address = ADDRESS;
  protected readonly maps = MAP_LINKS;
  protected readonly hours = OPENING_HOURS;

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const anim = inject(ScrollAnimationService);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      anim.animate(host, destroyRef, ({ gsap }) => {
        const photo = host.querySelector<HTMLElement>('.space__photo');
        const card = host.querySelector<HTMLElement>('.space__card');
        const media = host.querySelector<HTMLElement>('.space__media');
        const parallax = host.querySelector<HTMLElement>('.space__parallax');

        // o prédio "sobe": máscara vertical de baixo para cima
        if (photo) {
          gsap.fromTo(
            photo,
            { clipPath: 'inset(100% 0% 0% 0% round 0px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 0px)',
              duration: 1.3,
              ease: 'inOut',
              clearProps: 'clipPath',
              scrollTrigger: { trigger: photo, start: 'top 85%', once: true },
            },
          );
        }

        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, x: 48 },
            {
              opacity: 1,
              x: 0,
              duration: 0.9,
              ease: 'out',
              clearProps: 'transform,opacity',
              scrollTrigger: { trigger: card, start: 'top 88%', once: true },
            },
          );
        }

        // parallax leve no contêiner da foto (só desktop)
        if (anim.isDesktop && media && parallax) {
          gsap.fromTo(
            parallax,
            { yPercent: 5 },
            { yPercent: -5, ease: 'none', scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: 0.5 } },
          );
        }
      });
    });
  }
}
