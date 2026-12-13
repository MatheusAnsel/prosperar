"use client";

import { company } from "@/lib/company";
import { useTurnstile } from "./useTurnstile";
import { useFormSubmit } from "./useFormSubmit";
import { ConsentField, PhotoField, TextField } from "./fields";

export function PartForm() {
  const turnstile = useTurnstile();
  const { state, onSubmit } = useFormSubmit("/api/pecas", "part_submit", turnstile);
  const fe = state.fieldErrors;

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-green-600">
        <p className="text-lg font-semibold text-green-800">Pedido de peça recebido.</p>
        <p className="mt-2 text-slate-700">Vamos responder pelo WhatsApp informado. Se for urgente, ligue: {company.phones[0]}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={turnstile.activate} noValidate className="grid gap-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:grid-cols-2">
      <TextField name="name" label="Nome" required autoComplete="name" maxLength={120} error={fe.name} />
      <TextField name="whatsapp" label="WhatsApp" required type="tel" inputMode="tel" autoComplete="tel" placeholder="(21) 99999-9999" error={fe.whatsapp} />
      <TextField name="model" label="Modelo do aparelho" required maxLength={80} hint="Está na etiqueta do aparelho." error={fe.model} />
      <TextField name="part_code" label="Código da peça" maxLength={80} hint="Impresso na peça ou numa etiqueta." error={fe.part_code} />
      <div className="md:col-span-2">
        <PhotoField name="photo" label="Foto da peça" required hint="JPG, PNG, WEBP ou HEIC, até 4 MB." error={fe.photo} />
      </div>
      <div className="md:col-span-2">
        <ConsentField error={fe.consent} />
      </div>
      <div ref={turnstile.container} className="md:col-span-2" />
      <div className="md:col-span-2">
        {state.status === "error" && (
          <p role="alert" className="mb-3 text-sm font-medium text-red-700">{state.error}</p>
        )}
        <button
          type="submit"
          disabled={state.status === "sending"}
          className="w-full rounded-lg bg-brand-700 px-5 py-3 font-semibold text-white hover:bg-brand-800 disabled:opacity-60 md:w-auto"
        >
          {state.status === "sending" ? "Enviando..." : "Enviar pedido de peça"}
        </button>
      </div>
    </form>
  );
}
