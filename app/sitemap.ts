import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { neighborhoods } from "@/content/neighborhoods";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entry = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  });
  return [
    entry("/", 1),
    ...services.map((s) => entry(`/servicos/${s.slug}`, 0.9)),
    ...neighborhoods.map((n) => entry(`/atendimento/${n.slug}`, 0.7)),
    entry("/garantia-electrolux", 0.8),
    entry("/pecas-originais", 0.8),
    entry("/contato", 0.7),
    entry("/sobre", 0.5),
    entry("/politica-de-privacidade", 0.2),
  ];
}
