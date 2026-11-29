import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { PROFESSIONAL, SOCIAL } from '../../core/data/site-content';
import { MirrorRevealDirective, MirrorShineDirective, RevealDirective, SplitTextDirective } from '../../core/animations';
import { WhatsappButton } from '../../shared/whatsapp-button/whatsapp-button';

/** CTA final: seção escura de impacto, retomando a assinatura e a foto da Laila. */
@Component({
  selector: 'app-final-cta',
  imports: [NgOptimizedImage, WhatsappButton, MirrorRevealDirective, MirrorShineDirective, RevealDirective, SplitTextDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="final theme-dark" data-theme="dark" data-hide-fab aria-labelledby="final-title">
      <div class="container final__inner">
        <div class="final__photo" appMirrorReveal appMirrorShine="manual">
          <img
            ngSrc="img/laila-hero"
            ngSrcset="432w, 648w"
            [loaderParams]="{ fallback: 648 }"
            width="866"
            height="1082"
            sizes="(min-width: 992px) 18vw, 44vw"
            alt="Laila Thomé"
            loading="lazy"
          />
        </div>

        <h2 id="final-title" class="final__title" appSplitText>
          O seu reflexo merece ser <em class="t-accent">reconhecido</em>.
        </h2>

        <div class="final__actions" appReveal>
          <p class="t-lead final__lead">Agende a sua avaliação e conversamos, sem pressa, sobre você.</p>
          <app-whatsapp-button location="final" size="lg" />
          @if (social.instagram) {
            <a class="link-line final__ig" [href]="social.instagram" target="_blank" rel="noopener">
              Acompanhe no Instagram {{ social.instagramHandle }}
            </a>
          }
          <p class="t-credential final__cred">{{ pro.identification }}</p>
        </div>
      </div>
    </section>
  `,
  styleUrl: './final-cta.scss',
})
export class FinalCta {
  protected readonly social = SOCIAL;
  protected readonly pro = PROFESSIONAL;
}
