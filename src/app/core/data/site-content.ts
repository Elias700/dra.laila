/**
 * Conteúdo central do site. Tudo o que é dado real fica aqui.
 * Regra: campo vazio ('' ou []) => o componente esconde o bloco (@if). Nunca mostrar "TODO" na tela.
 */

export const SITE = {
  /** false = noindex, nofollow. Mudar para true só no lançamento (ver docs/lancamento.md). */
  launched: false,
  /** TODO: domínio final, com https e sem barra no fim. Ex.: 'https://lailathome.com.br' */
  domain: '',
  name: 'Laila Thomé Clinic',
  title: 'Harmonização Facial em Salvador | Laila Thomé Clinic',
  description:
    'Harmonização facial e preenchimento labial com Laila Thomé, no novo espaço no Ed. Wall Street, Paralela, Salvador. Naturalidade e cuidado. Agende sua avaliação.',
  themeColor: '#fbf6f4',
  ogImage: '/og-image.jpg',
  locale: 'pt_BR',
} as const;

export const SIGNATURE = 'Resgato a conexão entre a mulher e o seu reflexo.';

export const PROFESSIONAL = {
  name: 'Laila Thomé',
  jobTitle: 'Enfermeira e Cirurgiã-Dentista',
  coren: 'COREN-BA 427.828',
  cro: 'CRO-BA 030145',
  /** Linha de identificação obrigatória (rodapé, Sobre, contato, cards de resultado). */
  identification: 'Laila Thomé — Enfermeira COREN-BA 427.828 · Cirurgiã-Dentista CRO-BA 030145',
  /**
   * TODO: especialidade registrada (ex.: Harmonização Orofacial no CRO). Sem registro confirmado,
   * o site usa "Atuação em harmonização facial" e nunca a palavra "especialista".
   */
  specialty: '',
  practiceArea: 'Atuação em harmonização facial',
  /** TODO: formação, cursos e trajetória confirmados pela Laila. Lista vazia = bloco oculto. */
  education: [] as readonly string[],
} as const;

export const CLINIC = {
  name: 'Laila Thomé Clinic',
  /** TODO: CNPJ da clínica. */
  cnpj: '',
  /** TODO: responsável técnica e inscrição da clínica nos conselhos. */
  technicalLead: '',
  councilRegistration: '',
  /** TODO: e-mail de contato. */
  email: '',
} as const;

export const ADDRESS = {
  street: 'Av. Luís Viana Filho, 6462',
  building: 'Ed. Wall Street',
  neighborhood: 'Paralela',
  city: 'Salvador',
  state: 'BA',
  postalCode: '41730-101',
  country: 'BR',
  /** Linha única (NAP idêntico em site, schema e Google Business Profile). */
  full: 'Av. Luís Viana Filho, 6462 — Ed. Wall Street — Paralela, Salvador – BA, 41730-101',
  /** TODO: coordenadas reais do edifício (só entram no schema quando preenchidas). */
  geo: null as { lat: number; lng: number } | null,
} as const;

const mapsQuery = encodeURIComponent(`${ADDRESS.street}, ${ADDRESS.building}, ${ADDRESS.neighborhood}, ${ADDRESS.city} - ${ADDRESS.state}, ${ADDRESS.postalCode}`);

export const MAP_LINKS = {
  googleMaps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  waze: `https://waze.com/ul?q=${mapsQuery}&navigate=yes`,
  embed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
} as const;

/** TODO: horário de atendimento. Lista vazia = bloco de horário oculto. Ex.: { days: 'Segunda a sexta', hours: '9h às 18h' } */
export const OPENING_HOURS: readonly { days: string; hours: string }[] = [];

export const SOCIAL = {
  /** TODO: URL completa do Instagram. Vazio = link oculto. */
  instagram: '',
  instagramHandle: '',
} as const;

export const WHATSAPP = {
  number: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5571999999999'
  messages: {
    default: 'Olá, Laila! Vim pelo site e gostaria de agendar uma avaliação.',
    facial: 'Olá, Laila! Tenho interesse em harmonização facial e gostaria de agendar uma avaliação.',
    lips: 'Olá, Laila! Tenho interesse em preenchimento labial e gostaria de agendar uma avaliação.',
  },
};

export type WhatsappMessageKey = keyof typeof WHATSAPP.messages;

export interface Service {
  readonly id: 'facial' | 'lips';
  readonly name: string;
  readonly anchor: string;
  readonly schemaDescription: string;
}

/** Serviços confirmados. Outros procedimentos entram só após confirmação da Laila. */
export const SERVICES: readonly Service[] = [
  {
    id: 'facial',
    name: 'Harmonização facial',
    anchor: 'harmonizacao',
    schemaDescription:
      'Avaliação global do rosto e planejamento individual de procedimentos estéticos faciais, com foco em naturalidade e proporção.',
  },
  {
    id: 'lips',
    name: 'Preenchimento labial',
    anchor: 'labios',
    schemaDescription:
      'Preenchimento labial com ácido hialurônico para contorno, hidratação e volume proporcional ao rosto. A indicação é definida na avaliação.',
  },
];

