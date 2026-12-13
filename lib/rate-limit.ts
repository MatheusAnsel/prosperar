import "server-only";
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { serverEnv } from "./env";

export function clientIp(headers: Headers): string | null {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
}

/** Janela deslizante no Postgres (função check_rate_limit). Chave = hash(salt + IP + rota): IP não é guardado em claro. */
export async function rateLimit(
  supabase: SupabaseClient,
  ip: string | null,
  route: string,
  limit = 5,
  windowSeconds = 600,
): Promise<boolean> {
  const salt = serverEnv.rateLimitSalt ?? "";
  const key = createHash("sha256").update(`${salt}:${ip ?? "unknown"}:${route}`).digest("hex");
  const { data, error } = await supabase.rpc("check_rate_limit", {
    p_key: key,
    p_limit: limit,
    p_window_seconds: windowSeconds,
  });
  if (error) {
    console.error("rate limit error", error.message);
    return true; // não derruba o formulário por falha no limitador; Turnstile continua valendo
  }
  return data === true;
}
