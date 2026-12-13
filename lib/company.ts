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

  /**
   * Endereço conforme o Google Business Profile (12/12/2026): "R. Lucas Rodrigues, 18 - loja".
   * O Google exibe "R." para "Rua". O CNPJ registra "Loja A": se a loja for mesmo a "A",
   * corrija primeiro no perfil do Google e depois aqui, para os dois seguirem iguais.
   */
  address: {
    street: "Rua Lucas Rodrigues, 18 - Loja",
    neighborhood: "Parada de Lucas",
    city: "Rio de Janeiro",
    state: "RJ",
    postalCode: "21250-410",
    country: "BR",
  },

  /** Coordenadas do pino no Google Maps (confirmado em 12/12/2026). */
  geo: { latitude: -22.8177615, longitude: -43.3013222 } as null | { latitude: number; longitude: number },

  /**
   * Primeiro da lista é o principal (schema, OG, contato) e é o telefone do perfil do Google.
   * (21) 3193-1221 confirmado no Instagram oficial e nas artes da empresa (12/12/2026).
   * (21) 4104-3626 só aparece no letreiro antigo da fachada: fora até a empresa confirmar.
   */
  phones: ["(21) 96651-8055", "(21) 3193-1221"],

  /** WhatsApp do Instagram oficial (wa.me/5521966518055) e do perfil do Google. */
  whatsapp: "5521966518055",

  /** [PREENCHER] E-mail público de contato (também usado na política de privacidade). */
  email: "",

  /** Horário do perfil do Google (12/12/2026). Sábado e domingo fechado. */
  openingHours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
  ] as OpeningHours[],
  /** Texto exibido no rodapé/contato enquanto o horário não for preenchido. */
  openingHoursFallback: "Consulte o horário pelo telefone",

  social: {
    /** Link oficial, o mesmo do perfil do Google. */
    instagram: "https://www.instagram.com/prosperarrefrigeracaos/",
    /** [PREENCHER] URL completa. */
    facebook: "",
  },

  /** Perfil no Google Maps (CID do Google Business Profile). */
  googleBusinessProfileUrl: "https://maps.google.com/?cid=14925887328517250949",
  /**
   * Link de avaliação pelo Place ID (ChIJNbEntzJ7mQARhV_GzXFnI88). Funciona como o g.page/r/.../review;
   * o link curto só aparece no painel do dono do perfil. Usado no QR code de pedido de avaliação.
   */
  googleReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJNbEntzJ7mQARhV_GzXFnI88",

  /**
   * Arquivos oficiais de marca de terceiros. Electrolux: só o arquivo do kit de autorizadas,
   * usado como selo conforme o manual. null = "Autorizada Electrolux" em texto.
   */
  brandAssets: {
    electroluxLogo: null as null | { src: string; width: number; height: number },
  },

  brands: {
    primary: "Electrolux",
    /**
     * Outras marcas atendidas. Brastemp e Consul: o dono publicou no perfil do Google (03/08/2026)
     * que a loja passou a atender as duas, como autorizada, com venda de peças.
     * O site cita só "também consertamos" até a autorização Whirlpool ser confirmada por escrito.
     */
    others: ["Brastemp", "Consul"] as string[],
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
      text: "Você sabe onde nos encontrar: Rua Lucas Rodrigues, 18, em Parada de Lucas.",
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
    storefront: "/images/loja-fachada.jpg" as string | null, // fachada, foto do dono no perfil do Google
    team: "/images/equipe.jpg" as string | null, // equipe na loja, foto do dono no perfil do Google
    parts: null as string | null, // ex.: "/images/pecas-balcao.jpg"
  },

  /** Depoimentos reais apenas. Array vazio = seção escondida. Não invente. */
  testimonials: [] as Testimonial[],
} as const;

export const brandLabel = company.isAuthorized
  ? "Assistência técnica autorizada Electrolux"
  : "Assistência técnica para Electrolux";

/** "Assistência técnica..." → "assistência técnica..." sem rebaixar nomes próprios. */
export function lowerFirst(text: string): string {
  return text.charAt(0).toLowerCase() + text.slice(1);
}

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
