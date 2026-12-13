import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { CtaWhatsApp } from "@/components/CtaWhatsApp";
import { PhoneLink } from "@/components/PhoneLink";
import { MapEmbed } from "@/components/MapEmbed";
import { company, fullAddress } from "@/lib/company";
import { formatOpeningHours } from "@/lib/hours";
import { pageMetadata } from "@/lib/metadata";
import { LeadForm } from "@/components/forms/LeadForm";

const path = "/contato";

export const metadata: Metadata = pageMetadata({
  title: "Contato e orçamento",
  description: `Fale com a ${company.name}: ${fullAddress}. Telefone ${company.phones[0]}. Peça seu orçamento.`,
  path,
});

export default function ContatoPage() {
  const hours = formatOpeningHours();
  return (
    <>
      <Breadcrumbs items={[{ name: "Contato", path }]} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <h1 className="text-3xl leading-tight font-bold text-brand-900 md:text-4xl">Contato e orçamento</h1>
          <dl className="mt-6 space-y-4 text-slate-700">
            <div>
              <dt className="text-sm text-slate-600">Endereço</dt>
              <dd className="font-semibold text-brand-900">{fullAddress}</dd>
            </div>
            <div>
              <dt className="text-sm text-slate-600">Telefones</dt>
              <dd>
                <ul>
                  {company.phones.map((p) => (
                    <li key={p}>
                      <PhoneLink phone={p} className="font-semibold text-brand-700 underline" />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            {company.email && (
              <div>
                <dt className="text-sm text-slate-600">E-mail</dt>
                <dd>
                  <a href={`mailto:${company.email}`} className="font-semibold text-brand-700 underline">{company.email}</a>
                </dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-slate-600">Horário</dt>
              <dd>{hours.length ? hours.join(" · ") : company.openingHoursFallback}</dd>
            </div>
          </dl>
          <div className="mt-6">
            <CtaWhatsApp origin={path} />
          </div>
        </div>
        <MapEmbed />
      </section>

      <Section id="orcamento" title="Pedir orçamento" subtitle="Preencha e retornamos pelo WhatsApp." tone="muted">
        <LeadForm />
      </Section>
    </>
  );
}
