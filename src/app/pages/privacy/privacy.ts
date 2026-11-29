import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';
import { ADDRESS, CLINIC, PROFESSIONAL } from '../../core/data/site-content';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/**
 * Política de privacidade (LGPD) — TEXTO-BASE.
 * TODO: revisão jurídica e preenchimento de CNPJ, encarregado(a) de dados (DPO) e e-mail de contato
 * antes do lançamento. Nada de "TODO" aparece na tela: campos vazios ficam ocultos.
 */
@Component({
  selector: 'app-privacy',
  imports: [RouterLink, WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './privacy.html',
  styleUrl: './privacy.scss',
})
export class Privacy {
  protected readonly clinic = CLINIC;
  protected readonly address = ADDRESS;
  protected readonly pro = PROFESSIONAL;

  constructor() {
    inject(SeoService).apply({
      title: 'Política de Privacidade | Laila Thomé Clinic',
      description:
        'Como a Laila Thomé Clinic trata dados pessoais e dados de saúde de pacientes e visitantes do site, em conformidade com a LGPD.',
      path: '/politica-de-privacidade',
    });
  }
}
