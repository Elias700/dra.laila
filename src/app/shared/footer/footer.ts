import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ADDRESS, CLINIC, MAP_LINKS, NAV, PROFESSIONAL, SIGNATURE, SOCIAL } from '../../core/data/site-content';
import { ScrollAnimationService } from '../../core/animations';
import { WhatsappButton } from '../whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, WhatsappButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  private readonly anim = inject(ScrollAnimationService);
  protected readonly nav = NAV;
  protected readonly address = ADDRESS;
  protected readonly clinic = CLINIC;
  protected readonly pro = PROFESSIONAL;
  protected readonly social = SOCIAL;
  protected readonly maps = MAP_LINKS;
  protected readonly signature = SIGNATURE;
  protected readonly year = new Date().getFullYear();

  protected go(event: Event, anchor: string): void {
    if (!document.getElementById(anchor)) return; // em outra rota, o link /#ancora navega normalmente
    event.preventDefault();
    this.anim.scrollToAnchor(anchor);
  }
}
