import type { Service } from "../types";

export const lavaESeca: Service = {
  slug: "conserto-de-lava-e-seca",
  name: "Lava e seca",
  serviceType: "Conserto de lava e seca",
  title: "Conserto de lava e seca Electrolux no RJ",
  description:
    "Conserto de lava e seca Electrolux no Rio de Janeiro. Não seca, não esquenta, trava a porta ou mostra erro? Orçamento na loja em Parada de Lucas ou em domicílio.",
  h1: "Conserto de lava e seca Electrolux no Rio de Janeiro",
  summary: "Não seca, trava a porta, vaza ou mostra erro no painel.",
  intro: [
    "A lava e seca junta duas funções numa máquina só, e o diagnóstico precisa olhar as duas. Atendemos lava e seca Electrolux de abertura frontal, na loja ou em domicílio.",
    "Você recebe o orçamento com o defeito e as peças antes de qualquer reparo.",
  ],
  symptoms: [
    { title: "Lava mas não seca", text: "Resistência de secagem, termostato, ventilador ou sensor de temperatura." },
    { title: "Porta não abre ou não trava", text: "Trava elétrica da porta com defeito ou água retida no cesto." },
    { title: "Vazamento pela porta", text: "Borracha (fole) da porta rasgada ou ressecada." },
    { title: "Não drena", text: "Filtro da bomba entupido ou bomba de drenagem com defeito." },
    { title: "Erro no painel", text: "Anote o código exibido. Ele indica o sistema com falha." },
  ],
  whatWeDo: [
    "Diagnóstico das funções de lavagem e secagem",
    "Troca de resistência, termostato e sensores",
    "Troca de trava da porta e fole de vedação",
    "Limpeza e troca da bomba de drenagem",
    "Reparo e troca de placa eletrônica",
  ],
  faq: [
    { question: "Por que a lava e seca não seca direito?", answer: "Além de defeito em resistência ou sensor, excesso de roupa e filtro sujo prejudicam a secagem. O diagnóstico mostra a causa." },
    { question: "A porta travou com roupa dentro. O que faço?", answer: "Desligue a máquina, espere alguns minutos e tente de novo. Se continuar travada ou com água, não force a porta e peça a visita." },
    { question: "Atendem lava e seca na garantia?", answer: "Produto na garantia de fábrica deve ser atendido pelo canal oficial da Electrolux. Fora da garantia, o orçamento é direto com a Prosperar." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-lava-e-seca.jpg", alt: "Lava e seca de abertura frontal em manutenção" },
};
