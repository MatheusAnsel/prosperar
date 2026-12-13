"use client";

import { useState } from "react";
import Link from "next/link";
import { appliances } from "@/lib/form-constants";
import { company } from "@/lib/company";
import { useTurnstile } from "./useTurnstile";
import { useFormSubmit } from "./useFormSubmit";
import { ConsentField, PhotoField, SelectField, TextArea, TextField } from "./fields";

export function LeadForm() {
  const turnstile = useTurnstile();
  const { state, onSubmit } = useFormSubmit("/api/orcamento", "lead_submit", turnstile);
  const [warranty, setWarranty] = useState<string>("");
  const [brand, setBrand] = useState("");
  const fe = state.fieldErrors;
  const isElectroluxWarranty = warranty === "sim" && (brand === "" || /electrolux/i.test(brand));

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-green-600">
        <p className="text-lg font-semibold text-green-800">Pedido recebido.</p>
        <p className="mt-2 text-slate-700">Vamos responder pelo WhatsApp informado. Se for urgente, ligue: {company.phones[0]}.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={turnstile.activate} noValidate className="grid gap-5 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200 md:grid-cols-2">
      <TextField name="name" label="Nome" required autoComplete="name" maxLength={120} error={fe.name} />
      <TextField name="whatsapp" label="WhatsApp" required type="tel" inputMode="tel" autoComplete="tel" placeholder="(21) 99999-9999" error={fe.whatsapp} />
      <TextField name="neighborhood" label="Bairro" required maxLength={80} autoComplete="address-level3" error={fe.neighborhood} />
      <SelectField name="appliance" label="Aparelho" required options={appliances} error={fe.appliance} />
      <div>
        <label htmlFor="brand" className="block text-sm font-medium text-slate-800">Marca</label>
        <input
          id="brand"
          name="brand"
          required
          maxLength={60}
          list="brand-options"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          aria-invalid={Boolean(fe.brand)}
          className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 shadow-sm focus:border-brand-600 focus:ring-2 focus:ring-brand-200 focus:outline-none"
        />
        <datalist id="brand-options">
          {[company.brands.primary, ...company.brands.others].map((b) => (
            <option key={b} value={b} />
          ))}
        </datalist>
        {fe.brand && <p className="mt-1 text-sm text-red-700">{fe.brand}</p>}
      </div>
      <TextField name="model" label="Modelo" maxLength={80} hint="Está na etiqueta do aparelho." error={fe.model} />
      <div className="md:col-span-2">
        <TextArea name="problem" label="Qual é o defeito?" required maxLength={2000} placeholder="Ex.: a geladeira não gela embaixo e o freezer está normal" error={fe.problem} />
      </div>
      <fieldset className="md:col-span-2">
        <legend className="text-sm font-medium text-slate-800">O aparelho está na garantia de fábrica?</legend>
        <div className="mt-2 flex flex-wrap gap-4">
          {[
            ["sim", "Sim"],
            ["nao", "Não"],
            ["nao_sei", "Não sei"],
          ].map(([value, label]) => (
            <label key={value} className="flex items-center gap-2 text-slate-700">
              <input type="radio" name="under_warranty" value={value} required checked={warranty === value} onChange={() => setWarranty(value)} className="h-4 w-4" />
              {label}
            </label>
          ))}
        </div>
        {fe.under_warranty && <p className="mt-1 text-sm text-red-700">{fe.under_warranty}</p>}
        {isElectroluxWarranty && (
          <div role="note" className="mt-3 rounded-lg border-l-4 border-accent bg-amber-50 p-4 text-sm text-slate-800">
            Aparelho Electrolux na garantia: abra o chamado pelo canal oficial da Electrolux, com a nota fiscal em mãos.{" "}
            <Link href="/garantia-electrolux" className="font-semibold text-brand-700 underline">Veja o passo a passo</Link>. Se
            preferir, envie o pedido mesmo assim e orientamos você.
          </div>
        )}
      </fieldset>
      <div className="md:col-span-2">
        <PhotoField name="photo" label="Foto do aparelho ou do defeito" hint="JPG, PNG, WEBP ou HEIC, até 4 MB." error={fe.photo} />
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
          {state.status === "sending" ? "Enviando..." : "Enviar pedido de orçamento"}
        </button>
      </div>
    </form>
  );
}
