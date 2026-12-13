import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { services, getService } from "@/content/services";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/Section";
import { FAQ } from "@/components/FAQ";
import { CtaWhatsApp } from "@/components/CtaWhatsApp";
import { CtaBand } from "@/components/CtaBand";
import { PhoneLink } from "@/components/PhoneLink";
import { ServiceGrid } from "@/components/ServiceGrid";
import { JsonLd } from "@/components/JsonLd";
import { CheckIcon } from "@/components/icons";
import { brandLabel } from "@/lib/company";
import { pageMetadata } from "@/lib/metadata";
import { serviceSchema } from "@/lib/schema";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({ title: service.title, description: service.description, path: `/servicos/${slug}` });
}

export default async function ServicePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const path = `/servicos/${slug}`;

  return (
    <>
      <Breadcrumbs items={[{ name: service.serviceType, path }]} />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-8 md:grid-cols-2 md:py-12">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand-700 uppercase">{brandLabel}</p>
          <h1 className="mt-2 text-3xl leading-tight font-bold text-brand-900 md:text-4xl">{service.h1}</h1>
          <div className="prose-p mt-4 text-lg text-slate-700">
            {service.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaWhatsApp origin={path} subject={service.serviceType} />
            <PhoneLink className="justify-center rounded-lg border border-brand-700 px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50" />
          </div>
        </div>
        <Image
          src={service.image.src}
          alt={service.image.alt}
          width={1200}
          height={800}
          priority
          sizes="(min-width: 1152px) 544px, (min-width: 768px) 50vw, 100vw"
          className="rounded-xl"
        />
      </section>

      <Section title="Sintomas comuns" tone="muted">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.symptoms.map((s) => (
            <li key={s.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <h3 className="font-semibold text-brand-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-700">{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="O que a assistência faz">
        <ul className="grid gap-3 sm:grid-cols-2">
          {service.whatWeDo.map((item) => (
            <li key={item} className="flex gap-2 text-slate-700">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-wa" />
              {item}
            </li>
          ))}
        </ul>
        {service.note && (
          <p className="mt-6 rounded-lg border-l-4 border-accent bg-amber-50 p-4 text-slate-800">{service.note}</p>
        )}
        <p className="mt-6 text-slate-700">
          Aparelho na garantia de fábrica?{" "}
          <Link href="/garantia-electrolux" className="font-semibold text-brand-700 underline">
            Veja como acionar a garantia Electrolux
          </Link>
          . Precisa só da peça?{" "}
          <Link href="/pecas-originais" className="font-semibold text-brand-700 underline">
            Peças originais
          </Link>
          .
        </p>
      </Section>

      <Section title="Perguntas frequentes" tone="muted">
        <FAQ items={service.faq} />
      </Section>

      <Section title="Outros serviços">
        <ServiceGrid exclude={service.slug} />
      </Section>

      <CtaBand origin={path} subject={service.serviceType} />
      <JsonLd data={serviceSchema(service, path)} />
    </>
  );
}
