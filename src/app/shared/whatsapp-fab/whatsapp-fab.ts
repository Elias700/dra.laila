import { ChangeDetectionStrategy, Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { IconWhatsapp } from '../icons/icon-whatsapp';

/**
 * Botão flutuante de WhatsApp: aparece depois do hero e some quando há outro CTA de WhatsApp
 * grande na tela (seções com [data-hide-fab]), para não cobrir botões.
 */
@Component({
  selector: 'app-whatsapp-fab',
  imports: [IconWhatsapp],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa-fab"
      [class.is-visible]="visible()"
      [href]="href"
      target="_blank"
      rel="noopener"
      aria-label="Agendar avaliação pelo WhatsApp (abre em nova aba)"
      data-cta="whatsapp-fab"
      [attr.tabindex]="visible() ? null : -1"
      [attr.aria-hidden]="visible() ? null : 'true'"
    >
      <span class="wa-fab__label" aria-hidden="true">Agendar avaliação</span>
      <span class="wa-fab__icon"><app-icon-whatsapp [size]="28" /></span>
    </a>
  `,
  styleUrl: './whatsapp-fab.scss',
})
export class WhatsappFab {
  protected readonly href = inject(WhatsappService).link('default');
  protected readonly visible = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    const router = inject(Router);

    afterNextRender(() => {
      let pastHero = false;
      const covering = new Set<Element>();
      const update = () => this.visible.set(pastHero && covering.size === 0);

      const heroIo = new IntersectionObserver(([e]) => {
        pastHero = !e.isIntersecting;
        update();
      });
      const blockIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => (e.isIntersecting ? covering.add(e.target) : covering.delete(e.target)));
          update();
        },
        { rootMargin: '0px 0px -10% 0px' },
      );

      const observe = () => {
        heroIo.disconnect();
        blockIo.disconnect();
        covering.clear();
        const hero = document.getElementById('inicio');
        if (hero) heroIo.observe(hero);
        else pastHero = true;
        document.querySelectorAll('[data-hide-fab]').forEach((b) => blockIo.observe(b));
        update();
      };
      observe();
      const sub = router.events.subscribe((e) => {
        if (e instanceof NavigationEnd) setTimeout(observe, 50);
      });

      destroyRef.onDestroy(() => {
        heroIo.disconnect();
        blockIo.disconnect();
        sub.unsubscribe();
      });
    });
  }
}
