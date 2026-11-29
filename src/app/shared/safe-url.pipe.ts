import { Pipe, PipeTransform, inject } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

/** Libera como recurso confiável SOMENTE URLs fixas do próprio código (ex.: o embed do mapa). Nunca use com dados do usuário. */
@Pipe({ name: 'safeUrl' })
export class SafeUrlPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(url: string): SafeResourceUrl {
    if (!url.startsWith('https://www.google.com/maps')) throw new Error(`[safeUrl] URL não permitida: ${url}`);
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }
}
