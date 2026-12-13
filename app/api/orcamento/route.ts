import { handleForm } from "@/lib/form-handler";
import { leadSchema } from "@/lib/validation";
import { notifyNewRequest } from "@/lib/email";

export const runtime = "nodejs";

const warrantyLabel = { sim: "Sim", nao: "Não", nao_sei: "Não sabe" } as const;

export async function POST(request: Request) {
  return handleForm({
    request,
    route: "orcamento",
    schema: leadSchema,
    photoRequired: false,
    save: async (supabase, d, photoPath) => {
      const { data, error } = await supabase
        .from("leads")
        .insert({
          name: d.name,
          whatsapp: d.whatsapp,
          neighborhood: d.neighborhood,
          appliance: d.appliance,
          brand: d.brand,
          model: d.model,
          problem: d.problem,
          under_warranty: d.under_warranty,
          photo_path: photoPath,
          source_page: d.source_page ?? null,
          consent_at: new Date().toISOString(),
        })
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      return data.id as string;
    },
    notify: (d, id) =>
      notifyNewRequest(
        `Novo orçamento: ${d.appliance} ${d.brand} (${d.neighborhood})`,
        [
          ["Nome", d.name],
          ["WhatsApp", d.whatsapp],
          ["Bairro", d.neighborhood],
          ["Aparelho", d.appliance],
          ["Marca", d.brand],
          ["Modelo", d.model],
          ["Defeito", d.problem],
          ["Na garantia", warrantyLabel[d.under_warranty]],
          ["Página", d.source_page],
        ],
        `/painel/orcamentos/${id}`,
      ),
  });
}
