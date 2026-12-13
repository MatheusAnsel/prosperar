"use client";

import { useState } from "react";
import { company, mapsQuery } from "@/lib/company";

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
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-xl bg-slate-100 p-6 text-center">
      <p className="text-slate-700">{company.address.street}, {company.address.neighborhood}</p>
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
          className="rounded-lg border border-brand-700 px-4 py-2 font-semibold text-brand-700 hover:bg-brand-50"
        >
          Abrir rota no Google Maps
        </a>
      </div>
    </div>
  );
}
