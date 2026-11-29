import { Injectable, isDevMode } from '@angular/core';
import { WHATSAPP, WhatsappMessageKey } from '../data/site-content';

/**
 * Única fonte dos links de WhatsApp do site. Nenhum componente monta o link sozinho.
 * Trocar o número = editar WHATSAPP.number em core/data/site-content.ts.
 */
@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private warned = false;

  get hasNumber(): boolean {
    return /^\d{10,15}$/.test(WHATSAPP.number);
  }

  link(key: WhatsappMessageKey = 'default'): string {
    const text = encodeURIComponent(WHATSAPP.messages[key] ?? WHATSAPP.messages.default);
    if (this.hasNumber) return `https://wa.me/${WHATSAPP.number}?text=${text}`;

    if (isDevMode() && !this.warned) {
      this.warned = true;
      console.warn('[WhatsApp] WHATSAPP.number está vazio em site-content.ts. Os links abrem https://wa.me/?text=... até o número ser informado.');
    }
    return `https://wa.me/?text=${text}`;
  }
}
