import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { WhatsappService } from '../../core/contact/whatsapp.service';
import { WhatsappMessageKey } from '../../core/data/site-content';
import { MagneticDirective } from '../../core/animations';
import { IconWhatsapp } from '../icons/icon-whatsapp';

export type WhatsappButtonVariant = 'solid' | 'accent' | 'dark' | 'outline-light' | 'outline-dark';

/** Botão de WhatsApp. O link vem sempre do WhatsappService. */
@Component({
  selector: 'app-whatsapp-button',
  imports: [IconWhatsapp, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <a
      [class]="classes()"
      [href]="href()"
      target="_blank"
      rel="noopener"
      [attr.aria-label]="ariaLabel()"
      [attr.data-cta]="'whatsapp-' + location()"
      appMagnetic
    >
      <app-icon-whatsapp [size]="size() === 'lg' ? 22 : 20" />
      <span>{{ label() }}</span>
    </a>
  `,
})
export class WhatsappButton {
  private readonly wa = inject(WhatsappService);

  readonly label = input('Agendar avaliação');
  readonly message = input<WhatsappMessageKey>('default');
  /** Vira data-cta="whatsapp-<location>" (ex.: header, hero, lips). */
  readonly location = input.required<string>();
  readonly variant = input<WhatsappButtonVariant>('solid');
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  protected readonly href = computed(() => this.wa.link(this.message()));
  protected readonly ariaLabel = computed(() => `${this.label()} pelo WhatsApp (abre em nova aba)`);
  protected readonly classes = computed(() => {
    const c = ['btn'];
    if (this.variant() !== 'solid') c.push(`btn--${this.variant()}`);
    if (this.size() !== 'md') c.push(`btn--${this.size()}`);
    return c.join(' ');
  });
}
