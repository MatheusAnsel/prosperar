import Image from "next/image";
import { MapPin } from "lucide-react";
import { company, brandLabel, homeH1 } from "@/lib/company";
import { formatOpeningHours } from "@/lib/hours";
import { CtaWhatsApp } from "./CtaWhatsApp";
import { PhoneLink } from "./PhoneLink";
import { StoreCard } from "./StoreCard";

export function Hero() {
  const hours = formatOpeningHours();
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-12 pb-16 md:grid-cols-12 md:items-center md:gap-8 md:px-6 md:py-24">
        <div className="md:col-span-7">
          <p className="inline-block rounded-md bg-accent px-3 py-1 text-sm font-bold text-navy">{brandLabel}</p>
          <h1 className="h1-fluid mt-6">{homeH1}</h1>
          <p className="mt-6 max-w-[60ch] text-step-1 leading-relaxed text-brand-100">
            Geladeira, freezer, máquina de lavar, lava e seca, micro-ondas e ar-condicionado. Traga o aparelho na loja
            em {company.address.neighborhood} ou peça a visita técnica. Você aprova o orçamento antes do conserto.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <CtaWhatsApp origin="/" />
            <PhoneLink className="btn btn-ghost-dark" />
          </div>
        </div>

        {company.photos.storefront ? (
          <figure className="relative md:col-span-5">
            <Image
              src={company.photos.storefront}
              alt={`Fachada da ${company.name} na ${company.address.street}, em ${company.address.neighborhood}`}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1152px) 448px, (min-width: 768px) 40vw, 100vw"
              className="aspect-[4/3] w-full rounded-[20px] object-cover shadow-[0_24px_48px_-16px_rgb(0_0_0/0.5)] md:aspect-[4/5]"
            />
            <figcaption className="absolute right-4 -bottom-8 left-4 flex gap-3 rounded-xl bg-white p-4 text-sm text-navy shadow-[var(--shadow-soft)] md:right-auto md:-left-8 md:w-72">
              <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
              <span>
              <span className="block font-bold">
                {company.address.street}
              </span>
              <span className="block text-muted">{company.address.neighborhood}, Rio de Janeiro</span>
              <span className="mt-1 block font-semibold text-primary">
                {hours.length ? hours.join(", ") : company.openingHoursFallback}
              </span>
              </span>
            </figcaption>
          </figure>
        ) : (
          <div className="hidden md:block md:pl-8">
            <StoreCard />
          </div>
        )}
      </div>
    </section>
  );
}
