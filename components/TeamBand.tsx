import Image from "next/image";
import { company } from "@/lib/company";

/** Foto da equipe na loja. Sem foto, não aparece. */
export function TeamBand() {
  if (!company.photos.team) return null;
  return (
    <section className="bg-brand-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1fr_1.3fr] md:items-center">
        <div>
          <h2 className="font-display text-3xl md:text-5xl">Quem atende você</h2>
          <p className="mt-4 max-w-md text-lg text-brand-100">
            A equipe da {company.name} trabalha na loja de {company.address.neighborhood} desde {company.foundingYear}:
            atendimento no balcão, técnicos de bancada e de visita.
          </p>
        </div>
        <Image
          src={company.photos.team}
          alt={`Equipe da ${company.name} reunida na frente da loja em ${company.address.neighborhood}`}
          width={1200}
          height={800}
          sizes="(min-width: 768px) 640px, 100vw"
          className="aspect-[3/2] w-full rounded-md object-cover"
        />
      </div>
    </section>
  );
}
