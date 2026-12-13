"use client";

import { useState } from "react";
import { company, mapsQuery } from "@/lib/company";
import { PinIcon } from "./icons";

/** O iframe do Google Maps (pesado) só carrega quando o usuário pede. */
export function MapEmbed() {
  const [open, setOpen] = useState(false);
  if (open) {
    return (
      <iframe
        title={`Mapa: localização da ${company.name}`}
        src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
        className="aspect-[4/3] w-full rounded-xl border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-slate-200 bg-brand-50 bg-[linear-gradient(to_right,rgb(15_23_42/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(15_23_42/0.06)_1px,transparent_1px)] bg-[size:32px_32px] p-6 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-700 text-white shadow-md">
        <PinIcon className="h-6 w-6" />
      </span>
      <p className="font-semibold text-brand-900">{company.name}</p>
      <p className="-mt-2 text-sm text-slate-700">{company.address.street}, {company.address.neighborhood}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-lg bg-brand-700 px-4 py-2 font-semibold text-white hover:bg-brand-800"
        >
          Ver mapa
        </button>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
          target="_blank"
          rel="noopener"
          className="rounded-lg border border-brand-700 bg-white px-4 py-2 font-semibold text-brand-700 hover:bg-brand-50"
        >
          Abrir rota no Google Maps
        </a>
      </div>
    </div>
  );
}
