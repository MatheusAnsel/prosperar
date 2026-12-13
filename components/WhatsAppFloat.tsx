"use client";

import { usePathname } from "next/navigation";
import { hasWhatsApp, whatsappHref } from "@/lib/company";
import { WhatsAppIcon } from "./icons";

/** Botão flutuante com a página de origem na mensagem. Some se o WhatsApp não estiver configurado. */
export function WhatsAppFloat() {
  const pathname = usePathname();
  if (!hasWhatsApp) return null;
  return (
    <a
      href={whatsappHref(pathname)}
      target="_blank"
      rel="noopener"
      data-track="whatsapp_click"
      aria-label="Conversar no WhatsApp"
      className="fixed right-4 bottom-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lg hover:bg-wa-dark"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
