import { ChangeDetectionStrategy, Component, signal, viewChild } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { CONFIRMED_FACIAL_PROCEDURES, FACIAL_PILLARS } from '../../core/data/site-content';
import { MirrorShineDirective, RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Harmonização facial. No desktop, lista interativa: passar o mouse (ou focar) num pilar troca a imagem ao lado
 * com máscara + brilho de espelho. No celular, cada pilar mostra a própria imagem.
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

  protected select(i: number): void {
    if (i === this.active()) return;
    this.active.set(i);
    this.shine()?.play(120);
  }
}
