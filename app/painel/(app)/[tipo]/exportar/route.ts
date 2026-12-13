import { NextResponse } from "next/server";
import { createSessionClient } from "@/lib/supabase/server";
import { columnLabels, isPanelType, isStatus, panelTypes } from "@/lib/panel";

export const dynamic = "force-dynamic";

/** CSV com ; e BOM (abre direto no Excel em pt-BR). Protege contra injeção de fórmula. */
function cell(v: unknown): string {
  let s = v == null ? "" : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: Request, { params }: { params: Promise<{ tipo: string }> }) {
  const { tipo } = await params;
  if (!isPanelType(tipo)) return new NextResponse("Not found", { status: 404 });
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return new NextResponse("Unauthorized", { status: 401 });

  const status = new URL(request.url).searchParams.get("status");
  const t = panelTypes[tipo];
  let q = supabase.from(t.table).select(t.columns.join(",")).order("created_at", { ascending: false }).limit(10000);
  if (isStatus(status)) q = q.eq("status", status);
  const { data, error } = await q;
  if (error) return new NextResponse(error.message, { status: 500 });

  const rows = (data ?? []) as unknown as Record<string, unknown>[];
  const lines = [t.columns.map((c) => cell(columnLabels[c] ?? c)).join(";"), ...rows.map((r) => t.columns.map((c) => cell(r[c])).join(";"))];
  const date = new Date().toISOString().slice(0, 10);
  return new NextResponse(`﻿${lines.join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${tipo}-${status ?? "todos"}-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
