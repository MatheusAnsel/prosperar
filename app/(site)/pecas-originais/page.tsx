import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { FAQ } from "@/components/FAQ";
import { CtaWhatsApp } from "@/components/CtaWhatsApp";
import { company, fullAddress } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import type { Faq } from "@/content/types";
import { PartForm } from "@/components/forms/PartForm";
import { MediaPanel } from "@/components/MediaPanel";

const path = "/pecas-originais";

export const metadata: Metadata = pageMetadata({
  title: "Peças originais Electrolux no RJ",
  description:
    "Venda de peças originais Electrolux no Rio de Janeiro: placas, sensores, borrachas, bombas, resistências e mais. Envie o modelo e a foto da peça e receba o orçamento.",
  path,
});

const faq: Faq[] = [
  {
    question: "Como descubro o código da peça?",
    answer: "O código costuma estar impresso na própria peça ou numa etiqueta. Se não encontrar, envie o modelo do aparelho (etiqueta na lateral ou atrás) e uma foto da peça.",
  },
  {
    question: "Onde fica o modelo do aparelho?",
    answer: "Na etiqueta de identificação: geladeira e freezer, na parede interna ou atrás; máquina de lavar, atrás ou na tampa; micro-ondas, atrás ou na lateral da porta.",
  },
  {
    question: "Vocês instalam a peça?",
    answer: "Sim. Se preferir, fazemos a instalação com diagnóstico, na loja ou em domicílio.",
  },
  {
    question: "Posso retirar na loja?",
    answer: `Sim, na ${fullAddress}.`,
  },
];

export default function PecasPage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Peças originais", path }]} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <h1 className="text-3xl leading-tight font-bold text-brand-900 md:text-4xl">Peças originais Electrolux no Rio de Janeiro</h1>
          <p className="mt-4 text-lg text-slate-700">
            Placas eletrônicas, sensores, termostatos, resistências, borrachas de porta, bombas de drenagem, válvulas e
            outras peças para geladeira, freezer, máquina de lavar, lava e seca e micro-ondas.
          </p>
          <p className="mt-4 text-slate-700">
            Envie o modelo do aparelho e, se tiver, o código ou a foto da peça. Retirada na loja em{" "}
            {company.address.neighborhood} ou instalação pela nossa equipe.
          </p>
          <div className="mt-6">
            <CtaWhatsApp origin={path} subject="peça original" label="Consultar peça no WhatsApp" />
          </div>
        </div>
        <MediaPanel
          photo={company.photos.parts ? { src: company.photos.parts, alt: `Balcão de peças originais da ${company.name}` } : null}
          icon="pecas"
          title="Peças originais Electrolux"
          items={["Placas", "Sensores", "Borrachas", "Bombas", "Resistências"]}
          priority
        />
      </section>

      <Section id="pedido-de-peca" title="Pedir orçamento de peça" tone="muted">
        <PartForm />
      </Section>

      <Section title="Perguntas frequentes">
        <FAQ items={faq} />
      </Section>
    </>
  );
}
