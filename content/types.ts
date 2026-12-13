export type Faq = { question: string; answer: string };

export type Service = {
  slug: string;
  /** Nome curto (menu, cards). */
  name: string;
  /** Tipo de serviço para o schema Service. */
  serviceType: string;
  title: string;
  description: string;
  h1: string;
  /** Resumo para o card da home. */
  summary: string;
  intro: string[];
  symptoms: { title: string; text: string }[];
  whatWeDo: string[];
  /** Observação opcional (ex.: garantia, segurança). */
  note?: string;
  faq: Faq[];
  /** Foto real do serviço. Sem foto, a página usa a ilustração. */
  photo?: { src: string; alt: string };
};

export type Neighborhood = {
  slug: string;
  name: string;
  title: string;
  description: string;
  h1: string;
  /** Distância aproximada da loja, ex.: "2 km". [PREENCHER por bairro] */
  distanceFromStore: string;
  /** Prazo de visita, ex.: "no mesmo dia, quando agendado até as 12h". [PREENCHER por bairro] */
  visitTime: string;
  /** Referências locais reais (ruas, pontos conhecidos). */
  localReferences: string[];
  /** Parágrafos próprios do bairro. Nada de texto genérico com o nome trocado. */
  body: string[];
  faq: Faq[];
};
