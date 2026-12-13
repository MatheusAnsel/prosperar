import { z } from "zod";

import { MAX_PHOTO_BYTES, PHOTO_TYPES, appliances } from "./form-constants";

const digits = (v: string) => v.replace(/\D/g, "");

/** Aceita (21) 99999-9999, 21999999999, +55 21 99999-9999. Guarda só dígitos com DDD, sem 55. */
export const whatsappSchema = z
  .string({ error: "Informe um WhatsApp válido com DDD." })
  .trim()
  .transform(digits)
  .transform((v) => (v.length > 11 && v.startsWith("55") ? v.slice(2) : v))
  .refine((v) => /^[1-9]{2}9?\d{8}$/.test(v), "Informe um WhatsApp válido com DDD.");

const text = (min: number, max: number, label: string) =>
  z.string({ error: `${label}: preencha este campo.` }).trim().min(min, `${label}: preencha este campo.`).max(max, `${label}: texto muito longo.`);

const consent = z.literal("on", { error: "É preciso aceitar a política de privacidade." });
const sourcePage = z.string().trim().max(200).regex(/^\/[\w\-/]*$/).optional().catch(undefined);


export const leadSchema = z.object({
  name: text(2, 120, "Nome"),
  whatsapp: whatsappSchema,
  neighborhood: text(2, 80, "Bairro"),
  appliance: z.enum(appliances, { error: "Escolha o aparelho." }),
  brand: text(1, 60, "Marca"),
  model: z.string().trim().max(80).optional().transform((v) => v || null),
  problem: text(5, 2000, "Defeito"),
  under_warranty: z.enum(["sim", "nao", "nao_sei"], { error: "Informe se está na garantia." }),
  consent,
  source_page: sourcePage,
});

export const partSchema = z.object({
  name: text(2, 120, "Nome"),
  whatsapp: whatsappSchema,
  model: text(2, 80, "Modelo do aparelho"),
  part_code: z.string().trim().max(80).optional().transform((v) => v || null),
  consent,
  source_page: sourcePage,
});

export type LeadInput = z.infer<typeof leadSchema>;
export type PartInput = z.infer<typeof partSchema>;

export function validatePhoto(file: File | null, required: boolean): string | null {
  if (!file || file.size === 0) return required ? "Envie uma foto da peça." : null;
  if (file.size > MAX_PHOTO_BYTES) return "A foto deve ter no máximo 4 MB.";
  if (!(PHOTO_TYPES as readonly string[]).includes(file.type)) return "Formato de foto não aceito. Use JPG, PNG, WEBP ou HEIC.";
  return null;
}

