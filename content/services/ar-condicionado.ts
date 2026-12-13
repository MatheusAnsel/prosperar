import type { Service } from "../types";

export const arCondicionado: Service = {
  slug: "ar-condicionado",
  name: "Ar-condicionado",
  serviceType: "Instalação e manutenção de ar-condicionado",
  title: "Instalação e manutenção de ar-condicionado na Zona Norte do RJ",
  description:
    "Instalação, manutenção e limpeza de ar-condicionado split e janela na Zona Norte do Rio de Janeiro. Ar não gela, pinga ou tem mau cheiro? Peça orçamento.",
  h1: "Instalação e manutenção de ar-condicionado na Zona Norte",
  summary: "Instalação, limpeza de split, manutenção preventiva e conserto.",
  intro: [
    "No calor do Rio, ar-condicionado com defeito não espera. A Prosperar faz instalação, limpeza, manutenção preventiva e conserto de aparelhos split e de janela na Zona Norte.",
    "A instalação correta (dimensionamento, tubulação, vácuo e dreno) evita a maioria dos problemas futuros. A limpeza periódica mantém o rendimento e a qualidade do ar.",
  ],
  symptoms: [
    { title: "Ar não gela", text: "Filtro sujo, falta de gás, capacitor ou problema na condensadora." },
    { title: "Pingando água dentro de casa", text: "Dreno entupido, mangueira mal posicionada ou evaporadora desnivelada." },
    { title: "Mau cheiro ao ligar", text: "Fungos e sujeira na serpentina e na bandeja. Resolve com limpeza completa." },
    { title: "Barulho na condensadora ou evaporadora", text: "Ventilador, suporte solto ou compressor." },
    { title: "Liga e desliga sozinho", text: "Sensor, placa, controle remoto ou instalação elétrica." },
  ],
  whatWeDo: [
    "Instalação de split e ar de janela",
    "Limpeza completa de split (evaporadora e condensadora)",
    "Manutenção preventiva",
    "Carga de gás e localização de vazamento",
    "Troca de capacitor, placa, sensor e ventilador",
    "Desinstalação e reinstalação",
  ],
  faq: [
    { question: "De quanto em quanto tempo devo limpar o split?", answer: "Os filtros podem ser lavados pelo próprio usuário com frequência. A limpeza completa, com desmontagem, depende do uso e do ambiente. Na visita indicamos o intervalo adequado para o seu caso." },
    { question: "Vocês fazem a instalação completa?", answer: "Sim, incluindo suporte, tubulação e dreno. Para o orçamento, informe a potência (BTUs) do aparelho e a distância entre a evaporadora e a condensadora." },
    { question: "Atendem ar-condicionado de outras marcas?", answer: "Informe a marca e o modelo no pedido de orçamento para confirmarmos o atendimento." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-ar-condicionado.jpg", alt: "Técnico fazendo limpeza de ar-condicionado split" },
};
