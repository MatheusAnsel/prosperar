import type { Service } from "../types";

export const maquinaDeLavar: Service = {
  slug: "conserto-de-maquina-de-lavar",
  name: "Máquina de lavar",
  serviceType: "Conserto de máquina de lavar",
  title: "Conserto de máquina de lavar Electrolux no RJ",
  description:
    "Conserto de máquina de lavar Electrolux no Rio de Janeiro. Não centrifuga, está vazando ou mostra erro no painel? Orçamento na loja em Parada de Lucas ou em domicílio.",
  h1: "Conserto de máquina de lavar Electrolux",
  summary: "Não centrifuga, vaza, não puxa água ou mostra erro no painel.",
  intro: [
    "Máquina de lavar parada acumula roupa rápido. A Prosperar conserta lavadoras Electrolux de abertura superior e frontal, na loja ou na sua casa.",
    "Muitos defeitos têm causa simples, como filtro entupido ou sensor de nível. Fazemos o diagnóstico e passamos o orçamento antes de executar.",
  ],
  symptoms: [
    { title: "Não centrifuga", text: "Correia, atuador, sensor de tampa, motor ou placa. Também acontece com carga desbalanceada." },
    { title: "Vazando água", text: "Mangueira, válvula, bomba de drenagem ou vedação do cesto." },
    { title: "Não puxa água", text: "Registro fechado, filtro da entrada entupido, válvula de entrada ou pressostato." },
    { title: "Não drena (água fica parada)", text: "Bomba de drenagem travada por objeto ou com defeito, ou mangueira dobrada." },
    { title: "Erro no painel", text: "Código de erro aceso indica a área do problema. Anote o código e informe no pedido de orçamento." },
    { title: "Barulho forte ou trepidação", text: "Amortecedores, rolamento ou máquina fora de nível." },
  ],
  whatWeDo: [
    "Leitura e interpretação dos códigos de erro",
    "Troca de bomba de drenagem e válvula de entrada de água",
    "Troca de atuador, correia, amortecedores e rolamentos",
    "Reparo e troca de placa eletrônica e painel",
    "Troca de pressostato e sensor de tampa",
  ],
  faq: [
    { question: "Minha máquina mostra um código de erro. Vocês conseguem resolver?", answer: "Sim. O código ajuda a direcionar o diagnóstico. Informe o código e o modelo ao pedir o orçamento." },
    { question: "Vale consertar ou trocar a máquina?", answer: "A maioria dos defeitos comuns, como bomba, atuador e válvula, tem conserto bem mais barato que um aparelho novo. Depois do diagnóstico explicamos as opções." },
    { question: "O conserto é feito em casa?", answer: "A maior parte dos reparos é feita no local. Reparos em placa podem precisar de bancada." },
  ],
  // Foto real: descomente quando o arquivo existir em public/images (1200x800).
  // photo: { src: "/images/servico-maquina-de-lavar.jpg", alt: "Máquina de lavar aberta para conserto na Prosperar Refrigeração" },
};
