import { company } from "@/lib/company";

export function TrustBar() {
  const items = [
    company.isAuthorized ? "Autorizada Electrolux" : "Especialista Electrolux",
    `Desde ${company.foundingYear}`,
    "Loja física em Parada de Lucas",
    "Peças originais",
  ];
  return (
    <div className="border-b border-brand-900/10 bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-y-2 px-4 pt-10 pb-5 text-sm font-semibold text-brand-900 md:grid-cols-4 md:pt-6">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="h-2 w-2 shrink-0 rounded-[1px] bg-tag" aria-hidden="true" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}
