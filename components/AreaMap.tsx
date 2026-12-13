import Link from "next/link";
import { company, fullAddress } from "@/lib/company";
import { neighborhoods } from "@/content/neighborhoods";
import { MapEmbed } from "./MapEmbed";
import { PinIcon } from "./icons";

export function AreaMap() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <p className="flex items-start gap-2 text-slate-700">
          <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
          <span>
            <strong>Loja:</strong> {fullAddress}
          </span>
        </p>
        <p className="mt-4 text-slate-700">
          Atendemos na loja e em domicílio.{" "}
          {company.serviceAreas.length > 0
            ? "Bairros atendidos em domicílio:"
            : "Para visita técnica, confirme o atendimento no seu bairro ao pedir o orçamento."}
        </p>
        {company.serviceAreas.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
            {company.serviceAreas.map((area) => {
              const page = neighborhoods.find((n) => n.name === area);
              return (
                <li key={area}>
                  {page ? (
                    <Link href={`/atendimento/${page.slug}`} className="inline-block rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-800 hover:bg-brand-100">
                      {area}
                    </Link>
                  ) : (
                    <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{area}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
      <MapEmbed />
    </div>
  );
}
