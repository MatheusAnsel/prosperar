import type { Metadata } from "next";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { ServiceGrid } from "@/components/ServiceGrid";
import { BrandStrip } from "@/components/BrandStrip";
import { Differentials } from "@/components/Differentials";
import { AreaMap } from "@/components/AreaMap";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { CtaBand } from "@/components/CtaBand";
import { TrustBar } from "@/components/TrustBar";
import { HowItWorks } from "@/components/HowItWorks";
import { TeamBand } from "@/components/TeamBand";
import { company, brandLabel } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import type { Faq } from "@/content/types";

export const metadata: Metadata = pageMetadata({
  title: `${brandLabel} na Zona Norte do RJ | ${company.name}`,
  description: `${brandLabel} em Parada de Lucas, Zona Norte do Rio. Conserto de geladeira, freezer, máquina de lavar, lava e seca, micro-ondas e ar-condicionado. Na loja ou em domicílio.`,
  path: "/",
  absoluteTitle: true,
});

const faq: Faq[] = [
  {
    question: "Onde fica a loja da Prosperar Refrigeração?",
    answer: `Na ${company.address.street}, ${company.address.neighborhood}, Rio de Janeiro/RJ, CEP ${company.address.postalCode}.`,
  },
  {
    question: "Vocês atendem em domicílio?",
    answer: "Sim. Atendemos na loja e em domicílio. Informe seu bairro ao pedir o orçamento para confirmarmos a visita.",
  },
  {
    question: "Meu aparelho Electrolux está na garantia. Como faço?",
    answer: "Abra o chamado pelo canal oficial da Electrolux. Fora da garantia de fábrica, o orçamento é direto com a Prosperar. Veja os detalhes na página de garantia.",
  },
  {
    question: "Quanto custa o conserto?",
    answer: "Depende do defeito e das peças. Fazemos o diagnóstico e passamos o orçamento antes de qualquer serviço.",
  },
  {
    question: "Vocês vendem peças originais?",
    answer: "Sim. Envie o modelo do aparelho e, se tiver, o código ou a foto da peça pela página de peças originais.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Section
        id="servicos"
        title="Serviços"
        subtitle="Diagnóstico, orçamento e conserto de eletrodomésticos Electrolux e manutenção de ar-condicionado."
      >
        <ServiceGrid />
        <p className="mt-6 text-slate-700">
          Precisa de peça? Veja a <Link href="/pecas-originais" className="font-semibold text-brand-700 underline">venda de peças originais</Link>.
        </p>
      </Section>

      <Section title="Como funciona" tone="muted">
        <HowItWorks />
      </Section>

      <TeamBand />

      <Section title="Marcas">
        <div className="grid gap-6 md:grid-cols-2">
          <BrandStrip />
          <div className="rounded-md border-l-4 border-tag bg-brand-50 p-6">
            <h3 className="font-semibold text-brand-900">Aparelho na garantia de fábrica?</h3>
            <p className="mt-2 text-slate-700">
              Produto Electrolux dentro da garantia deve ter o chamado aberto pelo canal oficial da Electrolux. Fora da
              garantia, o orçamento é direto com a gente.
            </p>
            <Link href="/garantia-electrolux" className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
              Como acionar a garantia
            </Link>
          </div>
        </div>
      </Section>

      <Section title={`Por que a ${company.name}`} tone="muted">
        <Differentials />
      </Section>

      <Section id="area-atendida" title="Área atendida">
        <AreaMap />
      </Section>

      <Testimonials />

      <Section title="Perguntas frequentes" tone="muted">
        <FAQ items={faq} />
      </Section>

      <CtaBand origin="/" />
    </>
  );
}
