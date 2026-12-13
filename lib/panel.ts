import { statuses, type Status } from "./form-constants";

export const panelTypes = {
  orcamentos: {
    table: "leads",
    label: "Orçamentos",
    columns: ["created_at", "status", "name", "whatsapp", "neighborhood", "appliance", "brand", "model", "problem", "under_warranty", "photo_path", "source_page", "notes"],
  },
  pecas: {
    table: "part_requests",
    label: "Peças",
    columns: ["created_at", "status", "name", "whatsapp", "model", "part_code", "photo_path", "source_page", "notes"],
  },
} as const;

export type PanelType = keyof typeof panelTypes;

export function isPanelType(v: string): v is PanelType {
  return v in panelTypes;
}

export function isStatus(v: unknown): v is Status {
  return typeof v === "string" && (statuses as readonly string[]).includes(v);
}

export const columnLabels: Record<string, string> = {
  created_at: "Data",
  status: "Status",
  name: "Nome",
  whatsapp: "WhatsApp",
  neighborhood: "Bairro",
  appliance: "Aparelho",
  brand: "Marca",
  model: "Modelo",
  problem: "Defeito",
  under_warranty: "Na garantia",
  part_code: "Código da peça",
  photo_path: "Foto",
  source_page: "Página de origem",
  notes: "Anotações",
};

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" }).format(new Date(iso));
}

export function waLink(digits: string): string {
  return `https://wa.me/55${digits}`;
}
