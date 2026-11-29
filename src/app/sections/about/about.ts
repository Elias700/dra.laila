import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFESSIONAL } from '../../core/data/site-content';
import {
  MirrorRevealDirective,
  MirrorShineDirective,
  ParallaxDirective,
  RevealDirective,
  SplitTextDirective,
} from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Sobre a Laila. Sem dados inventados: formação e cursos só aparecem quando PROFESSIONAL.education tiver itens;
 * a palavra "especialista" só entra com especialidade registrada (PROFESSIONAL.specialty).
 */
@Component({
  selector: 'app-about',
  imports: [
    NgOptimizedImage,
    WhatsappButton,
    MirrorRevealDirective,
    MirrorShineDirective,
    ParallaxDirective,
    RevealDirective,
    SplitTextDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly pro = PROFESSIONAL;
}
