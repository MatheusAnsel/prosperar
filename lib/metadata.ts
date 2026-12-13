import type { Metadata } from "next";
import { company } from "./company";

/** Metadata padrão por rota: title, description, canonical e Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: absoluteTitle ? title : `${title} | ${company.name}`,
      description,
      url: path,
      type: "website",
      locale: "pt_BR",
      siteName: company.name,
    },
  };
}
