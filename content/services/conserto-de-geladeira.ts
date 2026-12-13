import type { Service } from "../types";

export const geladeira: Service = {
  slug: "conserto-de-geladeira",
  name: "Geladeira",
  serviceType: "Conserto de geladeira",
  title: "Conserto de geladeira Electrolux no RJ",
  description:
    "Conserto de geladeira Electrolux frost free e degelo no Rio de Janeiro. Geladeira não gela, faz barulho ou acumula gelo? Orçamento na loja em Parada de Lucas ou em domicílio.",
  h1: "Conserto de geladeira Electrolux no Rio de Janeiro",
  summary: "Frost free, degelo e duplex. Geladeira que não gela, faz barulho ou acumula gelo.",
  intro: [
    "Geladeira parada é comida estragada e rotina bagunçada. A Prosperar Refrigeração faz o diagnóstico e o conserto de geladeiras Electrolux, frost free e degelo, na loja em Parada de Lucas ou no seu endereço.",
    "Antes de qualquer serviço você recebe o orçamento com o defeito encontrado e as peças necessárias. Sem surpresa no final.",
  ],
  symptoms: [
    { title: "Geladeira não gela", text: "Freezer funciona e o refrigerador não, ou nenhum dos dois gela. Pode ser sensor, ventilador, placa, termostato, vazamento de gás ou compressor." },
    { title: "Acúmulo de gelo no frost free", text: "Gelo no fundo do freezer indica falha no sistema de degelo: resistência, sensor ou placa de controle." },
    { title: "Barulho alto ou estalos", text: "Ruído no ventilador, compressor batendo ou estalos fora do normal costumam ter conserto simples quando tratados cedo." },
    { title: "Água no chão ou dentro da geladeira", text: "Dreno entupido ou bandeja deslocada. Ignorar pode danificar o piso e a parte elétrica." },
    { title: "Liga e desliga toda hora", text: "Ciclos curtos indicam problema de termostato, sensor, relé ou alimentação elétrica." },
    { title: "Borracha da porta ressecada", text: "Vedação ruim faz o motor trabalhar mais, aumenta a conta de luz e forma gelo." },
  ],
  whatWeDo: [
    "Diagnóstico do sistema de refrigeração e da parte elétrica",
    "Troca de sensores, termostatos, resistências e ventiladores",
    "Reparo e troca de placa eletrônica",
    "Localização de vazamento e recarga de gás refrigerante",
    "Troca de compressor",
    "Troca de borracha de vedação da porta",
    "Desentupimento do dreno",
  ],
  faq: [
    { question: "Vale a pena consertar minha geladeira ou é melhor comprar outra?", answer: "Depende do defeito e da idade do aparelho. Sensor, ventilador, borracha e resistência costumam ter conserto de custo baixo perto do preço de uma geladeira nova. Depois do diagnóstico explicamos as opções para você decidir." },
    { question: "Vocês buscam a geladeira em casa?", answer: "Fazemos visita técnica em domicílio e a maioria dos reparos é feita no local. Quando precisa de bancada, combinamos a melhor forma com você." },
    { question: "Minha geladeira ainda está na garantia Electrolux. O que faço?", answer: "Produto dentro da garantia de fábrica deve ser atendido pelo canal oficial da Electrolux. Veja o passo a passo na nossa página sobre garantia." },
    { question: "Quanto custa o conserto?", answer: "O valor depende do defeito e da peça. Por isso fazemos o diagnóstico e passamos o orçamento antes de qualquer serviço." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-geladeira.jpg", alt: "Técnico da Prosperar Refrigeração fazendo manutenção em geladeira" },
};
