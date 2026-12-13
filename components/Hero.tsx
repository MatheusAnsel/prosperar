import Image from "next/image";
import { company, brandLabel, homeH1 } from "@/lib/company";
import { CtaWhatsApp } from "./CtaWhatsApp";
import { PhoneLink } from "./PhoneLink";
import { CheckIcon } from "./icons";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-900 to-brand-800 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-16">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand-200 uppercase">{brandLabel}</p>
          <h1 className="mt-3 text-3xl leading-tight font-bold md:text-5xl">
            {homeH1}
          </h1>
          <p className="mt-4 text-lg text-brand-100">
            Conserto de geladeira, freezer, máquina de lavar, lava e seca, micro-ondas e ar-condicionado. Loja em{" "}
            {company.address.neighborhood} e atendimento em domicílio.
          </p>
          <ul className="mt-6 space-y-2 text-brand-100">
            {["Desde " + company.foundingYear, "Na loja ou em domicílio", "Orçamento antes do conserto"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckIcon className="h-5 w-5 text-accent" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaWhatsApp origin="/" />
            <PhoneLink className="justify-center rounded-lg border border-white/40 px-5 py-3 font-semibold hover:bg-white/10" />
          </div>
        </div>
        <div className="hidden md:block">
          <Image
            src="/images/loja-fachada.jpg"
            alt={`Fachada da loja ${company.name} na ${company.address.street}, ${company.address.neighborhood}`}
            width={1200}
            height={800}
            priority
            sizes="(min-width: 1152px) 544px, 50vw"
            className="rounded-xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
}
