/**
 * Depoimentos. Só aparecem com enabled: true e textos REAIS, autorizados pelas pacientes.
 * Nunca inventar depoimentos. Sem nota/estrelas (sem AggregateRating/Review no schema).
 */
export interface Testimonial {
  readonly text: string;
  /** Primeiro nome ou iniciais, conforme autorização da paciente. */
  readonly author: string;
}

export const TESTIMONIALS = {
  enabled: false, // TODO: ativar quando houver depoimentos reais autorizados
  items: [] as readonly Testimonial[],
};
