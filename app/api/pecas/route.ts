import { handleForm } from "@/lib/form-handler";
import { partSchema } from "@/lib/validation";
import { notifyNewRequest } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleForm({
    request,
    route: "pecas",
    schema: partSchema,
    photoRequired: true,
    save: async (supabase, d, photoPath) => {
      const { data, error } = await supabase
        .from("part_requests")
        .insert({
          name: d.name,
          whatsapp: d.whatsapp,
          model: d.model,
          part_code: d.part_code,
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
        `Novo pedido de peça: ${d.model}`,
        [
          ["Nome", d.name],
          ["WhatsApp", d.whatsapp],
          ["Modelo", d.model],
          ["Código da peça", d.part_code],
          ["Página", d.source_page],
        ],
        `/painel/pecas/${id}`,
      ),
  });
}
