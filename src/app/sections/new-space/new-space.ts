import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { ADDRESS, MAP_LINKS, OPENING_HOURS } from '../../core/data/site-content';
import {
  MirrorRevealDirective,
  MirrorShineDirective,
  RevealDirective,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';
import { SafeUrlPipe } from '../../shared/safe-url.pipe';

/** Novo espaço (Ed. Wall Street): anúncio, endereço, mapa lazy (@defer), Como chegar e horário (oculto sem dado). */
@Component({
  selector: 'app-new-space',
  imports: [NgOptimizedImage, WhatsappButton, SafeUrlPipe, MirrorRevealDirective, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './new-space.html',
  styleUrl: './new-space.scss',
})
export class NewSpace {
  protected readonly address = ADDRESS;
  protected readonly maps = MAP_LINKS;
  protected readonly hours = OPENING_HOURS;
}
