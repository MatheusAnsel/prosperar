import type { Service } from "../types";

export const freezer: Service = {
  slug: "conserto-de-freezer",
  name: "Freezer",
  serviceType: "Conserto de freezer",
  title: "Conserto de freezer no Rio de Janeiro",
  description:
    "Conserto de freezer vertical e horizontal no Rio de Janeiro. Freezer não congela, forma gelo demais ou não desliga? Orçamento na loja em Parada de Lucas ou em domicílio.",
  h1: "Conserto de freezer no Rio de Janeiro",
  summary: "Vertical e horizontal, doméstico e para comércio. Freezer que não congela ou não desliga.",
  intro: [
    "Freezer com defeito coloca em risco estoque de casa e de comércio. Fazemos o conserto de freezers verticais e horizontais Electrolux, na loja ou no local.",
    "O atendimento começa pelo diagnóstico. Você recebe o orçamento e decide antes de qualquer reparo.",
  ],
  symptoms: [
    { title: "Freezer não congela", text: "Pode ser termostato, falta de gás, compressor ou relé de partida." },
    { title: "Não desliga nunca", text: "Motor funcionando sem parar indica termostato com defeito, vedação ruim ou perda de gás." },
    { title: "Gelo excessivo nas paredes", text: "Borracha da porta sem vedação ou falha no degelo (nos modelos frost free)." },
    { title: "Desarma o disjuntor", text: "Curto na parte elétrica ou compressor em curto. Desligue da tomada e peça avaliação." },
    { title: "Lateral muito quente", text: "Normal até certo ponto. Calor excessivo com pouco frio indica problema no sistema de refrigeração." },
  ],
  whatWeDo: [
    "Diagnóstico elétrico e do sistema de refrigeração",
    "Troca de termostato, relé e protetor térmico",
    "Localização de vazamento e recarga de gás refrigerante",
    "Troca de compressor",
    "Troca de borracha de vedação",
  ],
  faq: [
    { question: "Vocês atendem freezer de comércio?", answer: "Atendemos freezers domésticos e horizontais usados em pequenos comércios. Informe o modelo no pedido de orçamento para confirmarmos." },
    { question: "Posso deixar o freezer ligado até a visita?", answer: "Se ele desarma o disjuntor, solta cheiro de queimado ou faz barulho anormal, desligue da tomada. Nos outros casos, mantenha a porta fechada para conservar o frio." },
    { question: "Quanto tempo demora o conserto?", answer: "Troca de termostato e relé costuma ser resolvida na visita. Recarga de gás e troca de compressor dependem da peça e são informadas no orçamento." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-freezer.jpg", alt: "Freezer horizontal em manutenção na Prosperar Refrigeração" },
};
