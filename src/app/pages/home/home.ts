import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SeoService } from '../../core/seo/seo.service';
import { SITE } from '../../core/data/site-content';
import { Hero } from '../../sections/hero/hero';
import { Manifesto } from '../../sections/manifesto/manifesto';
import { Facial } from '../../sections/facial/facial';
import { Lips } from '../../sections/lips/lips';
import { MarqueeBand } from '../../sections/marquee-band/marquee-band';
import { Results } from '../../sections/results/results';
import { About } from '../../sections/about/about';
import { Journey } from '../../sections/journey/journey';
import { NewSpace } from '../../sections/new-space/new-space';
import { Testimonials } from '../../sections/testimonials/testimonials';
import { Faq } from '../../sections/faq/faq';
import { FinalCta } from '../../sections/final-cta/final-cta';

@Component({
  selector: 'app-home',
  imports: [Hero, Manifesto, Facial, Lips, MarqueeBand, Results, About, Journey, NewSpace, Testimonials, Faq, FinalCta],
  changeDetection: ChangeDetectionStrategy.OnPush,
  // Hidratação incremental: as seções abaixo do hero vêm completas no HTML pré-renderizado (SEO e sem-JS),
  // mas só baixam/executam o JS quando chegam perto da tela.
  template: `
    @defer (hydrate on idle) { <app-hero /> }
    @defer (hydrate on viewport) { <app-manifesto /> }
    @defer (hydrate on viewport) { <app-facial /> }
    @defer (hydrate on viewport) { <app-lips /> }
    @defer (hydrate on viewport) { <app-marquee-band /> }
    @defer (hydrate on viewport) { <app-results /> }
    @defer (hydrate on viewport) { <app-about /> }
    @defer (hydrate on viewport) { <app-journey /> }
    @defer (hydrate on viewport) { <app-new-space /> }
    @defer (hydrate on viewport) { <app-testimonials /> }
    @defer (hydrate on viewport) { <app-faq /> }
    @defer (hydrate on viewport) { <app-final-cta /> }
  `,
})
export class Home {
  constructor() {
    inject(SeoService).apply({ title: SITE.title, description: SITE.description, path: '/', jsonLd: true });
  }
}
