import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "@/lib/env";

/** Cliente service role: ignora RLS. Uso EXCLUSIVO em rotas de servidor (/api). */
export function createAdminClient(): SupabaseClient | null {
  const { supabaseUrl, supabaseServiceRoleKey } = serverEnv;
  if (!supabaseUrl || !supabaseServiceRoleKey) return null;
  return createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
