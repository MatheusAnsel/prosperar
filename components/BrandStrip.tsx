import { company, brandLabel } from "@/lib/company";

/** Somente texto: sem logos de fabricantes. */
export function BrandStrip() {
  const others = company.brands.others;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="text-sm text-slate-600">Especialidade</p>
      <p className="mt-1 text-2xl font-bold text-brand-900">{company.brands.primary}</p>
      <p className="mt-1 text-sm text-slate-600">{brandLabel}</p>
      {others.length > 0 && (
        <>
          <p className="mt-5 text-sm text-slate-600">Também consertamos</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {others.map((b) => (
              <li key={b} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                {b}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
