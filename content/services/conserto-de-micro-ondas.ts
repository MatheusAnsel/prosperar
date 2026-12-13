import type { Service } from "../types";

export const microOndas: Service = {
  slug: "conserto-de-micro-ondas",
  name: "Micro-ondas",
  serviceType: "Conserto de micro-ondas",
  title: "Conserto de micro-ondas Electrolux no RJ",
  description:
    "Conserto de micro-ondas Electrolux no Rio de Janeiro. Não esquenta, não liga, faz faísca ou o prato não gira? Orçamento na loja em Parada de Lucas.",
  h1: "Conserto de micro-ondas Electrolux",
  summary: "Não esquenta, não liga, faz faísca ou o prato não gira.",
  intro: [
    "O micro-ondas trabalha com alta tensão e capacitor que guarda carga mesmo desligado. Não abra o aparelho em casa. Traga até a loja em Parada de Lucas ou peça orçamento.",
    "Fazemos o diagnóstico e você aprova o orçamento antes do conserto.",
  ],
  symptoms: [
    { title: "Liga mas não esquenta", text: "Magnetron, diodo, capacitor ou fusível de alta tensão." },
    { title: "Não liga", text: "Fusível, microchaves da porta ou placa." },
    { title: "Faísca dentro do aparelho", text: "Mica (placa protetora) queimada ou suja, ou objeto metálico. Pare de usar até a avaliação." },
    { title: "Prato não gira", text: "Motor do prato ou acoplamento quebrado." },
    { title: "Painel não responde", text: "Membrana de teclas ou placa de controle." },
  ],
  whatWeDo: [
    "Troca de magnetron, diodo e capacitor de alta tensão",
    "Troca de fusíveis e microchaves da porta",
    "Troca da mica protetora",
    "Troca do motor do prato",
    "Reparo de painel e placa",
  ],
  note: "Segurança: o capacitor do micro-ondas pode manter carga elétrica perigosa mesmo com o aparelho desligado da tomada. Não abra a carcaça.",
  faq: [
    { question: "Vale a pena consertar micro-ondas?", answer: "Para defeitos como fusível, microchave, mica e motor do prato, quase sempre vale. Para magnetron em aparelhos mais simples, comparamos com o preço de um novo e você decide." },
    { question: "Preciso levar o micro-ondas até a loja?", answer: "Micro-ondas normalmente é consertado na bancada da loja, que tem os equipamentos de teste. Consulte a disponibilidade de visita para o seu caso." },
    { question: "Micro-ondas de embutir também?", answer: "Sim. Informe o modelo no pedido de orçamento para combinarmos a retirada." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-micro-ondas.jpg", alt: "Micro-ondas na bancada de conserto da Prosperar Refrigeração" },
};
