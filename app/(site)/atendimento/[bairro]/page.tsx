import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { neighborhoods, getNeighborhood } from "@/content/neighborhoods";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { FAQ } from "@/components/FAQ";
import { CtaWhatsApp } from "@/components/CtaWhatsApp";
import { CtaBand } from "@/components/CtaBand";
import { ServiceGrid } from "@/components/ServiceGrid";
import { company, fullAddress } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";

type Params = { bairro: string };

/** Só bairros confirmados em content/neighborhoods geram página. Qualquer outro slug = 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return neighborhoods.map((n) => ({ bairro: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { bairro } = await params;
  const n = getNeighborhood(bairro);
  if (!n) return {};
  return pageMetadata({ title: n.title, description: n.description, path: `/atendimento/${n.slug}` });
}

export default async function NeighborhoodPage({ params }: { params: Promise<Params> }) {
  const { bairro } = await params;
  const n = getNeighborhood(bairro);
  if (!n) notFound();
  const path = `/atendimento/${n.slug}`;

  return (
    <>
      <Breadcrumbs items={[{ name: `Atendimento em ${n.name}`, path }]} />
      <section className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <h1 className="text-3xl leading-tight font-bold text-brand-900 md:text-4xl">{n.h1}</h1>
        <div className="prose-p mt-4 max-w-3xl text-lg text-slate-700">
          {n.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <dl className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-sm text-slate-600">Distância da loja</dt>
            <dd className="font-semibold text-brand-900">{n.distanceFromStore}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-sm text-slate-600">Prazo de visita</dt>
            <dd className="font-semibold text-brand-900">{n.visitTime}</dd>
          </div>
        </dl>
        {n.localReferences.length > 0 && (
          <p className="mt-6 max-w-3xl text-slate-700">
            <strong>Referências atendidas:</strong> {n.localReferences.join(", ")}.
          </p>
        )}
        <p className="mt-4 text-slate-700">
          Loja {company.name}: {fullAddress}.
        </p>
        <div className="mt-6">
          <CtaWhatsApp origin={path} subject={`atendimento em ${n.name}`} />
        </div>
      </section>
      <Section title="Serviços" tone="muted">
        <ServiceGrid />
      </Section>
      {n.faq.length > 0 && (
        <Section title="Perguntas frequentes">
          <FAQ items={n.faq} />
        </Section>
      )}
      <CtaBand origin={path} subject={`atendimento em ${n.name}`} />
    </>
  );
}
