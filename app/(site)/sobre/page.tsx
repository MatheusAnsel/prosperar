import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { Differentials } from "@/components/Differentials";
import { CtaBand } from "@/components/CtaBand";
import { company, brandLabel, fullAddress, lowerFirst } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import { MediaPanel } from "@/components/MediaPanel";

const path = "/sobre";

export const metadata: Metadata = pageMetadata({
  title: "Sobre a Prosperar Refrigeração",
  description: `${company.name}: ${lowerFirst(brandLabel)} em Parada de Lucas, Rio de Janeiro, desde ${company.foundingYear}. CNPJ ${company.cnpj}.`,
  path,
});

export default function SobrePage() {
  return (
    <>
      <Breadcrumbs items={[{ name: "Sobre", path }]} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <h1 className="text-3xl leading-tight font-bold text-brand-900 md:text-4xl">Sobre a {company.name}</h1>
          <div className="prose-p mt-4 text-lg text-slate-700">
            <p>
              A {company.name} atua desde {company.foundingYear} com conserto de eletrodomésticos e refrigeração na Zona
              Norte do Rio de Janeiro. Somos {lowerFirst(brandLabel)}, com loja em {company.address.neighborhood}.
            </p>
            <p>
              Atendemos na loja e em domicílio: geladeira, freezer, máquina de lavar, lava e seca, micro-ondas e
              ar-condicionado, além da venda de peças originais.
            </p>
            {/* [PREENCHER] História da empresa, fundadores, equipe técnica, certificações. */}
          </div>
        </div>
        <MediaPanel
          photo={company.photos.team ? { src: company.photos.team, alt: `Equipe da ${company.name}` } : null}
          icon="default"
          title={`Desde ${company.foundingYear} em ${company.address.neighborhood}`}
          items={["Loja física", "Na loja ou em domicílio", brandLabel]}
          priority
        />
      </section>

      <Section title="Diferenciais" tone="muted">
        <Differentials />
      </Section>

      <Section title="Dados da empresa">
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Razão social", company.legalName],
            ["CNPJ", company.cnpj],
            ["Fundação", "31/08/2016"],
            ["Endereço", fullAddress],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-slate-50 p-4">
              <dt className="text-sm text-slate-600">{k}</dt>
              <dd className="font-semibold text-brand-900">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <CtaBand origin={path} />
    </>
  );
}