/**
 * TODO: procedimentos de harmonização confirmados pela Laila (nomes genéricos, nunca marcas).
 * Ex.: 'Toxina botulínica', 'Bioestimulador de colágeno'. Lista vazia = bloco oculto.
 */
export const CONFIRMED_FACIAL_PROCEDURES: readonly string[] = [];

/**
 * Pilares da harmonização (lista com scroll da seção). Imagens: os 3 painéis enviados pelo usuário
 * (public/harmonizacao-pilares.png), recortados só na foto, 546x530 = formato da moldura.
 * Imagens ilustrativas: os textos alternativos não identificam as pessoas como a Laila nem como pacientes reais.
 */
export const FACIAL_PILLARS = [
  {
    title: 'Avaliação global',
    text: 'O rosto é observado como um todo: proporções, expressões e a forma como você se vê. Nada é analisado isoladamente.',
    image: 'img/facial-avaliacao',
    widths: [546],
    width: 546,
    height: 530,
    alt: 'Profissional observa o rosto de uma mulher, com as mãos apoiadas suavemente na linha da mandíbula',
  },
  {
    title: 'Planejamento individual',
    text: 'Cada plano é desenhado para uma única mulher. A indicação, as etapas e o ritmo são definidos na avaliação.',
    image: 'img/facial-planejamento',
    widths: [546],
    width: 546,
    height: 530,
    alt: 'Mulher acompanha o planejamento do rosto num tablet, explicado pela profissional',
  },
  {
    title: 'Naturalidade',
    text: 'Realçar traços que já são seus, com respeito à sua história. Sem padrão imposto, sem exagero.',
    image: 'img/facial-naturalidade',
    widths: [546],
    width: 546,
    height: 530,
    alt: 'Mulher de cabelos castanhos ondulados, com a mão no rosto e um sorriso leve',
  },
] as const;

export const NAV = [
  { label: 'Harmonização', anchor: 'harmonizacao' },
  { label: 'Lábios', anchor: 'labios' },
  { label: 'Resultados', anchor: 'resultados' },
  { label: 'Sobre', anchor: 'sobre' },
  { label: 'Novo espaço', anchor: 'novo-espaco' },
  { label: 'Dúvidas', anchor: 'duvidas' },
] as const;

export const JOURNEY = [
  { title: 'Avaliação e escuta', text: 'Uma conversa sem pressa sobre o que você sente ao se olhar no espelho, seu histórico e suas expectativas.' },
  { title: 'Planejamento individual', text: 'Com base na avaliação, um plano pensado para o seu rosto, explicado com clareza, etapa por etapa.' },
  { title: 'Procedimento com segurança', text: 'Realizado com técnica, ambiente preparado e atenção a cada detalhe, do início ao fim.' },
  { title: 'Acompanhamento e retorno', text: 'O cuidado continua depois: orientações, retorno e acompanhamento da sua evolução.' },
] as const;

/** TODO: revisão da Laila em todas as respostas. */
export const FAQ = [
  {
    q: 'Harmonização facial deixa o rosto artificial?',
    a: 'Não precisa ser assim. A proposta aqui é respeitar as proporções e a identidade de cada mulher, com planejamento individual e procedimentos indicados com critério. Cada caso é avaliado individualmente.',
  },
  {
    q: 'Quem pode fazer harmonização facial?',
    a: 'A indicação depende de uma avaliação presencial, que considera saúde, histórico, expectativas e características do rosto. Existem situações em que o procedimento não é indicado ou precisa ser adiado. Cada caso é avaliado individualmente.',
  },
  {
    q: 'Preenchimento labial dói?',
    a: 'A sensibilidade varia de pessoa para pessoa. Existem recursos para deixar o procedimento mais confortável, que são explicados na consulta. Cada caso é avaliado individualmente.',
  },
  {
    q: 'Quanto tempo dura o preenchimento labial?',
    a: 'A duração varia de pessoa para pessoa, conforme o organismo, o produto utilizado e os hábitos de cada paciente. Na avaliação, você recebe as orientações para o seu caso. Cada caso é avaliado individualmente.',
  },
  {
    q: 'O preenchimento labial fica natural?',
    a: 'O objetivo é um resultado proporcional ao seu rosto, trabalhando contorno, hidratação e volume com moderação. O planejamento é feito junto com você. Cada caso é avaliado individualmente.',
  },
  {
    q: 'Como é a primeira avaliação?',
    a: 'É uma conversa com escuta atenta sobre o que você deseja, seu histórico de saúde e a análise do rosto como um todo. Ao final, você recebe as orientações e o planejamento indicado. Cada caso é avaliado individualmente.',
  },
  {
    q: 'Onde fica a clínica?',
    a: `No novo espaço da Laila Thomé Clinic: ${ADDRESS.full}. O agendamento é feito pelo WhatsApp.`,
  },
] as const;
