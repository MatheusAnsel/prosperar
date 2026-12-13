import Link from "next/link";
import { notFound } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { formatDate, isPanelType, isStatus, panelTypes, waLink } from "@/lib/panel";
import { statusLabels, statuses } from "@/lib/form-constants";

type Row = { id: string; created_at: string; status: keyof typeof statusLabels; name: string; whatsapp: string; neighborhood?: string; appliance?: string; brand?: string; model?: string };

export default async function ListPage({
  params,
  searchParams,
}: {
  params: Promise<{ tipo: string }>;
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const { tipo } = await params;
  if (!isPanelType(tipo)) notFound();
  const sp = await searchParams;
  const status = isStatus(sp.status) ? sp.status : undefined;
  const page = Math.max(1, Number(sp.page) || 1);
  const pageSize = 50;
  const t = panelTypes[tipo];

  const supabase = await createSessionClient();
  let q = supabase
    .from(t.table)
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);
  if (status) q = q.eq("status", status);
  const { data, count, error } = await q;
  const rows = (data ?? []) as Row[];
  const qs = (extra: Record<string, string | undefined>) => {
    const p = new URLSearchParams();
    const merged = { status, ...extra };
    Object.entries(merged).forEach(([k, v]) => v && p.set(k, v));
    const s = p.toString();
    return s ? `?${s}` : "";
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-slate-900">{t.label}</h1>
        <a href={`/painel/${tipo}/exportar${qs({})}`} className="rounded-lg bg-sky-800 px-4 py-2 text-sm font-semibold text-white">
          Exportar CSV
        </a>
      </div>
      <nav aria-label="Filtro por status" className="mt-4 flex flex-wrap gap-2 text-sm">
        <Link href={`/painel/${tipo}`} className={`rounded-full px-3 py-1 ${!status ? "bg-slate-900 text-white" : "bg-white ring-1 ring-slate-300"}`}>
          Todos
        </Link>
        {statuses.map((s) => (
          <Link key={s} href={`/painel/${tipo}?status=${s}`} className={`rounded-full px-3 py-1 ${status === s ? "bg-slate-900 text-white" : "bg-white ring-1 ring-slate-300"}`}>
            {statusLabels[s]}
          </Link>
        ))}
      </nav>
      {error && <p className="mt-4 text-red-700">Erro ao carregar: {error.message}</p>}
      <div className="mt-4 overflow-x-auto rounded-xl bg-white ring-1 ring-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-3 py-2">Data</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Nome</th>
              <th className="px-3 py-2">WhatsApp</th>
              <th className="px-3 py-2">{tipo === "orcamentos" ? "Aparelho" : "Modelo"}</th>
              {tipo === "orcamentos" && <th className="px-3 py-2">Bairro</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-3 py-2 whitespace-nowrap">
                  <Link href={`/painel/${tipo}/${r.id}`} className="text-sky-800 underline">{formatDate(r.created_at)}</Link>
                </td>
                <td className="px-3 py-2">{statusLabels[r.status]}</td>
                <td className="px-3 py-2">{r.name}</td>
                <td className="px-3 py-2"><a href={waLink(r.whatsapp)} target="_blank" rel="noopener" className="text-sky-800 underline">{r.whatsapp}</a></td>
                <td className="px-3 py-2">{tipo === "orcamentos" ? `${r.appliance} ${r.brand}` : r.model}</td>
                {tipo === "orcamentos" && <td className="px-3 py-2">{r.neighborhood}</td>}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-3 py-6 text-center text-slate-500">Nenhum registro.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex items-center gap-3 text-sm text-slate-600">
        <span>{count ?? 0} registros</span>
        {page > 1 && <Link href={`/painel/${tipo}${qs({ page: String(page - 1) })}`} className="underline">Anterior</Link>}
        {(count ?? 0) > page * pageSize && <Link href={`/painel/${tipo}${qs({ page: String(page + 1) })}`} className="underline">Próxima</Link>}
      </div>
    </>
  );
}
