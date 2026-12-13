"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { track, type AnalyticsEvent } from "@/lib/analytics";
import { MAX_PHOTO_BYTES } from "@/lib/form-constants";

type Result = { ok: true } | { ok: false; error: string; fieldErrors?: Record<string, string> };
type State = { status: "idle" | "sending" | "success" | "error"; error?: string; fieldErrors: Record<string, string> };

export function useFormSubmit(endpoint: string, event: AnalyticsEvent, turnstile: { token: string | null; required: boolean; reset: () => void }) {
  const pathname = usePathname();
  const [state, setState] = useState<State>({ status: "idle", fieldErrors: {} });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const photo = data.get("photo");
    if (photo instanceof File && photo.size > MAX_PHOTO_BYTES) {
      setState({ status: "error", error: "Confira os campos destacados.", fieldErrors: { photo: "A foto deve ter no máximo 4 MB." } });
      return;
    }
    if (turnstile.required && !turnstile.token) {
      setState({ status: "error", error: "Aguarde a verificação antirrobô terminar e envie de novo.", fieldErrors: {} });
      return;
    }
    if (turnstile.token) data.set("cf-turnstile-response", turnstile.token);
    data.set("source_page", pathname);
    setState({ status: "sending", fieldErrors: {} });
    try {
      const res = await fetch(endpoint, { method: "POST", body: data });
      const body = (await res.json().catch(() => ({ ok: false, error: "Erro inesperado." }))) as Result;
      if (body.ok) {
        track(event, pathname);
        form.reset();
        setState({ status: "success", fieldErrors: {} });
      } else {
        setState({ status: "error", error: body.error, fieldErrors: body.fieldErrors ?? {} });
        turnstile.reset();
      }
    } catch {
      setState({ status: "error", error: "Sem conexão. Tente de novo ou ligue para a gente.", fieldErrors: {} });
      turnstile.reset();
    }
  }

  return { state, onSubmit };
}
