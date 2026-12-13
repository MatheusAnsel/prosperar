import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { FAQ } from "@/components/FAQ";
import { CtaBand } from "@/components/CtaBand";
import { company, brandLabel } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import type { Faq } from "@/content/types";

const path = "/garantia-electrolux";

export const metadata: Metadata = pageMetadata({
  title: "Garantia Electrolux: como acionar a assistência técnica",
  description:
    "Seu eletrodoméstico Electrolux está na garantia? Veja como acionar a garantia pelo canal oficial e quando o orçamento é feito direto com a Prosperar Refrigeração.",
  path,
});

// [CONFIRMAR] fluxo de garantia com a empresa.
const faq: Faq[] = [
  {
    question: "Como sei se meu aparelho está na garantia?",
    answer: "Confira a data da nota fiscal de compra e o prazo informado no certificado de garantia ou no manual do produto. Guarde a nota fiscal: ela é exigida para o atendimento em garantia.",
  },
  {
    question: "Posso levar o aparelho na garantia direto na loja?",
    answer: "O atendimento em garantia começa com o chamado aberto no canal oficial da Electrolux, que registra o pedido e direciona o atendimento. Sem esse registro, o serviço é tratado como fora da garantia.",
  },
  {
    question: "O que a garantia não cobre?",
    answer: "Em geral, danos por mau uso, instalação inadequada, variação na rede elétrica, quedas e peças de desgaste natural ficam fora. As condições exatas estão no certificado de garantia do produto.",
  },
  {
    question: "Meu aparelho saiu da garantia. E agora?",
    answer: "Fora da garantia de fábrica, o orçamento é feito direto com a Prosperar: diagnóstico, orçamento e conserto com sua aprovação.",
  },
  {
    question: "O conserto fora da garantia tem garantia?",
    answer: "Sim. Os serviços têm a garantia prevista no Código de Defesa do Consumidor. O prazo e o que ela cobre constam no orçamento e na nota do serviço.",
  },
];

export default function GarantiaPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Garantia Electrolux", path }]} />
      <section className="mx-auto max-w-4xl px-4 py-8 md:py-12">
        <p className="inline-block rounded-sm bg-tag px-2.5 py-1 text-sm font-bold text-brand-900">{brandLabel}</p>
        <h1 className="mt-4 font-display text-4xl text-brand-900 md:text-6xl">
          Garantia Electrolux: como acionar a assistência técnica
        </h1>
        <p className="mt-4 text-lg text-slate-700">
          O caminho depende de o seu aparelho estar ou não dentro do prazo de garantia de fábrica.
        </p>
      </section>

      <Section tone="muted">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-bold text-brand-900">Dentro da garantia de fábrica</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
              <li>Separe a nota fiscal de compra e o modelo e número de série (etiqueta no aparelho).</li>
              <li>
                Abra o chamado pelo canal oficial de atendimento da Electrolux (site{" "}
                <a href="https://www.electrolux.com.br/" rel="noopener" className="font-semibold text-brand-700 underline">
                  electrolux.com.br
                </a>
                , na área de suporte).
              </li>
              <li>A Electrolux registra o chamado e direciona o atendimento para uma assistência autorizada.</li>
              <li>Anote o número do protocolo para acompanhar.</li>
            </ol>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-xl font-bold text-brand-900">Fora da garantia</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-slate-700">
              <li>Peça o orçamento direto com a {company.name}, pelo WhatsApp, telefone ou formulário.</li>
              <li>Informe aparelho, modelo e o defeito. Uma foto ajuda.</li>
              <li>Fazemos o diagnóstico na loja ou em domicílio.</li>
              <li>Você aprova o orçamento antes do conserto.</li>
            </ol>
          </div>
        </div>
      </Section>

      <Section title="Garantia legal e garantia de fábrica">
        <div className="prose-p max-w-3xl text-slate-700">
          <p>
            O Código de Defesa do Consumidor garante 90 dias para reclamar de vícios em produtos duráveis (art. 26). A
            garantia oferecida pelo fabricante é complementar a esse prazo e tem as condições descritas no certificado que
            acompanha o produto.
          </p>
          <p>Em caso de dúvida sobre o prazo do seu aparelho, consulte o certificado de garantia ou o canal oficial da Electrolux.</p>
        </div>
      </Section>

      <Section title="Perguntas frequentes" tone="muted">
        <FAQ items={faq} />
      </Section>

      <CtaBand origin={path} subject="aparelho fora da garantia" title="Aparelho fora da garantia? Peça seu orçamento." />
    </>
  );
}
