import { company } from "@/lib/company";

export function TrustBar() {
  const items = [
    company.isAuthorized ? "Autorizada Electrolux" : "Especialista Electrolux",
    `Desde ${company.foundingYear}`,
    "Loja física em Parada de Lucas",
    "Peças originais",
  ];
  return (
    <div className="border-b border-slate-200 bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 py-4 text-center text-sm font-semibold text-brand-900 md:grid-cols-4">
        {items.map((i) => (
          <li key={i} className="py-1">{i}</li>
        ))}
      </ul>
    </div>
  );
}
