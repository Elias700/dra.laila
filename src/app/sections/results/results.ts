import { ChangeDetectionStrategy, Component, afterNextRender, isDevMode, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { BeforeAfterCase, CASES, PUBLISHED_CASES } from '../../core/data/cases';
import {
  CursorDirective,
  HorizontalScrollDirective,
  ImageMaskDirective,
  RevealDirective,
  SplitTextDirective,
} from '../../core/animations';
import { BeforeAfterReveal } from '../../shared/before-after-reveal/before-after-reveal';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Resultados (antes e depois). Só exibe casos com consentConfirmed: true.
 * Sem casos publicados, mostra uma composição editorial (a seção nunca fica vazia) e avisa no console (dev).
 * Pré-visualização SÓ em desenvolvimento: ?casos=preview mostra os casos ainda não autorizados, com faixa de aviso.
 */
@Component({
  selector: 'app-results',
  imports: [
    NgOptimizedImage,
    BeforeAfterReveal,
    WhatsappButton,
    HorizontalScrollDirective,
    CursorDirective,
    RevealDirective,
    SplitTextDirective,
    ImageMaskDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './results.html',
  styleUrl: './results.scss',
})
export class Results {
  protected readonly cases = signal<readonly BeforeAfterCase[]>(PUBLISHED_CASES);
  protected readonly preview = signal(false);

  constructor() {
    afterNextRender(() => {
      if (!isDevMode()) return;
      if (new URLSearchParams(location.search).get('casos') === 'preview') {
        this.preview.set(true);
        this.cases.set(CASES.filter((c) => c.enabled));
      } else if (!PUBLISHED_CASES.length) {
        console.warn(
          '[Resultados] Nenhum caso com consentConfirmed: true em core/data/cases.ts. A seção mostra a composição editorial. ' +
            'Para pré-visualizar os casos em desenvolvimento, abra /?casos=preview.',
        );
      }
    });
  }
}
