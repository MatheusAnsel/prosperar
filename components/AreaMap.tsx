import Link from "next/link";
import { company, fullAddress, phoneHref } from "@/lib/company";
import { neighborhoods } from "@/content/neighborhoods";
import { MapEmbed } from "./MapEmbed";
import { ClockIcon, PhoneIcon, PinIcon } from "./icons";
import { formatOpeningHours } from "@/lib/hours";

export function AreaMap() {
  const hours = formatOpeningHours();
  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      <div>
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2">
            <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
            <span>
              <strong>Loja:</strong> {fullAddress}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
            <span>
              <strong>Horário:</strong> {hours.length ? hours.join(" · ") : company.openingHoursFallback}
            </span>
          </li>
          <li className="flex items-start gap-2">
            <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
            <span>
              <strong>Telefone:</strong>{" "}
              {company.phones.map((p, i) => (
                <span key={p}>
                  {i > 0 && " · "}
                  <a href={phoneHref(p)} className="font-medium text-brand-800 underline-offset-2 hover:underline">
                    {p}
                  </a>
                </span>
              ))}
            </span>
          </li>
        </ul>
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
