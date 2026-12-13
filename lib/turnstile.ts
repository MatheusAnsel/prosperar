import "server-only";
import { serverEnv } from "./env";

/**
 * Valida o token do Cloudflare Turnstile.
 * Sem TURNSTILE_SECRET_KEY: libera em desenvolvimento e bloqueia em produção (falha fechada).
 */
export async function verifyTurnstile(token: string | null, ip: string | null): Promise<boolean> {
  const secret = serverEnv.turnstileSecret;
  if (!secret) return !serverEnv.isProduction;
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      signal: AbortSignal.timeout(5000),
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch {
    return false;
  }
}
