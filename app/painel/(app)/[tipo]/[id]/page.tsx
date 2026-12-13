import Link from "next/link";
import { notFound } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { columnLabels, formatDate, isPanelType, panelTypes, waLink } from "@/lib/panel";
import { statusLabels, statuses } from "@/lib/form-constants";
import { updateRequest } from "../../../actions";

const warrantyLabel: Record<string, string> = { sim: "Sim", nao: "Não", nao_sei: "Não sabe" };

export default async function DetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ tipo: string; id: string }>;
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { tipo, id } = await params;
  if (!isPanelType(tipo) || !/^[0-9a-f-]{36}$/.test(id)) notFound();
  const { salvo } = await searchParams;
  const t = panelTypes[tipo];
  const supabase = await createSessionClient();
  const { data } = await supabase.from(t.table).select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const row = data as Record<string, string | null>;

  let photoUrl: string | null = null;
  if (row.photo_path) {
    const { data: signed } = await supabase.storage.from("uploads").createSignedUrl(row.photo_path, 600);
    photoUrl = signed?.signedUrl ?? null;
  }

  const fields = t.columns.filter((c) => !["status", "notes", "photo_path"].includes(c));

  return (
    <>
      <Link href={`/painel/${tipo}`} className="text-sm text-sky-800 underline">Voltar</Link>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">{row.name}</h1>
      {salvo && <p role="status" className="mt-2 rounded bg-green-50 px-3 py-2 text-sm text-green-800">Alterações salvas.</p>}
      <div className="mt-4 grid gap-6 lg:grid-cols-3">
        <dl className="space-y-3 rounded-xl bg-white p-5 ring-1 ring-slate-200 lg:col-span-2">
          {fields.map((c) => {
            const v = row[c];
            let display: React.ReactNode = v ?? "—";
            if (c === "created_at" && v) display = formatDate(v);
            if (c === "under_warranty" && v) display = warrantyLabel[v] ?? v;
            if (c === "whatsapp" && v) display = <a href={waLink(v)} target="_blank" rel="noopener" className="text-sky-800 underline">{v}</a>;
            return (
              <div key={c}>
                <dt className="text-xs text-slate-500 uppercase">{columnLabels[c] ?? c}</dt>
                <dd className="whitespace-pre-wrap text-slate-900">{display}</dd>
              </div>
            );
          })}
          {photoUrl && (
            <div>
              <dt className="text-xs text-slate-500 uppercase">Foto</dt>
              <dd>
                <a href={photoUrl} target="_blank" rel="noopener">
                  {/* eslint-disable-next-line @next/next/no-img-element -- URL assinada temporária */}
                  <img src={photoUrl} alt={`Foto enviada por ${row.name}`} className="mt-1 max-h-96 rounded-lg" />
                </a>
              </dd>
            </div>
          )}
        </dl>
        <form action={updateRequest} className="space-y-4 rounded-xl bg-white p-5 ring-1 ring-slate-200">
          <input type="hidden" name="tipo" value={tipo} />
          <input type="hidden" name="id" value={id} />
          <div>
            <label htmlFor="status" className="block text-sm font-medium">Status</label>
            <select id="status" name="status" defaultValue={row.status ?? "novo"} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2">
              {statuses.map((s) => (
                <option key={s} value={s}>{statusLabels[s]}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="notes" className="block text-sm font-medium">Anotações</label>
            <textarea id="notes" name="notes" rows={6} maxLength={4000} defaultValue={row.notes ?? ""} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <button type="submit" className="w-full rounded-lg bg-sky-800 px-4 py-2.5 font-semibold text-white">Salvar</button>
        </form>
      </div>
    </>
  );
}
