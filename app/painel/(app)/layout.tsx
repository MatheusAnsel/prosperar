import Link from "next/link";
import { redirect } from "next/navigation";
import { createSessionClient } from "@/lib/supabase/server";
import { panelTypes } from "@/lib/panel";
import { signOut } from "../actions";

export const dynamic = "force-dynamic";

export default async function PainelLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createSessionClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/painel/login");

  const { data: staff } = await supabase.from("staff_users").select("user_id").eq("user_id", user.id).maybeSingle();

  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <nav className="flex items-center gap-4 text-sm font-medium">
            <span className="font-bold text-slate-900">Painel</span>
            {Object.entries(panelTypes).map(([key, t]) => (
              <Link key={key} href={`/painel/${key}`} className="text-sky-800 hover:underline">
                {t.label}
              </Link>
            ))}
          </nav>
          <form action={signOut} className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-600 sm:inline">{user.email}</span>
            <button type="submit" className="rounded border border-slate-300 px-3 py-1 hover:bg-slate-100">Sair</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        {staff ? children : <p className="rounded-lg bg-amber-50 p-4 text-amber-900">Seu usuário ainda não tem acesso ao painel. Peça ao administrador para incluí-lo em staff_users.</p>}
      </main>
    </>
  );
}
