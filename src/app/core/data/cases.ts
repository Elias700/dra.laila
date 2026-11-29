/**
 * Casos de antes e depois.
 * Só aparecem no site os casos com consentConfirmed: true E enabled: true.
 *
 * TODO (bloqueante): confirmar com a Laila, por escrito, para cada caso:
 *  - que é paciente real dela, com termo de autorização de uso de imagem assinado;
 *  - que as fotos não têm edição, filtro ou IA (Res. CFO-196/2019);
 *  - qual procedimento foi feito (a legenda só usa dados confirmados).
 * Análise da Fase 0 (docs/curadoria-imagens.md): as três composições mostram diferenças de pele,
 * cabelo e barba que sugerem edição. Até a confirmação, ficam bloqueadas.
 */

export interface BeforeAfterCase {
  readonly slug: string;
  /** Procedimento confirmado (vazio até a Laila confirmar). */
  readonly procedure: string;
  /** Base dos arquivos (o loader acrescenta -<largura>.webp). */
  readonly before: string;
  readonly after: string;
  readonly widths: readonly number[];
  readonly width: number;
  readonly height: number;
  readonly altBefore: string;
  readonly altAfter: string;
  /** Legenda informativa, só com dados confirmados. Ex.: 'Preenchimento labial com ácido hialurônico'. */
  readonly caption: string;
  readonly consentConfirmed: boolean;
  readonly enabled: boolean;
}

export const CASES: readonly BeforeAfterCase[] = [
  {
    slug: 'exemplo1',
    procedure: '', // TODO: parece contorno de mandíbula e mento (não confirmado)
    before: 'img/cases/exemplo1-antes',
    after: 'img/cases/exemplo1-depois',
    widths: [480, 759],
    width: 759,
    height: 1024,
    altBefore: 'Antes: rosto de paciente em perfil três quartos, fundo claro',
    altAfter: 'Depois: mesmo paciente na mesma posição, após o procedimento',
    caption: '',
    consentConfirmed: false,
    enabled: true,
  },
  {
    slug: 'exemplo2',
    procedure: '', // TODO: parece definição de mandíbula/papada (não confirmado)
    before: 'img/cases/exemplo2-antes',
    after: 'img/cases/exemplo2-depois',
    widths: [480, 757],
    width: 757,
    height: 1024,
    altBefore: 'Antes: rosto de paciente em perfil três quartos, fundo claro',
    altAfter: 'Depois: mesma paciente na mesma posição, após o procedimento',
    caption: '',
    consentConfirmed: false,
    enabled: true,
  },
  {
    slug: 'exemplo3',
    procedure: '', // TODO: parece região de olheiras e textura da pele (não confirmado)
    before: 'img/cases/exemplo3-antes',
    after: 'img/cases/exemplo3-depois',
    widths: [480, 752],
    width: 752,
    height: 1024,
    altBefore: 'Antes: rosto de paciente de frente, fundo claro',
    altAfter: 'Depois: mesma paciente de frente, após o procedimento',
    caption: '',
    consentConfirmed: false,
    enabled: true,
  },
];

export const PUBLISHED_CASES = CASES.filter((c) => c.consentConfirmed && c.enabled);
