/**
 * Fonte única dos dados da empresa (NAP: nome, endereço, telefone).
 * Alimenta schema JSON-LD, rodapé, contato, WhatsApp e e-mails.
 *
 * Tudo marcado com [PREENCHER] ou [CONFIRMAR] está listado em TODO-DADOS.md.
 * O NAP aqui deve ser IDÊNTICO ao do Google Business Profile.
 */

export type Testimonial = {
  name: string;
  neighborhood?: string;
  text: string;
  /** Data do atendimento, ISO (AAAA-MM-DD). */
  date: string;
  /** Link da avaliação original (Google), se houver. */
  sourceUrl?: string;
};

export type OpeningHours = {
  /** Schema.org: Monday, Tuesday, ... */
  days: string[];
  opens: string;
  closes: string;
};

export const company = {
  name: "Prosperar Refrigeração",
  legalName: "Prosperar Refrigeração Ltda",
  cnpj: "26.153.439/0001-48",
  foundingDate: "2016-08-31",
  foundingYear: 2016,

  /**
   * Autorização Electrolux CONFIRMADA pelo cliente (13/12/2026).
   * Uso da marca: só nominal (texto). Logo, selo e cores da Electrolux somente
   * conforme o manual de marca para autorizadas, fornecido pela Electrolux [PREENCHER: anexar manual].
   * false = "Assistência técnica para Electrolux".
   */
  isAuthorized: true,

  address: {
    street: "Rua Lucas Rodrigues, 18, Loja A",
    neighborhood: "Parada de Lucas",
    city: "Rio de Janeiro",
    state: "RJ",
    postalCode: "21250-410",
    country: "BR",
  },

  /** [PREENCHER] Coordenadas exatas da loja (copiar do Google Maps). null = fora do schema. */
  geo: null as null | { latitude: number; longitude: number },

  /** [CONFIRMAR] Os dois números ainda atendem? Primeiro da lista é o principal. */
  phones: ["(21) 3193-1221", "(21) 4104-3626"],

  /** [PREENCHER] Somente dígitos com DDI e DDD, ex.: "5521999999999". Vazio = CTAs levam ao formulário. */
  whatsapp: "",

  /** [PREENCHER] E-mail público de contato (também usado na política de privacidade). */
  email: "",

  /** [PREENCHER] Horário de funcionamento. Vazio = não aparece no site nem no schema. */
  openingHours: [] as OpeningHours[],
  /** Texto exibido no rodapé/contato enquanto o horário não for preenchido. */
  openingHoursFallback: "Consulte o horário pelo telefone",

  social: {
    /** [PREENCHER] URL completa. */
    instagram: "",
    /** [PREENCHER] URL completa. */
    facebook: "",
  },

  /** [PREENCHER] Link do perfil no Google (Google Business Profile / Maps). */
  googleBusinessProfileUrl: "",
  /** [PREENCHER] Link curto de avaliação (g.page/r/.../review). Usado no QR code de pedido de avaliação. */
  googleReviewUrl: "",

  brands: {
    primary: "Electrolux",
    /**
     * [CONFIRMAR] Outras marcas atendidas (só conserto, não autorizada).
     * Candidatas: "Brastemp", "Consul". Deixe vazio até confirmar.
     */
    others: [] as string[],
  },

  /** Atende na loja e em domicílio. */
  serviceModes: ["Na loja", "Em domicílio"] as const,

  /**
   * [PREENCHER] Bairros atendidos em domicílio (confirmados).
   * Sugestão a validar: Parada de Lucas, Vigário Geral, Penha, Olaria, Brás de Pina,
   * Cordovil, Irajá, Vila da Penha, Duque de Caxias.
   * Páginas /atendimento/[bairro] só existem para bairros com conteúdo em content/neighborhoods.
   */
  serviceAreas: [] as string[],

  /**
   * [PREENCHER] Diferenciais. Os itens abaixo derivam de dados já informados;
   * acrescente os reais (garantia do serviço, prazo de visita, técnicos, etc.).
   */
  differentials: [
    {
      title: "Desde 2016",
      text: "Empresa aberta em 2016, com CNPJ ativo e loja física na Zona Norte do Rio.",
    },
    {
      title: "Loja física em Parada de Lucas",
      text: "Você sabe onde nos encontrar: Rua Lucas Rodrigues, 18, Loja A.",
    },
    {
      title: "Na loja ou em domicílio",
      text: "Traga o aparelho até a loja ou peça a visita técnica no seu endereço.",
    },
    // [CONFIRMAR] prática de orçamento aprovado antes do serviço
    {
      title: "Orçamento antes do conserto",
      text: "Você aprova o orçamento antes de qualquer serviço ser executado.",
    },
  ],

  /**
   * [PREENCHER] Fotos reais em public/images (JPG 1200x800). null = o site usa a arte gráfica no lugar.
   * Nada de imagens do Google ou do fabricante.
   */
  photos: {
    storefront: null as string | null, // ex.: "/images/loja-fachada.jpg"
    team: null as string | null, // ex.: "/images/equipe.jpg"
    parts: null as string | null, // ex.: "/images/pecas-balcao.jpg"
  },

  /** Depoimentos reais apenas. Array vazio = seção escondida. Não invente. */
  testimonials: [] as Testimonial[],
} as const;

export const brandLabel = company.isAuthorized
  ? "Assistência técnica autorizada Electrolux"
  : "Assistência técnica para Electrolux";

export const fullAddress = `${company.address.street}, ${company.address.neighborhood}, ${company.address.city}/${company.address.state}, CEP ${company.address.postalCode}`;

export const mapsQuery = encodeURIComponent(
  `${company.name}, ${company.address.street}, ${company.address.neighborhood}, ${company.address.city} - ${company.address.state}, ${company.address.postalCode}`,
);

/** H1 da home: serviço + região. */
export const homeH1 = company.isAuthorized
  ? "Assistência técnica autorizada Electrolux na Zona Norte do Rio"
  : "Assistência técnica para Electrolux na Zona Norte do Rio";

export function phoneHref(phone: string): string {
  return `tel:+55${phone.replace(/\D/g, "")}`;
}

/** Formato E.164 para schema.org. */
export function phoneE164(phone: string): string {
  return `+55${phone.replace(/\D/g, "")}`;
}

export const hasWhatsApp = company.whatsapp.length >= 12;

/**
 * Link do WhatsApp com mensagem preenchida incluindo a página de origem.
 * Sem número configurado, cai no formulário de orçamento.
 */
export function whatsappHref(origin: string, subject?: string): string {
  if (!hasWhatsApp) return "/contato#orcamento";
  const text = subject
    ? `Olá! Quero um orçamento: ${subject}. (Vim pela página ${origin})`
    : `Olá! Quero um orçamento. (Vim pela página ${origin})`;
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const ctaLabel = hasWhatsApp ? "Pedir orçamento no WhatsApp" : "Pedir orçamento";
