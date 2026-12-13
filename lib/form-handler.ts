import "server-only";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import type { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { createAdminClient } from "./supabase/admin";
import { verifyTurnstile } from "./turnstile";
import { clientIp, rateLimit } from "./rate-limit";
import { validatePhoto } from "./validation";

export type FormResponse = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };

const json = (body: FormResponse, status: number) => NextResponse.json(body, { status });

const extByType: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
};

type Options<S extends z.ZodType> = {
  request: Request;
  route: string;
  schema: S;
  photoRequired: boolean;
  /** Grava o registro e retorna o id. */
  save: (supabase: SupabaseClient, data: z.infer<S>, photoPath: string | null) => Promise<string>;
  /** Dispara a notificação (não bloqueia em caso de erro). */
  notify: (data: z.infer<S>, id: string) => Promise<void>;
};

/** Fluxo comum dos formulários: Zod -> Turnstile -> rate limit -> upload -> insert -> e-mail. */
export async function handleForm<S extends z.ZodType>({ request, route, schema, photoRequired, save, notify }: Options<S>) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "Envio inválido. Se a foto for grande, tente uma menor." }, 400);
  }

  const raw = Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string"));
  const parsed = schema.safeParse(raw);
  const photo = form.get("photo");
  const photoFile = photo instanceof File ? photo : null;
  const photoError = validatePhoto(photoFile, photoRequired);

  if (!parsed.success || photoError) {
    const fieldErrors: Record<string, string> = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "form");
        fieldErrors[k] ??= issue.message;
      }
    }
    if (photoError) fieldErrors.photo = photoError;
    return json({ ok: false, error: "Confira os campos destacados.", fieldErrors }, 422);
  }

  const ip = clientIp(request.headers);
  const human = await verifyTurnstile(form.get("cf-turnstile-response") as string | null, ip);
  if (!human) return json({ ok: false, error: "Não foi possível confirmar que você não é um robô. Recarregue a página e tente de novo." }, 403);

  const supabase = createAdminClient();
  if (!supabase) {
    console.error("Supabase não configurado: formulário indisponível.");
    return json({ ok: false, error: "Formulário temporariamente indisponível. Fale com a gente por telefone." }, 503);
  }

  const allowed = await rateLimit(supabase, ip, route);
  if (!allowed) return json({ ok: false, error: "Muitos envios em pouco tempo. Aguarde alguns minutos ou ligue para a gente." }, 429);

  let photoPath: string | null = null;
  if (photoFile && photoFile.size > 0) {
    const month = new Date().toISOString().slice(0, 7);
    photoPath = `${route}/${month}/${randomUUID()}.${extByType[photoFile.type] ?? "jpg"}`;
    const { error } = await supabase.storage.from("uploads").upload(photoPath, photoFile, {
      contentType: photoFile.type,
      upsert: false,
    });
    if (error) {
      console.error("upload error", error.message);
      return json({ ok: false, error: "Não foi possível enviar a foto. Tente sem a foto ou com outra imagem." }, 500);
    }
  }

  let id: string;
  try {
    id = await save(supabase, parsed.data, photoPath);
  } catch (e) {
    console.error("insert error", e);
    if (photoPath) await supabase.storage.from("uploads").remove([photoPath]);
    return json({ ok: false, error: "Não foi possível registrar o pedido. Tente de novo ou ligue para a gente." }, 500);
  }

  await notify(parsed.data, id);
  return json({ ok: true }, 201);
}
