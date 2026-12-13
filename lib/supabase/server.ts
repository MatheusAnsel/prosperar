import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { serverEnv } from "@/lib/env";

/** Cliente com a sessão do usuário (cookies). Respeita RLS. Usado no painel. */
export async function createSessionClient() {
  const { supabaseUrl, supabaseAnonKey } = serverEnv;
  if (!supabaseUrl || !supabaseAnonKey) throw new Error("Supabase não configurado (NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY).");
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (toSet) => {
        try {
          toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
        } catch {
          // chamado de Server Component: o middleware cuida do refresh
        }
      },
    },
  });
}
