import { ADDRESS, CLINIC, FAQ, OPENING_HOURS, PROFESSIONAL, SERVICES, SITE, SOCIAL, WHATSAPP } from '../data/site-content';

/** Monta o grafo JSON-LD (renderizado no SSR). Sem AggregateRating/Review. Campos sem dado real ficam de fora. */
export function buildJsonLd(): object {
  const base = SITE.domain || undefined;
  const id = (frag: string) => (base ? `${base}/#${frag}` : `#${frag}`);
  const url = base ? `${base}/` : undefined;

  const clinic: Record<string, unknown> = {
    '@type': ['MedicalClinic', 'HealthAndBeautyBusiness'],
    '@id': id('clinic'),
    name: CLINIC.name,
    description: SITE.description,
    url,
    image: base ? `${base}${SITE.ogImage}` : undefined,
    logo: base ? `${base}/icon-512.png` : undefined,
    slogan: 'Resgato a conexão entre a mulher e o seu reflexo.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${ADDRESS.street} — ${ADDRESS.building}`,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.state,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    areaServed: { '@type': 'City', name: 'Salvador' },
    employee: { '@id': id('laila') },
    founder: { '@id': id('laila') },
    availableService: SERVICES.map((s) => ({ '@id': id(`service-${s.id}`) })),
  };
  // Só com dados reais:
  if (WHATSAPP.number) clinic['telephone'] = `+${WHATSAPP.number}`;
  if (CLINIC.email) clinic['email'] = CLINIC.email;
  if (ADDRESS.geo) clinic['geo'] = { '@type': 'GeoCoordinates', latitude: ADDRESS.geo.lat, longitude: ADDRESS.geo.lng };
  if (SOCIAL.instagram) clinic['sameAs'] = [SOCIAL.instagram];
  if (OPENING_HOURS.length) clinic['openingHours'] = OPENING_HOURS.map((h) => `${h.days} ${h.hours}`);
  if (CLINIC.cnpj) clinic['taxID'] = CLINIC.cnpj;

  const person = {
    '@type': 'Person',
    '@id': id('laila'),
    name: PROFESSIONAL.name,
    jobTitle: PROFESSIONAL.jobTitle,
    worksFor: { '@id': id('clinic') },
    identifier: [
      { '@type': 'PropertyValue', propertyID: 'COREN-BA', value: '427.828' },
      { '@type': 'PropertyValue', propertyID: 'CRO-BA', value: '030145' },
    ],
    knowsAbout: ['Harmonização facial', 'Preenchimento labial'],
  };

  const procedures = SERVICES.map((s) => ({
    '@type': 'MedicalProcedure',
    '@id': id(`service-${s.id}`),
    name: s.name,
    description: s.schemaDescription,
    procedureType: 'https://schema.org/NoninvasiveProcedure',
    url: base ? `${base}/#${s.anchor}` : undefined,
  }));

  const faq = {
    '@type': 'FAQPage',
    '@id': id('faq'),
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': id('website'),
    name: SITE.name,
    url,
    inLanguage: 'pt-BR',
    publisher: { '@id': id('clinic') },
  };

  return JSON.parse(
    JSON.stringify({ '@context': 'https://schema.org', '@graph': [clinic, person, ...procedures, faq, website] }),
  );
}
