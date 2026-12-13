/** Constantes compartilhadas com o cliente (sem Zod, para não pesar no bundle). */
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024; // limite de corpo da Vercel é 4,5 MB
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"] as const;
export const appliances = ["Geladeira", "Freezer", "Máquina de lavar", "Lava e seca", "Micro-ondas", "Ar-condicionado", "Outro"] as const;

export const statuses = ["novo", "contatado", "agendado", "concluido", "perdido"] as const;
export type Status = (typeof statuses)[number];
export const statusLabels: Record<Status, string> = {
  novo: "Novo",
  contatado: "Contatado",
  agendado: "Agendado",
  concluido: "Concluído",
  perdido: "Perdido",
};
