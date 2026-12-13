import Image from "next/image";
import { company, brandLabel, homeH1 } from "@/lib/company";
import { formatOpeningHours } from "@/lib/hours";
import { CtaWhatsApp } from "./CtaWhatsApp";
import { PhoneLink } from "./PhoneLink";
import { StoreCard } from "./StoreCard";

export function Hero() {
  const hours = formatOpeningHours();
  return (
    <section className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-12 md:grid-cols-[1.05fr_1fr] md:items-center md:gap-12 md:py-16">
        <div>
          <p className="inline-block rounded-sm bg-tag px-2.5 py-1 text-sm font-bold text-brand-900">{brandLabel}</p>
          <h1 className="font-display mt-5 text-[2.6rem] md:text-7xl">{homeH1}</h1>
          <p className="mt-5 max-w-xl text-lg text-brand-100">
            Geladeira, freezer, máquina de lavar, lava e seca, micro-ondas e ar-condicionado. Traga o aparelho na loja
            em {company.address.neighborhood} ou peça a visita técnica. Você aprova o orçamento antes do conserto.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaWhatsApp origin="/" />
            <PhoneLink className="justify-center rounded-lg border border-white/40 px-5 py-3 font-semibold hover:bg-white/10" />
          </div>
        </div>

        {company.photos.storefront ? (
          <figure className="relative">
            <Image
              src={company.photos.storefront}
              alt={`Fachada da ${company.name} na ${company.address.street}, em ${company.address.neighborhood}`}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 768px) 520px, 100vw"
              className="aspect-[3/2] w-full rounded-md object-cover"
            />
            <figcaption className="absolute -bottom-6 left-4 right-4 rounded-md bg-white px-4 py-3 text-sm text-brand-900 shadow-[0_8px_24px_rgb(14_27_61/0.35)] md:left-auto md:right-6 md:w-72">
              <span className="block font-bold">
                {company.address.street}
              </span>
              <span className="block text-slate-600">{company.address.neighborhood}, Rio de Janeiro</span>
              <span className="mt-1 block font-semibold text-brand-700">
                {hours.length ? hours.join(", ") : company.openingHoursFallback}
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
