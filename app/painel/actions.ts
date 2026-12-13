"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createSessionClient } from "@/lib/supabase/server";
import { isPanelType, isStatus, panelTypes } from "@/lib/panel";

export type LoginState = { error?: string };

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Informe e-mail e senha." };
  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "E-mail ou senha inválidos." };
  redirect("/painel");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/painel/login");
}

export async function updateRequest(formData: FormData) {
  const tipo = String(formData.get("tipo"));
  const id = String(formData.get("id"));
  const status = formData.get("status");
  const notes = String(formData.get("notes") ?? "").slice(0, 4000);
  if (!isPanelType(tipo) || !isStatus(status) || !/^[0-9a-f-]{36}$/.test(id)) throw new Error("Dados inválidos.");
  const supabase = await createSessionClient();
  // RLS garante que só staff altera; grants limitam a status e notes.
  const { error } = await supabase.from(panelTypes[tipo].table).update({ status, notes: notes || null }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath(`/painel/${tipo}`);
  redirect(`/painel/${tipo}/${id}?salvo=1`);
}
