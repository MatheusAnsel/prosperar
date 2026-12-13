import { company, mapsQuery } from "@/lib/company";

/**
 * Mapa sempre visível (mesmo padrão do site da Silva Pneus): iframe do Google Maps pelas
 * coordenadas da loja, faixa colorida no topo e link para abrir no app.
 * loading="lazy": abaixo da dobra o iframe só baixa quando chega perto da tela.
 */
export function MapEmbed() {
  const q = company.geo ? `${company.geo.latitude},${company.geo.longitude}` : mapsQuery;
  return (
    <div>
      <iframe
        title={`Mapa: localização da ${company.name}`}
        src={`https://maps.google.com/maps?q=${q}&z=16&hl=pt-BR&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] w-full rounded-[var(--radius-lg)] border-0 border-t-[6px] border-t-primary bg-surface"
      />
      <a
        href={company.googleBusinessProfileUrl || `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
        target="_blank"
        rel="noopener"
        className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        Abrir no Google Maps
      </a>
    </div>
  );
}
